// Forsendelsen af en solgt vare, laest af Vinteds mails (bestemt af dig
// 19. oktober: ved salg hentes fragtmaerkatet og det andet, forsendelsen
// kraever, ind paa varen i appen). Rene funktioner uden imports, saa de kan
// proeves med node --test (tools/test-forsendelse.mjs).
//
// Moenstrene er maalt paa rigtige mails (vinted_mails 10-49, 9.-19. oktober):
//   »<titel> fragtmærkat – skal anvendes inden d. 26.10.2026 kl. 10.00« (GLS)
//   »<titel> Fragtkode: BRUGES INDEN D. d. 16.10.2026 kl. 10.00« (DAO)
//   »Ordreopdatering til <titel>« - paa vej, afhentes, modtaget, send nu
//   »Denne ordre er fuldført«
//   »<titel> shipping label – use by d. 04.01.2027 kl. 10.00« (mail 220, 29.
//   december: emnet paa engelsk, teksten stadig paa dansk)

export type Status = "mangler" | "klar" | "paa_vej" | "afhentes" | "modtaget" | "fuldfoert";

export type Forsendelse = {
  status: Status;
  transportoer?: string;
  sporingskode?: string;
  fragtkode?: string;
  frist?: string; // ISO
  pakke?: string;
  transaktion?: string;
  samtale?: string;
  levering?: string;
  digital?: boolean;
  maerkat?: string; // sti i Storage-mappen »maerkater«
  maerkat_type?: string;
  opdateret?: string;
  haendelser?: { at: string; tekst: string; mail?: number }[];
  // Et bundle: alle varerne i pakken (listings.id, ogsaa denne), og salget.
  pakke_med?: string[];
  bundle?: { antal: number; beloeb: number | null; mail: number; at: string };
};

export type Laest = Partial<Forsendelse> & { tekst: string };

// Raekkefoelgen: en senere mail kan ikke saette status tilbage (en paamindelse
// om at sende, efter pakken er afleveret, er ikke en ny tilstand).
export const RANG: Record<Status, number> = {
  mangler: 0, klar: 1, paa_vej: 2, afhentes: 3, modtaget: 4, fuldfoert: 5,
};

// Er mailen om forsendelsen? Paa emnet: salgsmailen naevner ogsaa
// »fragtmærkat« i teksten. Vinteds emner skifter sprog (mail 220), saa
// maerkat-mailen kendes ogsaa paa sin faste danske saetning, som
// salgsmailen ikke har. En mail, du selv sender videre (»Fwd:«/»VS:«),
// taeller med - saadan kommer et maerkat ind, der ikke kom med foerste gang.
const VIDERE = /^\s*(?:(?:fwd?|vs|videresendt|wg)\s*:\s*)*/i;
const MAERKAT_EMNE = /fragtmærkat|fragtkode:|shipping label\s*[–-]/i;
const MAERKAT_TEKST = /din fragtmærkat er vedhæftet|din fragtkode er angivet/i;
const erMaerkat = (emne: string, tekst: string) => MAERKAT_EMNE.test(emne) || MAERKAT_TEKST.test(tekst);
export function erForsendelse(emne: string, tekst = ""): boolean {
  const e = emne.replace(VIDERE, "");
  return /^ordreopdatering til |denne ordre er fuldført/i.test(e) || erMaerkat(e, tekst);
}

// Dansk tid → ISO. Sommertid fra sidste soendag i marts kl. 2 til sidste
// soendag i oktober kl. 3 (oktober 2026: 25.).
function sidsteSoendag(aar: number, md: number): number {
  const d = new Date(Date.UTC(aar, md, 0));
  return d.getUTCDate() - d.getUTCDay();
}
export function kbhTilIso(aar: number, md: number, dag: number, t: number, min: number): string {
  const s = Date.UTC(aar, 2, sidsteSoendag(aar, 3), 1);
  const v = Date.UTC(aar, 9, sidsteSoendag(aar, 10), 1);
  const somAntaget = Date.UTC(aar, md - 1, dag, t - 1, min);
  const sommer = somAntaget >= s && somAntaget < v;
  return new Date(Date.UTC(aar, md - 1, dag, t - (sommer ? 2 : 1), min)).toISOString();
}

