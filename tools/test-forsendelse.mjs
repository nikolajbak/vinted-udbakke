// node --test tools/test-forsendelse.mjs
// Forsendelsen laest af Vinteds mails (_shared/forsendelse.ts). Teksterne er
// afskrevet af vinted_mails 10, 11, 15, 25, 27, 28, 48 og 49.
import test from "node:test";
import assert from "node:assert/strict";
import { erForsendelse, laesForsendelse, fletForsendelse, kbhTilIso, vaelgMaerkat } from "../supabase/functions/_shared/forsendelse.ts";

const GLS_EMNE = "Jack & Jones Chris jeans str. 164 (14 år) sort fragtmærkat – skal anvendes inden d. 26.10.2026 kl. 15.09";
const GLS = "E-mails fra Vinted\r\n Hej nikolajnbak, \n Din fragtmærkat er vedhæftet denne meddelelse.\n fragtoplysninger \n" +
  " Artikelnavn: \r\n Jack & Jones Chris jeans str. 164 (14 år) sort\n Pakkestørrelse: \r\n Under 1000.0 g \r\n" +
  " Sporingskode: \r\n YPCECWZ9 \r\n Deadline for forsendelse: \r\n d. 26.10.2026 kl. 15.09 \r\n Transaktions-id: \r\n 23357666369 \r\n" +
  " Tjek åbningstiderne på det nærmeste GLS afleveringssted . Du kan aflevere pakke hos pakkeshop.\n" +
  " Vis det digitale mærkat på din telefon \nPersonalet ved afleveringsstedet scanner koden";

const DAO_EMNE = "Sofie Schnoor strik str. S brun leopard oversize Fragtkode: BRUGES INDEN D. d. 16.10.2026 kl. 10.00";
const DAO = "Hej nikolajnbak\n Din fragtkode er angivet i denne besked. \n Fragtoplysninger \n Artikel: \r\n Sofie Schnoor strik\n" +
  " Pakkens størrelse: \r\n Under 1000.0 g \r\n Sporingskode: \n 00057151273830288437 \r\n Frist for afsendelse:\n" +
  " d. 16.10.2026 kl. 10.00 \r\n Transaktions-id: \r\n 23005580734 \r\n Din fragtkode er 120002328 \n" +
  " Tjek åbningstiderne på det nærmeste dao afleveringssted . Oplys koden til personalet ved afleveringsstedet";

const OPD = "Ordreopdatering til Mads Nørgaard tørklæde, stribet ribstrik, Thea Scarf";

test("kun forsendelsens emner — ikke salgsmailen", () => {
  assert.ok(erForsendelse(GLS_EMNE));
  assert.ok(erForsendelse(DAO_EMNE));
  assert.ok(erForsendelse(OPD));
  assert.ok(erForsendelse("Denne ordre er fuldført"));
  assert.ok(!erForsendelse("Du har solgt en artikel på Vinted"));
  assert.equal(laesForsendelse("Du har solgt en artikel på Vinted", "generere din fragtmærkat"), null);
});

test("GLS-maerkatet fra mail 48", () => {
  const f = laesForsendelse(GLS_EMNE, GLS);
  assert.equal(f.status, "klar");
  assert.equal(f.sporingskode, "YPCECWZ9");
  assert.equal(f.transaktion, "23357666369");
  assert.equal(f.pakke, "Under 1000 g");
  assert.equal(f.transportoer, "GLS");
  assert.equal(f.digital, true);
  assert.equal(f.fragtkode, undefined);
  // 26. oktober er efter sommertiden: kl. 15.09 dansk = 14.09 UTC.
  assert.equal(f.frist, "2026-10-26T14:09:00.000Z");
});

test("DAO-fragtkoden fra mail 10", () => {
  const f = laesForsendelse(DAO_EMNE, DAO);
  assert.equal(f.status, "klar");
  assert.equal(f.fragtkode, "120002328");
  assert.equal(f.sporingskode, "00057151273830288437");
  assert.equal(f.transportoer, "DAO");
  assert.equal(f.transaktion, "23005580734");
  // 16. oktober er sommertid: kl. 10.00 dansk = 08.00 UTC.
  assert.equal(f.frist, "2026-10-16T08:00:00.000Z");
});

