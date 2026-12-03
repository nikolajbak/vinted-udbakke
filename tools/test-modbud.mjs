// node --test tools/test-modbud.mjs
// Modbud fra appen (modbudFraApp i runner.ts), kørt som den står i runneren, med Vinted og serveren som attrapper.
// Regler: mails.md »Modbud fra appen«.
import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const kilde = readFileSync(new URL("../supabase/functions/vinted-fill-script/runner.ts", import.meta.url), "utf8");
const fra = kilde.indexOf("function vintedSkriv(");
const til = kilde.indexOf("// En vare i garderoben");
assert.ok(fra > 0 && til > fra, "fandt ikke modbudFraApp i runneren");
const kode = kilde.slice(fra, til);

const API = "https://server/api";
// o: { bud: buddets entity, server: svar på meldingen ("ok" | tal | "fejl"), afvis/tilbud: HTTP-status }
async function koer(o = {}) {
  const spor = [], baand = [], kald = [], meldt = [];
  let lukket = null;
  const entity = { offer_request_id: 55, status: 10, current: true, price: { amount: "100.0" }, ...(o.bud || {}) };
  const ctx = {
    API, location: { search: "", hash: "#udbakke=modbud&samtale=9&bud=55&kr=" + (o.kr ?? 150) },
    document: { documentElement: { innerHTML: '"CSRF_TOKEN\\":\\"12345678-1234-1234-1234-123456789012\\"' }, cookie: "anon_id=a" },
    sessionStorage: { _s: {}, getItem(k) { return this._s[k] ?? null; }, setItem(k, v) { this._s[k] = v; }, removeItem(k) { delete this._s[k]; } },
    flag: (n) => n === "modbud",
    spor: (s) => spor.push(s),
    baand: (t) => { baand.push(t); return { remove() {} }; },
    lukFanen: (t) => { lukket = t; },
    timedFetch: async (url, init = {}) => {
      kald.push((init.method || "GET") + " " + url);
      if (url === API) {
        meldt.push(JSON.parse(init.body));
        const s = o.server ?? "ok";
        if (s === "fejl") throw new Error("Load failed");
        if (typeof s === "number") return { ok: false, status: s, json: async () => ({ error: "x" }) };
        return { ok: true, status: 200, json: async () => ({ ok: true }) };
      }
      if (url.startsWith("/api/v2/conversations/")) {
        return { ok: true, status: 200, json: async () => ({ conversation: {
          transaction: { id: 7, current_user_side: "seller" },
          messages: [{ entity_type: "offer_request_message", entity }],
        } }) };
      }
      if (url.endsWith("/seller_options")) {
        return { ok: true, status: 200, json: async () => ({ seller_offer_options: { min_price: { amount: "50" }, max_price: { amount: "300" } } }) };
      }
      const st = url.endsWith("/reject") ? (o.afvis ?? 200) : (o.tilbud ?? 200);
      return { ok: st < 400, status: st, json: async () => ({ code: st < 400 ? 0 : 99 }) };
    },
    console,
  };
  vm.createContext(ctx);
  vm.runInContext(kode + "\nglobalThis.modbudFraApp=modbudFraApp;", ctx);
  await ctx.modbudFraApp();
  return { spor, baand, kald, meldt, lukket };
}

test("ok: buddet afvises, modbuddet gives, serveren får besked, fanen lukkes", async () => {
  const r = await koer();
  assert.ok(r.kald.some((k) => k.endsWith("/offer_requests/55/reject")));
  assert.ok(r.kald.some((k) => k === "POST /api/v2/transactions/7/offers"));
  assert.equal(r.meldt[0].ok, true);
  assert.ok(r.lukket);
});

test("allerede besvaret: intet skrivekald, opgaven meldt besvaret", async () => {
  const r = await koer({ bud: { status: 20, current: false, status_title: "Afvist" } });
  assert.ok(!r.kald.some((k) => /reject|offers$/.test(k)));
  assert.equal(r.meldt[0].besvaret, true);
});

// Fundet 3. december: uden læseligt beløb på buddet blev pris 0, og ethvert modbud var »over buddet« - også et,
// der ligger under det, køberen bød. Buddet afvises da ikke.
test("buddets beløb kan ikke læses: buddet afvises ikke", async () => {
  const r = await koer({ bud: { price: null } });
  assert.ok(!r.kald.some((k) => /reject/.test(k)), r.kald.join("\n"));
  assert.ok(r.spor.some((s) => /modbud: .*beløb/.test(s)), r.spor.join("\n"));
});

// Fundet 3. december: meldingen til serveren slugte enhver fejl, så modbuddet stod givet på Vinted, mens opgaven
// stod åben i appen - og intet i spor sagde hvorfor.
for (const server of [500, "fejl"]) {
  test("serveren fik ikke modbuddet noteret (" + server + "): det står i spor", async () => {
    const r = await koer({ server });
    assert.ok(r.kald.some((k) => k === "POST /api/v2/transactions/7/offers"));
    assert.ok(r.spor.some((s) => /modbud: .*serveren/.test(s)), r.spor.join("\n"));
  });
}

test("afvist, men tilbuddet fejler: meldt besvaret og sagt i båndet", async () => {
  const r = await koer({ tilbud: 422 });
  assert.equal(r.meldt[0].besvaret, true);
  assert.ok(r.baand.some((t) => /buddet er afvist/.test(t)));
  assert.equal(r.lukket, null);
});