function frist(tekst: string): string | undefined {
  const m = tekst.match(/(?:deadline for forsendelse|frist for afsendelse)\s*:\s*d\.\s*(\d{1,2})\.(\d{1,2})\.(\d{4})\s*kl\.\s*(\d{1,2})[.:](\d{2})/i);
  return m ? kbhTilIso(+m[3], +m[2], +m[1], +m[4], +m[5]) : undefined;
}

function efter(tekst: string, navn: string): string | undefined {
  const m = tekst.match(new RegExp(navn + "\\s*:\\s*#?([^\\s]+)", "i"));
  return m ? m[1] : undefined;
}

// »Okt 19 - Okt 21« → »19.–21. okt.«; »Okt 30 - Nov 2« → »30. okt.–2. nov.«
function levering(s: string): string {
  const m = s.match(/([a-zæøå]{3})\w*\s+(\d{1,2})\s*-\s*([a-zæøå]{3})\w*\s+(\d{1,2})/i);
  if (!m) return s.trim();
  const a = m[1].toLowerCase(), b = m[3].toLowerCase();
  return a === b ? `${m[2]}.–${m[4]}. ${a}.` : `${m[2]}. ${a}.–${m[4]}. ${b}.`;
}

// Hvad mailen siger om forsendelsen. null, hvis den ikke handler om den.
export function laesForsendelse(emne: string, raa: string): Laest | null {
  if (!erForsendelse(emne, raa)) return null;
  emne = emne.replace(VIDERE, "");
  // Videresendt med citat: »> Sporingskode:« - tegnet maa ikke blive vaerdien.
  const tekst = raa.replace(/\r/g, "").replace(/^[ \t]*(?:>[ \t]?)+/gm, "");
  if (erMaerkat(emne, tekst)) {
    const ud: Laest = { status: "klar", tekst: "Fragtmærkat klar" };
    const spor = efter(tekst, "Sporingskode");
    if (spor) ud.sporingskode = spor;
    const tr = efter(tekst, "Transaktions-id");
    if (tr && /^\d+$/.test(tr)) ud.transaktion = tr;
    const p = tekst.match(/(?:pakkestørrelse|pakkens størrelse)\s*:\s*(under\s+[\d.,]+\s*k?g)/i);
    if (p) ud.pakke = p[1].replace(/(\d)\.0\b/, "$1").replace(/^u/, "U");
    const f = frist(tekst);
    if (f) ud.frist = f;
    const k = tekst.match(/din fragtkode er\s+(\d{4,})/i);
    if (k) ud.fragtkode = k[1];
    const t = tekst.match(/nærmeste\s+(\S+)\s+afleveringssted/i);
    if (t) ud.transportoer = t[1].length <= 4 ? t[1].toUpperCase() : t[1];
    if (/digitale mærkat/i.test(tekst)) ud.digital = true;
    ud.tekst = "Fragtmærkat klar" + (ud.transportoer ? " (" + ud.transportoer + ")" : "");
    return ud;
  }
  if (/denne ordre er fuldført/i.test(emne) || /salg er gennemført/i.test(tekst)) {
    return { status: "fuldfoert", tekst: "Handlen er gennemført" };
  }
  const lev = tekst.match(/anslået levering er\s+([^\n]+?)\s+for\s/i);
  if (/din pakke er på vej/i.test(tekst)) {
    const ud: Laest = { status: "paa_vej", tekst: "Pakken er på vej" };
    if (lev) { ud.levering = levering(lev[1]); ud.tekst += ", levering " + ud.levering; }
    return ud;
  }
  if (/venter på, at .+ henter/i.test(tekst)) return { status: "afhentes", tekst: "Venter på, at køberen henter den" };
  if (/har modtaget sin ordre/i.test(tekst)) return { status: "modtaget", tekst: "Køberen har modtaget den" };
  if (/forlængelse af leveringsfristen/i.test(tekst)) return { tekst: "Køberen har forlænget fristen" };
  if (/hent den forudbetalte mærkat/i.test(tekst)) return { status: "mangler", tekst: "Vinted beder dig hente mærkatet" };
  if (/sæt mærkaten på din pakke|tid til at sende/i.test(tekst)) return { tekst: "Vinted minder dig om at sende" };
  return { tekst: "Ordreopdatering" };
}