test("ordreopdateringerne", () => {
  const paaVej = laesForsendelse(OPD, "Hej,\n Din pakke er på vej til køberen! Anslået levering er Okt 19 - Okt 21 for Mads Nørgaard tørklæde.\n Gå til samtale");
  assert.equal(paaVej.status, "paa_vej");
  assert.equal(paaVej.levering, "19.–21. okt.");
  assert.equal(laesForsendelse(OPD, "Hej,\n Vi venter på, at opatija123 henter sin ordre.").status, "afhentes");
  assert.equal(laesForsendelse(OPD, "opatija123 har modtaget sin ordre.\n Du modtager automatisk betaling").status, "modtaget");
  assert.equal(laesForsendelse(OPD, "Det er tid til at sende din artikel! Hent den forudbetalte mærkat, og send din pakke.").status, "mangler");
  assert.equal(laesForsendelse(OPD, "Det er tid til at sende! Sæt mærkaten på din pakke").status, undefined);
  assert.equal(laesForsendelse(OPD, "csalg2025 accepterede anmodning om forlængelse af leveringsfristen").status, undefined);
  assert.equal(laesForsendelse("Denne ordre er fuldført", "dit salg er gennemført").status, "fuldfoert");
});

test("status gaar kun frem, og felterne bliver staaende", () => {
  let f = fletForsendelse(null, { status: "mangler", tekst: "Solgt", samtale: "https://www.vinted.dk/inbox/1" }, "2026-10-17T19:17:00Z", 39);
  f = fletForsendelse(f, laesForsendelse(GLS_EMNE, GLS), "2026-10-18T14:46:00Z", 41);
  f = fletForsendelse(f, laesForsendelse(OPD, "Din pakke er på vej til køberen! Anslået levering er Okt 19 - Okt 21 for x."), "2026-10-18T16:19:00Z", 42);
  f = fletForsendelse(f, laesForsendelse(OPD, "Det er tid til at sende din artikel! Hent den forudbetalte mærkat"), "2026-10-18T17:00:00Z", 43);
  assert.equal(f.status, "paa_vej");
  assert.equal(f.samtale, "https://www.vinted.dk/inbox/1");
  assert.equal(f.sporingskode, "YPCECWZ9");
  assert.equal(f.haendelser.length, 4);
  // Samme mail igen er én haendelse.
  f = fletForsendelse(f, laesForsendelse(GLS_EMNE, GLS), "2026-10-18T14:46:00Z", 41);
  assert.equal(f.haendelser.length, 4);
});

test("en mail, du selv sender videre", () => {
  assert.ok(erForsendelse("Fwd: " + GLS_EMNE));
  assert.ok(erForsendelse("VS: " + OPD));
  const citeret = GLS.split("\n").map((l) => "> " + l).join("\n");
  const f = laesForsendelse("Fwd: " + GLS_EMNE, citeret);
  assert.equal(f.status, "klar");
  assert.equal(f.sporingskode, "YPCECWZ9");
  assert.equal(f.frist, "2026-10-26T14:09:00.000Z");
  assert.equal(laesForsendelse("Fwd: " + OPD, "> Din pakke er på vej til køberen! Anslået levering er Okt 19 - Okt 21 for x.").status, "paa_vej");
});

test("dansk tid omkring skiftet", () => {
  assert.equal(kbhTilIso(2026, 10, 24, 12, 0), "2026-10-24T10:00:00.000Z");
  assert.equal(kbhTilIso(2026, 10, 25, 12, 0), "2026-10-25T11:00:00.000Z");
  assert.equal(kbhTilIso(2026, 1, 5, 12, 0), "2026-01-05T11:00:00.000Z");
});

test("maerkatet blandt filerne", () => {
  const logo = { navn: "logo.png", type: "image/png", data: new Uint8Array(3000) };
  const pdf = { navn: "label.pdf", type: "application/pdf", data: new Uint8Array(50000) };
  const qr = { navn: "qr.png", type: "image/png", data: new Uint8Array(40000) };
  assert.equal(vaelgMaerkat([logo, pdf, qr]), pdf);
  assert.equal(vaelgMaerkat([logo, qr]), qr);
  assert.equal(vaelgMaerkat([logo]), null);
});

// Bundle: vinted_mails 166 (salget) og 170 (fragtkoden), 17.-18. november.
import { bundleAntal, pakkensArtikler, delBundle } from "../supabase/functions/_shared/forsendelse.ts";
const BUNDLE_SALG = "E-mails fra Vinted\r\n Hej nikolajnbak, \n lisaskovgaard har købt\n 2\n Saml 2 artikler i et bundle\n 50.00 kr.\n" +
  " Vi overfører køberens betaling til din Vinted-saldo, når ordren er gennemført.\n Send denne ordre inden for 5 dage.";
const BUNDLE_FRAGT = "E-mails fra Vinted\r\n Hej nikolajnbak\n Din fragtkode er angivet i denne besked. \n Fragtoplysninger \n" +
  " Artikel: \r\n Pokémon hættetrøje str. 110 med Pikachu\nPokémon sweatshirt str. 110\n Pakkens størrelse: \r\n Under 500.0 g \r\n" +
  " Sporingskode: \n 00057151273886116319 \r\n Frist for afsendelse:\n d. 24.11.2026 kl. 19.56 \r\n Transaktions-id: \r\n 24364847796 \r\n" +
  " Din fragtkode er 149844003 \n Tjek åbningstiderne på det nærmeste dao afleveringssted .";

test("bundle: antallet af varer i salgsmailen", () => {
  assert.equal(bundleAntal(BUNDLE_SALG), 2);
  assert.equal(bundleAntal("albertefaghtmann har købt\n Stort tørklæde\n 150.00 kr."), 0);
  assert.equal(bundleAntal("Saml 3 artikler i et bundle"), 3);
});

test("bundle: pakkens artikler i fragtmailen", () => {
  assert.deepEqual(pakkensArtikler(BUNDLE_FRAGT), ["Pokémon hættetrøje str. 110 med Pikachu", "Pokémon sweatshirt str. 110"]);
  assert.deepEqual(pakkensArtikler(DAO), ["Sofie Schnoor strik"]);
  assert.deepEqual(pakkensArtikler(GLS), ["Jack & Jones Chris jeans str. 164 (14 år) sort"]);
  assert.deepEqual(pakkensArtikler("Ordreopdatering"), []);
  // Fragtmailen læses stadig som før.
  const f = laesForsendelse("Pokémon hættetrøje str. 110 med Pikachu Fragtkode: BRUGES INDEN D. d. 24.11.2026 kl. 19.56", BUNDLE_FRAGT);
  assert.equal(f.fragtkode, "149844003");
  assert.equal(f.pakke, "Under 500 g");
});

test("bundle: beløbet delt efter prisen, i hele kroner", () => {
  assert.deepEqual(delBundle(50, [30, 30]), [25, 25]);
  assert.deepEqual(delBundle(100, [100, 50]), [67, 33]);
  assert.deepEqual(delBundle(51, [30, 30]), [26, 25]);
  assert.deepEqual(delBundle(50, [0, 0]), [25, 25]);
  assert.equal(delBundle(99, [10, 20, 30]).reduce((a, b) => a + b, 0), 99);
});

// Mail 220 (29. december): emnet kom paa engelsk, teksten stadig paa dansk.
const ENG_EMNE = "Nike zip hoodie str. M sort shipping label – use by d. 04.01.2027 kl. 10.00";
const ENG = "E-mails fra Vinted\r\n Hej nikolajnbak,\n Din fragtmærkat er vedhæftet denne meddelelse.\n fragtoplysninger \n" +
  " Artikelnavn: \r\n Nike zip hoodie str. M sort\n Pakkestørrelse: \r\n Under 1000.0 g \r\n Sporingskode: \r\n YMCUWUIK \r\n" +
  " Deadline for forsendelse: \r\n d. 04.01.2027 kl. 10.00 \r\n Transaktions-id: \r\n 25612186933 \r\n Team Vinted";

test("maerkat-mailen med engelsk emne (mail 220)", () => {
  assert.ok(erForsendelse(ENG_EMNE, ENG));
  const f = laesForsendelse(ENG_EMNE, ENG);
  assert.equal(f.status, "klar");
  assert.equal(f.sporingskode, "YMCUWUIK");
  assert.equal(f.transaktion, "25612186933");
  assert.equal(f.pakke, "Under 1000 g");
  assert.equal(f.frist, "2027-01-04T09:00:00.000Z");
  assert.equal(laesForsendelse("Fwd: " + ENG_EMNE, ENG.replace(/^/gm, "> ")).status, "klar");
});

test("teksten afgør, når emnet er på et ukendt sprog — men ikke for salgsmailen", () => {
  assert.equal(laesForsendelse("Nike zip hoodie Versandetikett", ENG).status, "klar");
  assert.equal(laesForsendelse("Sofie Schnoor strik Versandcode", DAO).fragtkode, "120002328");
  const salg = "laurakha har købt\n Gå til meddelelsestråden mellem dig og køberen for at generere dit fragtmærkat.";
  assert.ok(!erForsendelse("Du har solgt en artikel på Vinted", salg));
  assert.equal(laesForsendelse("Du har solgt en artikel på Vinted", salg), null);
});