// Laeg en ny mails oplysninger oven i det, annoncen ved. Status gaar kun
// frem; et felt, mailen ikke naevner, bliver staaende. Samme mail to gange
// (?genlaes) er én haendelse.
export function fletForsendelse(gammel: Forsendelse | null, ny: Laest, at: string, mail?: number): Forsendelse {
  const g: Forsendelse = gammel ? { ...gammel } : { status: "mangler" };
  const { tekst, status, haendelser: _h, ...felter } = ny;
  for (const [k, v] of Object.entries(felter)) {
    if (v !== undefined && v !== null && v !== "") (g as Record<string, unknown>)[k] = v;
  }
  if (status && RANG[status] >= RANG[g.status]) g.status = status;
  const h = (g.haendelser ?? []).filter((x) => mail === undefined || x.mail !== mail);
  h.push({ at, tekst, ...(mail !== undefined ? { mail } : {}) });
  h.sort((a, b) => a.at.localeCompare(b.at));
  g.haendelser = h.slice(-20);
  g.opdateret = at;
  return g;
}

// Det vedhaeftede maerkat blandt mailens filer: en PDF foerst, ellers det
// stoerste billede over 10 kB (Vinteds logoer er smaa, indlejrede billeder).
export type Fil = { navn: string; type: string; data: Uint8Array };
export function vaelgMaerkat(filer: Fil[]): Fil | null {
  const pdf = filer.find((f) => /pdf/i.test(f.type) || /\.pdf$/i.test(f.navn));
  if (pdf) return pdf;
  const bil = filer.filter((f) => /^image\/(png|jpe?g|gif)/i.test(f.type) && f.data.length > 10000)
    .sort((a, b) => b.data.length - a.data.length);
  return bil[0] ?? null;
}

// Et bundle (bestemt af dig 18. november): flere varer solgt til én koeber
// for ét beloeb, sendt i én pakke. Salgsmailen naevner ingen titler, kun
// »Saml 2 artikler i et bundle« (vinted_mails 166); fragtmailen naevner dem
// alle under »Artikel:«, én pr. linje (vinted_mails 170).

// Antallet af varer i et bundle; 0, hvis salget er én vare.
export function bundleAntal(tekst: string): number {
  const m = tekst.match(/saml\s+(\d+)\s+artikler\s+i\s+et\s+bundle/i)
    ?? tekst.match(/(\d+)\s+(?:artikler|varer|items)\s+i\s+(?:et|ét)\s+bundle/i);
  const n = m ? Number(m[1]) : (/\bbundle\b/i.test(tekst) ? 2 : 0);
  return n >= 2 ? n : 0;
}

// Titlerne i pakken, som fragtmailen skriver dem (én eller flere).
export function pakkensArtikler(raa: string): string[] {
  const tekst = raa.replace(/\r/g, "").replace(/^[ \t]*(?:>[ \t]?)+/gm, "");
  const m = tekst.match(/artikel(?:navn)?\s*:\s*\n([\s\S]*?)\n\s*(?:pakkens størrelse|pakkestørrelse|sporingskode)\s*:/i);
  if (!m) return [];
  return m[1].split("\n").map((s) => s.trim()).filter((s) => s.length >= 3);
}

// Bundlets beloeb delt paa varerne efter deres udbudte pris, i hele kroner,
// saa summen passer praecis (resten til den dyreste). Uden priser: ligeligt.
export function delBundle(beloeb: number, priser: number[]): number[] {
  const n = priser.length;
  if (!n) return [];
  const p = priser.map((x) => (Number(x) > 0 ? Number(x) : 0));
  const sum = p.reduce((a, b) => a + b, 0);
  const vaegt = sum > 0 ? p.map((x) => x / sum) : p.map(() => 1 / n);
  const ud = vaegt.map((v) => Math.floor(beloeb * v));
  let rest = Math.round(beloeb) - ud.reduce((a, b) => a + b, 0);
  const orden = p.map((x, i) => i).sort((a, b) => p[b] - p[a] || a - b);
  for (let i = 0; rest > 0; i = (i + 1) % n, rest--) ud[orden[i]]++;
  return ud;
}
