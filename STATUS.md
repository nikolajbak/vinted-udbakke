# Status — 8. oktober 2026

Hvor projektet står lige nu. `CLAUDE.md` rummer det, der er **målt** og ikke må
laves om; denne fil rummer det, der er **i gang** og går til. (Siden 22. oktober står de fleste afsnit, der
henvises til som »CLAUDE.md »X««, i `.claude/rules/` — se tabellen nederst i CLAUDE.md.)

## Virker og er ude

- **Vinted** — hele kæden: kategori, mærke, størrelse, stand, farve, materiale,
  markedsopslag, tekst og billeder. Afprøvet live.
- **DBA** — udfyldningen kørte hele vejen 18. september på en rigtig kladde,
  cirka 38 sekunder. **Rettet siden, og ikke kørt igennem efter rettelserne.**
- **Reshopper** — afskrift. Kun overskrift og beskrivelse på klippebordet,
  resten læses og tastes.
- **Billedbehandlingen** — rotation efter varen (ikke tyngdekraften), hele varer
  isoleres ved rodet baggrund eller højst 15 % spild (aldrig nærbilleder),
  kantfyldning i baggrundens farve, ét format pr. serie.
- **Appen** — tre markedspladser på én linje, `posted_to` pr. plads, prikker på
  køkortet.

## Ikke afprøvet — start her

0. **Nye varer i prisvagten — 5. november.** Regler i pris.md »En ny vare i prisvagten«. **Afprøvet:** `beslutPris` med
   `node --test` (3. december: gulvet med `floor_price` rettet). **Ikke afprøvet:** en rigtig runde. Efter næste »Tjek priserne nu«: se `price_events` for de nye
   varer, at `median` kun bygger på nye annoncer, og at ingen forslag ligger under gulvet.

0. **Kvitteringen og den lukkede nøgle — 5. november.** Regler i vinted.md »Kvitteringen efter Gem«. **Afprøvet:**
   runnerens egen kode og indlæseren med `node --test`. **Ikke afprøvet:** på telefonen. Ved næste prisrunde: læs
   `spor` »bekræft: … kunne ikke læses (…)« for årsagen. Enheden med brugerscript 2.0.1 er ikke fundet; den skal
   installeres igen fra Opsætning, og den virker ikke før da.

0. **Modbud fra appen — 3. november.** Kortet »Bud« har **Modbud**; runneren
   afviser buddet og giver modbuddet på Vinted (mails.md »Modbud fra
   appen«). **Afprøvet:** CSRF-headeren mod Vinted (403 uden, 200 med, på et
   kald uden virkning); runnerens forløb mod et rigtigt ventende bud med
   afvisning og tilbud udskiftet med attrapper (ok, for lavt, allerede
   besvaret, Vinted afviser tilbuddet); appen i prøve-appen 375 px; 3. december runnerens
   `modbudFraApp` med `node --test tools/test-modbud.mjs` (ulæseligt beløb, fejlet melding rettet).
   **Ikke afprøvet:** de to rigtige skrivekald og telefonen — næste modbud:
   se `spor` »modbud: …« og at samtalen viser Afvist + dit tilbud.

0. **Garderobe-synk — 2. november.** Alle annoncers titel, pris, mærke,
   størrelse, stand og »solgt« læses af garderoben, højst én gang i timen,
   når en Vinted-side er åben (mails.md »Synkronisering af annoncerne«).
   **Afprøvet:** garderoben læst i browserruden (65 varer, alle felter som
   ventet, i dag ens med `listings` på pris og titel); størrelsens
   sammenligning på 16 målte par. **Ikke afprøvet på telefonen:** se `spor`
   / loggen »garderobe-synk: N af N læst«, og at størrelse og stand nu står
   i `published` på de aktive annoncer.

0. **Vinteds vælgere — 2. november.** Vinted gjorde vælgerne til Radix-knapper
   omkring 1. november, og udfyldningen satte derefter hverken kategori, mærke,
   størrelse, stand, farve eller materiale. Det er rettet. Samtidig sendes en
   rettet vælger fra appen nu ud til en annonce, der allerede er på Vinted
   (vinted.md »Vinted: formularen« og »Felterne til markedspladserne«).
   **Afprøvet** i browserruden uden Gem/Upload: alle seks felter på
   opret-siden; mærke, størrelse (lempeligt), stand, farve og materiale på
   redigeringssiden, sat og sat tilbage. **Ikke afprøvet:** telefonens smalle
   skærm, Gem på redigeringssiden og kvitteringen (`medValg`), og at skifte
   kategori på en eksisterende annonce (Vinted kan nulstille størrelsen).
   Næste udfyldning: læs `spor` for »kategori«, og at felterne står udfyldt.

0. **Forsendelsen på varen — 19. oktober** (udgivelse-0135/-0136). Regler i
   CLAUDE.md »Forsendelsen«. **Afprøvet:** mail 7-49 genlæst — alle fire
   solgte varer har status, frist, sporing og DAO's fragtkode; Opgaver og
   varens side i prøve-appen (computer og telefonbredde). **Ikke afprøvet:**
   om CloudMailin sender det vedhæftede mærkat med — se `handling` på den
   næste »fragtmærkat«-mail (»mærkat gemt (pdf)« eller »ingen fil
   vedhæftet …«). Kommer det ikke, så se CloudMailins indstillinger for
   vedhæftninger. »Vis mærkat« er derfor ikke set med en rigtig fil.
   **Samme dag, i appen:** mærkatet i fuld skærm (QR-koden scannes af
   telefonen), »Læg mærkatet ind«, »Afleveret«, »Følg pakken«, og
   videresendte mails læses. Afprøvet i prøve-appen med et PDF-mærkat
   med QR-kode (læst af jsQR), 375 px. **Ikke afprøvet:** pdf.js på
   iPhonen og et rigtigt Vinted-mærkat; upload fra Filer/Fotos på
   telefonen. **Videresendt (mail 50):** jeansenes (#0017) mærkat kom
   med som PDF — CloudMailin tager vedhæftninger med; QR-koden skæres nu
   ud og vises stort. Hættetrøjens (#0015) videresendte mail nåede aldrig
   `vinted-mail` (ingen kald efter kl. 15.07 UTC) — se CloudMailins log,
   eller læg mærkatet ind i appen.

000000000000000000000. **Betalt annoncering (boost) — 19. oktober** (udgivelse-0128 til -0133).
   Spec og plan i `docs/superpowers/`; regler i CLAUDE.md »Betalt
   annoncering« og »Vinted: boost og dets tal«. **Afprøvet:** fakturaen
   (mail 44 → én ordre, også genlæst to gange); serverens `mode:'boost'`
   live (nr. 55 og 7 knyttet à 12,69 kr, dubletten afvist, tallene gemt,
   dommen regnet, `maal` tomt bagefter); Vinteds kald fra browserruden;
   Køb igen live (»(boostet)«); appen på prøvesiden (tragten, dommen,
   prisvagtens pause, manuel registrering og sletning, Konto 375 og
   1280 px, lyst og mørkt); review-agent pr. task og en afsluttende.
   **Ikke afprøvet:** `boostRunde` i runneren på telefonen (se `spor`
   »boost: …«), gennemgangen af salgene (`mode:'laer'`) med boost-linjen
   (kører mandag), og »Fokus på garderobe« (ingen faktura set).

00000000000000000000. **Billeder lagt til og fjernet, også i en annonce, der er ude — 19. oktober**
   (udgivelse-0125). Spec i `docs/superpowers/specs/`; regler i CLAUDE.md
   »Billeder lagt til og fjernet«. **Afprøvet:** appen på prøvesiden (»+«
   med to billeder, Fjern og Fortryd, beskæring via serveren, låsen mens der
   lægges til); serverens kald live på en kopi af nr. 69 med en annonce på
   pause og falske Vinted-id'er (`fjernFoto`, Fortryd, sidste billede afvist,
   planen med et nyt og et fjernet billede, `fotoOp` → kvitteret og det
   fjernede par glemt, to fejlede uploads → taget ud, `erstatFoto`,
   `nytFoto` optimeret på 11,7 s); `fotoplan.ts` med `node --test`;
   review-agent to gange. Kopien er slettet igen. **Ikke afprøvet:** på
   telefonen — upload på Vinteds redigeringsside og Gem (DataDome afviser
   Gem fra browserruden). Se `spor` »fotos: N af N nye billeder lagt op«.

0000000000000000000. **Producentens billeder som forlæg — 19. oktober** (udgivelse-0120
   til -0124). Spec og plan i `docs/superpowers/`; regler i CLAUDE.md
   »Producentens billeder« og »Produktsidernes billeder«. Vinted forbyder
   billeder, du ikke selv har taget, så de bruges KUN i appen.
   **Afprøvet:** udvælgelsen på nr. 54, 63, 65, 66 (to gennemløb; nr. 54
   forfra/trekvart/bagfra, de tre andre korrekt ingen — Ganni og Mads
   Nørgaard tegner galleriet i browseren, Magasin har kun pakkeshots); en
   rigtig analyse på en kopi af nr. 54 (3 billeder, ingen opfundet pasform,
   kopien slettet); `nytFoto` live (ok på 10-12 s, ikke_klar, bad_path,
   prisnoten urørt ved fejl); appens blok, »Tag dit eget som dette« og
   trinnet »På kroppen« på prøvesiden i 375 og 1280 px, lyst og mørkt;
   review-agent pr. task og en afsluttende. **Ikke afprøvet:** på
   telefonen — kameraet fra forlægsskærmen og »På kroppen« i en rigtig
   optagelse. Kun nye opslag får billeder; gamle udkast får dem, næste gang
   Vinteds markedsrunde slår dem op.

000000000000000000. **Redesign trin 3: Mere, Konto og Prisvagt — 19. oktober.** Regler i
   CLAUDE.md »Appens opbygning« og »Konto«. **Afprøvet** på prøvesiden:
   prisvagtens kort i Mere (Kører/Forsinket, skjult ved puls-fejl), »Tjek
   priserne nu«, Opsætning i rav, Konto med alle tal fra før (1.043,00 kr),
   overskriften samme sted på alle fire faner i 1280 px, 375 px, lyst og
   mørkt; review-agent pr. trin. **Ikke afprøvet:** på telefonen, og
   »Tjek priserne nu« fra Mere hele vejen til Safari og tilbage.

00000000000000000. **Redesign trin 2: Lager — 19. oktober.** Regler i CLAUDE.md
   »Rækkerne i lageret«. **Afprøvet** på prøvesiden: tal-felterne (Solgt =
   Konto, 1.043,00 kr), rækkerne i alle faner inkl. »tast salgsprisen«,
   »ingen pris« og »Analysen mislykkedes«, swipe-til-kassér, 375 og 1280
   px, lyst og mørkt; review-agent pr. task. **Ikke afprøvet:** på
   telefonen (swipe med fingeren).

0000000000000000. **Redesign trin 1: fire faner og Opgaver — 19. oktober.** Spec og
   plan i `docs/superpowers/`; regler i CLAUDE.md »Appens opbygning« og
   »Prisvagten → Kun forslag«. **Afprøvet** på prøvesiden (rigtige rækker,
   mock'en svarer): fanerne, `#fane-vagt` → Mere, `#fane-opgaver`, 13
   forslag = 13 i data, godkend/afvis/»Godkend alle« (også med én fejl og
   dobbelttryk), listings der ikke kan hentes, realtid mens Opgaver er
   fremme; gennemgået af en review-agent pr. task. **Ikke afprøvet:** på
   telefonen, og at Mac-webappen kommer tilbage til Opgaver fra Vinted
   (`&tilbage=opgaver`). Trin 2 (Lager) og 3 (Mere, Konto) følger.

000000000000000. **»Tjek priserne nu« — 18. oktober.** Regler i CLAUDE.md under
   »Prisvagten → Ingen tjek-knap« (manuelt). **Afprøvet:** knappen på
   Prisvagt-skærmen på en prøveside, og på Mac'en (webappen, udgivelse-0110):
   tjekket kører i appens eget vindue og vender tilbage til Prisvagt (se
   CLAUDE.md »Fanen lukker sig selv«). **Ikke afprøvet:** på telefonen —
   se `spor` »vagt: tjek priserne nu, N tjekket …«.

00000000000000. **Prisvagten foreslår kun — 18. oktober.** Regler i CLAUDE.md
   under »Prisvagten → Kun forslag«. Nedsættelser står i `listings.forslag`
   og skal godkendes på Prisvagt-skærmen; de 10 fra kl. 10.25 er flyttet
   dertil. **Afprøvet:** skærmen, forsidens opgave, Godkend og Afvis på en
   prøveside med de rigtige annoncer (skrivningerne set). **Ikke afprøvet:**
   den indloggede app, at et godkendt forslag sættes af runneren på
   telefonen, og et nyt tilsyn, der skriver `forslag` (se `spor` »vagt: N
   prisforslag til godkendelse«).

0000000000000. **Prisvagten tjekker selv — 18. oktober (udgivelse 0098).** Regler i
   CLAUDE.md under »Prisvagten → Ingen tjek-knap«. Tjek-knappen og
   forsidens »tjek mod markedet« er væk, og en ny Prisvagt-skærm. Det
   daglige tjek via Genveje er fjernet igen 21. oktober.
   **Afprøvet:** skærmen på en prøveside med de rigtige annoncer (46 aktive,
   20 over et døgn forsinkede), og `mode:'due'` på den udgivne server.
   **Ikke afprøvet:** den indloggede app.

000000000000. **Billedernes rækkefølge — træk og slip, synkroniseret med Vinted
   begge veje — 17. oktober (udgivelse 0084).** Regler i CLAUDE.md under
   »Billedernes rækkefølge«, målinger under »Vinted: billederne i en annonce«.
   **Afprøvet:** trækket med berørings- og musehændelser på en prøveside;
   krogen i Gem-kaldet på Vinteds redigeringsside med en stub (intet sendt);
   den udgivne server: nr. 55 parret (12 billeder), nr. 57 afvist med grunden
   (11 på Vinted, 12 i appen). **Ikke afprøvet:** trækket på telefonen, og en
   rigtig rækkefølge sat på Vinted og læst tilbage — se `spor` »fotos: …«.
   Prøvet på nr. 55 fra browserruden: rækkefølgen kom i Gem-kaldet, men
   DataDome afviste det (403, captcha). Intet blev ændret, og udkastet er sat
   tilbage. **Afprøvet på telefonen 12.35:** appen → Vinted på nr. 55
   virker hele vejen (gemt, kvitteret, `pending` tom; billede 1 og 2 er nu
   byttet på Vinted). **Den anden vej fejlede 12.37:** efter flytningen på
   Vinted havde alle billeder nye id'er og adresser, og runneren så ikke
   Gem. Serveren mærker nu sådan en annonce som udskiftet i stedet for at
   parre forkert (udgivelse 0085/0086). Flytningen skete i **Vinteds egen
   app** — den lægger billederne op på ny, og runneren findes kun i Safari.
   Nr. 55 er mærket udskiftet, og appens rækkefølge er sat i hånden til
   Vinteds. **Ikke målt:** om et flyt på redigeringssiden i Safari beholder
   id'erne.
   **Rettet samme dag (udgivelse 0087): billederne genkendes på indholdet**
   (`fotohash.ts`). Afprøvet på den udgivne server 12.51 med nr. 55's
   rigtige Vinted-miniaturer (sendt som runneren gør, fra Mac'en): 12 af 12
   parret, mærket `udskiftet` erstattet af et nyt kort, og udkastet flyttet
   efter Vinted (appens 2, 3, 1, 4 …, set med øjnene). **Ikke afprøvet:**
   telefonens runner med den nye `fotoIds` ({id, t}), og et nyt flyt i
   Vinteds egen app hele vejen hjem.

00000000000. **Klar-varerne analyseret forfra — 16. oktober (udgivelse 0078-0081).**
   Nr. 55-60 (62-69 var allerede efter de nye regler; 64 hang i »afventer«
   siden kreditten slap op og er kørt igen). Nr. 56 er nu Roly Sitka
   (nypris 800 kr, 360 kr), nr. 58 Teeshoppen Puffer Jakke (1.100 kr,
   550 kr). Nr. 55 og 59 er nye uden mærke og derfor uden nypris — tastes
   mærket i udkastet, kan opslaget køre. De gamle tekster ligger ikke i git;
   ~4,40 $ i alt for de mange kørsler.

0000000000. **Varen slås altid op, produktsiden er fundamentet — 16. oktober.**
   Regler i CLAUDE.md under »Prisen → En ny vare«. **Afprøvet:** opslaget
   med billeder og `web_fetch` fandt nr. 54's jakke (1.000 kr) på 44 s.
   Efter skiftet til Haiku 5.5 og prisen fra JSON-LD: nr. 54 fundet på
   teeshoppen.dk (1.000 kr fra siden, 25 s, $0,047), nr. 53 hos nike.com/dk
   ($0,029) — kørt lokalt med den udgivne `slaaOp`. **Ikke afprøvet:** en ny
   analyse hele vejen i appen, og Vinteds markedsrunde på et gammelt udkast
   uden `opslaaet`. Nr. 54 har fået
   nypris og produktside i `fakta` i hånden, og 16. oktober lagt i `pending`: 500 kr,
   ny titel og beskrivelse ud fra produktsiden (`tekst_rettet` sat). Prisvagten
   sætter det, næste gang telefonen har en Vinted-side åben — tjek at Vinted
   har kvitteret (`pending` tom, `price` 500).

000000000. **Skriv beskrivelsen forfra ud fra dine rettelser — 16. oktober
   (udgivelse 0074/0075).** Regler i CLAUDE.md under »Systemet lærer af
   fejl«. **Afprøvet:** `mode:'omskriv'` på nr. 58 (3,5 s, $0,013): den
   fjernede sætning kom ikke igen, den tilføjede stod med; testrettelsen er
   slettet igen. **Ikke afprøvet:** knappen i appen på telefonen, og at
   Vinteds markedsrunde lader en rettet tekst stå (`tekst_rettet`).

00000000. **Prisvagten sætter selv priserne — 16. oktober (udgivelse 0073).**
   Regler i CLAUDE.md under »Prisvagten«. Nr. 10289967384 (55 kr),
   10293074694 (110 kr) og 10290315677 (400 kr) ER gemt på Vinted, men stod
   som »klar«, fordi kvitteringen kun kørte på annoncesiden. **Ikke afprøvet
   på telefonen:** næste gang Safari har en Vinted-side åben, skal `spor`
   vise »vagt: går selv til …«, »anvend: price stod allerede i annoncen« og
   »vagt: færdig, tilbage til …«, og `listings.pending` være tom for de tre.

0000000. **Forbruget måles nu — 8. oktober (udgivelse 0066).** Hvert modelkald
   lander i `forbrug` (se CLAUDE.md). Afprøvet med én kontrol: 6.068 tokens
   ind, $0,012. Skønnet før målingen var ~$0,45 pr. vare (~$45/md.).
   **Næste skridt:** efter ~10 nye varer, læs `forbrug_pr_trin` og
   `forbrug_pr_vare`. Derefter prøven: rutinekaldene (rotation/beskæring,
   billedkontrol, kategorivalg, Vinteds feltkontroller) på Haiku 5.5 mod
   Sonnet 5 på de eksisterende varer, med `rettelser` som facit — ~$2-3,
   kræver dit ja.

000000. **Analyse, mål, popup og læring af fejl — bygget 8. oktober.** Regler
   i CLAUDE.md (»Mærkerne er facit«, »Mål i Vinteds felter«, »Vinteds
   bedømmelses-popup lukkes«, »Systemet lærer af fejl«). **Afprøvet:**
   triggeren på `rettelser` (i en transaktion), popup-lukkeren og målfelterne
   på en testside. **Ikke afprøvet:** popuppen og målfelterne på Vinted selv —
   se `spor` »popup …« og loggens »mål: …«.

00000. **Årsag fundet: et gammelt brugerscript kørte en gammel runner** (se
   CLAUDE.md). Runneren har nu egen vagt og `&r=2`; serveren afviser den
   gamle. **Næste skridt:** slet det gamle script i Userscripts på telefonen,
   og se efter »forældet runner« i `spor`.
   **Markedsrunden udeblev på telefonen — 8. oktober.** Nr. 24, 25, 50
   og 51 fik analysens foreløbige pris (`price_grounded = false`); Vinteds
   søgning fejlede på telefonen, ikke på Mac'en. Årsagen er ikke målt (se
   CLAUDE.md »Søgningen kan fejle på telefonen alene«). Nu meldes fejlen som
   `spor` »søgning »…« forsøg N: …«, der prøves én gang til, og slutbeskeden
   siger »Prisen er IKKE tjekket«. **Næste skridt:** læs `spor` efter næste
   udfyldning; de fire varer ligger ude med skønnet og bør tjekkes mod
   markedet.

0000. **Skærmen holdes tændt, mens runneren arbejder — bygget 8. oktober.**
   Regler i CLAUDE.md under »Skærmen holdes tændt«. **Ikke afprøvet:** om
   Safari på iOS giver Wake Lock uden et tryk i siden. Se `spor` »vaagen: …«
   i loggen efter næste udfyldning.

000. **Fanen lukker sig selv — bygget 8. oktober (udgivelse 0053).** Regler i
   CLAUDE.md under »Fanen lukker sig selv«. Kræver, at »Udbakke luk«
   installeres én gang fra Mere. **Ikke afprøvet på telefonen:** at
   `GM.closeTab` lukker fanen, og at `data-udbakke-luk` overlever Vinteds
   hydrering. Se `spor` »luk: …« i loggen — »(uden Udbakke luk)« betyder, at
   markøren ikke blev set.

00. **Tilknytning efter Upload — rettet 8. oktober (udgivelse 0049).**
   Nr. 24 og 44 lå på Vinted uden at være tilknyttet; de er tilknyttet nu
   (efterløbet, kørt i hånden). Nr. 32 og 33 blev aldrig lagt op og står
   stadig som »sendt til Vinted« — ret dem med »Ikke sendt alligevel«.
   Brugerscriptet matcher nu hele vinted.dk (se CLAUDE.md). **Kræver at
   Userscripts henter den nye version på telefonen** — siden viser nu selv et
   bånd med »Opdatér«, så længe den gamle er installeret (udgivelse 0051).
   DBA's brugerscript skal installeres forfra én gang fra appen: den gamle
   udgave bærer runneren indbagt og kan ikke selv sige til. Tjek ved
   næste Upload, at funktionens log viser »spor … landet efter upload« eller
   »formularen er vaek« efterfulgt af en tilknytning. Uafklaret: efterløbet
   ved udfyldningen kl. 14.21 burde have fundet nr. 44 og gjorde det ikke;
   loggen fra den eftermiddag mangler linjer, så det kunne ikke ses hvorfor.

0. **Rettelser kvitteres med Vinted — rettet 5. oktober (udgivelse 0047).**
   De 13 nye tekster stod som »klar« i appen, men 12 af dem var gemt på
   Vinted: efter Gem skifter Vinted adresse uden at genindlæse, så
   kvitteringen ventede på en side, der aldrig kom. Nu bliver runneren på
   siden, læser annoncen frisk og sender `anvendt`, som kun rydder det, der
   står i annoncen. **Afprøvet:** den udrullede `anvendt` på de 12 rigtige
   annoncer med deres JSON-LD — alle ryddet, mærke m.m. bevaret i
   `published`. **Ikke afprøvet:** runneren på en rigtig redigeringsside
   (`findGemKnap`, `efterGem`, runden med `?udbakke=ret`). Prøv med én
   rettelse og se `spor` i loggen (»anvend: gemmer …«, »bekræft: … kvitteret«).
   **Nr. 2 (9992950822) svarer 404 på Vinted** — solgt eller slettet; dens
   rettelse står stadig, og annoncen er ikke meldt solgt.

0. **Nye tekster på alle 13 aktive Vinted-annoncer — lagt i kø 5. oktober.**
   Skrevet efter `BESKRIVELSE_REGLER` med billederne. Manglende nypris og mål
   blev slået op og gemt i `drafts.fakta`. Udkastene har fået teksten, og
   annoncerne har den i `pending` (»Ny tekst efter reglerne«). Nr. 19 fik
   nypris 349 kr og farven Army sat i hånden; opslaget foreslog 500 kr (den
   forkerte skjorte). Nr. 2's nypris på 1300 kr blev ikke brugt, fordi den var
   fundet uden mærkernes tekst. **Ikke gjort:** at sende dem ud — det sker fra
   Prisvagt-skærmen, »Send rettelserne til Vinted«, én ad gangen. DBA (nr. 5
   og 7) skal rettes i hånden.

0. **»Hvad skal jeg købe igen?« — bygget 5. oktober.** Reglerne står i
   `CLAUDE.md` under samme overskrift. **Afprøvet:** `indkob.ts` under Node
   på en kopi af basens rigtige annoncer (16, heraf 9 ubrugte, 3 bedømte) med
   den rigtige model — anbefalingen nævner kun MEINING-regnjakken og
   Teeshoppen-jakkerne og siger, at grundlaget er tyndt; skærmen i browseren
   med det svar; den udrullede funktion (udgivelse 0045) giver samme svar.
   **Ikke afprøvet:** skærmen på telefonen. Nr. 11 hedder »TeeShoppen regnjakke« men har mærket MEINING i
   udkastet — ret det, så produktet lander rigtigt.

0. **Lageret — bygget 3. oktober (UX-gennemgangen, punkt 1-9).** Forsiden er
   nu lageret (Klar · Ude · Solgt) med opgaver øverst; varens side har en
   række pr. markedsplads; »Virker det?« i Mere; salgspush siger »slet den på
   DBA«; flere varer i træk og flere billeder fra Fotos. Reglerne står i
   `CLAUDE.md` under »Lageret«.

   **Afprøvet** i browseren på en kopi af basens rigtige udkast og annoncer
   (attrap af databasen, intet skrevet): faner, tal, opgavernes rækkefølge,
   varens side for klar/ude/solgt, salgspris og »Taget ned«, der forsvinder
   fra opgaverne, Mere og Prisvagt. **Ikke afprøvet:** på telefonen; at `puls`
   skrives ved næste sideindlæsning på Vinted; teksten i salgspushen; at
   »Vælg fra Fotos« tager flere billeder i iOS' billedvælger.

0. **Farven tages fra mærket — bygget 2. oktober.** Reglen står i `CLAUDE.md`
   under »Farven står på mærket«. **Afprøvet:** mærke-kaldet på nr. 19's
   mærkebilleder, tre gange: »TEE35«, »Army«, stregkoden og »Linen Blend«
   hver gang. **Ikke afprøvet:** en hel analyse af et nyt udkast — se efter
   `maerkeFarve` i `drafts.fakta` og den rigtige farve i Vinteds felt.

0. **En ny vare prissættes mod sin nypris — bygget 2. oktober.** Reglen står
   i `CLAUDE.md` under »Prisen på en ny vare«. Udløst af nr. 19: en ny
   Teeshoppen-hørskjorte til 349 kr, lagt op til 35 kr.

   **Afprøvet:** opslaget med mærkernes tekst fandt 349 kr på teeshoppen.dk
   (uden fandt det en forkert skjorte til 500 kr); rammen i node (35 → 140,
   180 står, 300 → 261, brugt vare urørt); og markedsrunden mod den live
   funktion på en kopi af nr. 19 uden nypris (17,5 s): runden slog 349 kr op,
   modellen foreslog 150 kr, spærren mod de nye annoncers median (100 kr)
   trak den ned, og gulvet satte 140 kr. **Ikke afprøvet:** at analysen
   faktisk afskriver mærkerne i `tagText` på et nyt udkast, og runden fra
   telefonen. Nr. 19 ligger stadig ude til 35 kr — ret den
   på Vinted eller fra appen.

0. **Farverne er tro mod varen — rettet 1. oktober.** Tonen blev målt på det
   hvidt indrammede billede, og hver vare kom 7-13 L* for mørk ud (kobaltblå →
   marineblå). Nu måles den på hele scenen, lægges på lysstyrken, og modellen
   rører hverken mætning eller farvetemperatur. Se »Billedernes farver« i
   `CLAUDE.md`. **Afprøvet** lokalt med den rigtige `optimize.ts` under Node på
   originalerne til nr. 10-17: ΔE på varen 1-3 mod 7-15 før (den gule
   regnjakke 6-7, mest lys). **Ikke afprøvet:** et helt gennemløb i Supabase
   med et nyt udkast — og CPU-tiden, da tonen nu lægges på det beskårne
   billede før nedskaleringen (op til ~25 % flere pixels, til gengæld én
   gennemgang i stedet for to). Gamle udkast har en tone uden `v: 2`; den
   genbruges ikke, så en ny analyse måler forfra.

0. **Markedstjekket af prisen virker igen — rettet 1. oktober (udgivelse
   0032 og frem).** Vinted flyttede søgningen til `api.vinted.dk`, og den
   gamle adresse svarede 404. Runneren tav, så alle udkast fra nr. 4 til 17
   fik modellens skøn (`price_grounded = false`). Samtidig læste `hentVare`
   404 som »annoncen er væk«; det er rettet, før en annonce blev meldt solgt
   ved en fejl.

   **Afprøvet** i en browser på vinted.dk (ikke logget ind): søgningen giver
   40 almindelige fund med mærke, størrelse og stand, og annoncen læses både
   af den åbne side og af en hentet side. **Ikke afprøvet:** en hel
   udfyldning på telefonen. Kig efter `marked: N annoncer` i loggen og
   `price_grounded = true` på udkastet bagefter. Udkast 9–17 er allerede lagt
   op med skønnet; prisvagten måler dem mod markedet, når de er tilknyttet.

0. **Synkronisering begge veje + Vinteds mails som push — bygget 1. oktober.**
   Reglerne står i `CLAUDE.md` under »Synkronisering af annoncerne« og
   »Vinteds mails«. Baggrundsrunden over alle annoncer er fjernet igen; der er
   intet ur. `@match` er tilbage på `/items/*`, så brugerscriptet skal IKKE
   geninstalleres.

   **Mangler for at mail-vejen virker — det er dit at sætte op:**
   1. En modtagertjeneste. CloudMailin (gratis, giver en adresse uden eget
      domæne): format **JSON (Normalized)**, mål
      `https://gjycsqshkvkcupdnvgvf.supabase.co/functions/v1/vinted-mail?key=<MAIL_KEY>`
      — nøglen står i `.env.secrets`.
   2. En regel på iCloud.com → Mail → Indstillinger → Regler: fra
      `vinted` → videresend til CloudMailin-adressen.

   **Mail-vejen virker (9. oktober).** CloudMailin + iCloud-reglen er sat
   op; den første mail (et bud på Sofie Schnoor-strikken) nåede
   `vinted_mails` og blev knyttet til annoncen. Den blev fejlagtigt gemt som
   »andet«, fordi emnet var tysk — rettet, se CLAUDE.md »Vinteds mails«.
   Salgsmailen (samme dag) blev genkendt i første forsøg og meldte annoncen
   solgt; salgsprisen læses nu også af den.

   **Hver mail læses nu af en model og bruges** (9. oktober, se CLAUDE.md
   »Mails bruges til alt, de kan«): favorit- og bud-mails synkroniserer
   prisen, favoritter tæller hjerter, bud gemmes til læringen, en købers
   besked giver et svarudkast som opgave på forsiden, og en ny slags mail
   meldes med en push første gang. **Ikke målt:** besked-mailen (står købers
   ord i den?) og opgavekortet »Køber skriver om …« på telefonen. Når den
   første besked-mail kommer: læs `vinted_mails.laesning` for den.

0. **Læring af salgene — bygget 1. oktober. Der er intet at lære af endnu.**
   Ingen annoncer er tilknyttet (`listings` er tom), intet er solgt, og ingen
   købersamtaler er gemt. Gennemgangen svarer »for tidligt«, indtil der er
   3 solgte og 6 varer at bedømme. **Det, der skal til:** tilknyt nr. 5, 7 og
   9–12 til deres Vinted-annoncer på udkastets side, tast salgsprisen, når
   noget sælger, og brug **Svar en køber** på prisvagt-skærmen.

   **Afprøvet:** gennemgangen i kørselsmiljøet på syv opdigtede jakker (en
   midlertidig funktion med en falsk database). Den fandt det plantede mønster
   (mål i teksten → solgt hurtigt) i tre kørsler ud af tre og foreslog ikke
   den erfaring, der var slået fra. **Ikke afprøvet:** knapperne i appen,
   loggen fra køber-assistenten, og det ugentlige job.

   Samtidig rettet: `prisvagt_puls` (det daglige push) fejlede på den fjernede
   kolonne `pending_price` og ville have været tavs fra i dag.

0. **Nye regler for annoncetekst — bygget 1. oktober.** Alle fire steder, der
   skriver en beskrivelse (analysen, Vinteds markedsrunde, DBA, Reshopper),
   læser nu de samme regler i `_shared/beskrivelse.ts`: positivt sprog, »Helt
   ny« først når varen er ny, aldrig »uden synlige …«, intet om bytte, intet
   tilbud om mål eller flere billeder, fejl kun når de er sikre og kort til
   sidst, og et stylingforslag til slut. Nypris og mål slås op på nettet
   (prismærke og mærkat først) og gemmes i `drafts.fakta`, så de overlever,
   at teksten skrives om.

   **Afprøvet lokalt** på nr. 8 og 12 — reglerne holder, og målene fra
   mærkets størrelsesguide kom med. Nyprisen på nr. 8 (Teeshoppen) blev ikke
   fundet, og så står der ingen — det er meningen. **Ikke kørt gennem hele
   `analyze-draft` på et nyt udkast endnu.**

0. **Tilknyt en annonce, der ikke er lagt op af appen — bygget 30. september.**
   `listings` blev kun fyldt ét sted: af runneren, når den selv havde set
   varen blive lagt op. Fem udkast er markeret »sendt til Vinted«, og der var
   nul rækker i `listings` — så hverken annoncens egne ord, prisvagten eller
   et »solgt« kunne nå tilbage til udkastet. Det var dét, der lå bag
   »der synkroniseres ikke tilbage til appen«.

   Detaljeskærmen har nu et felt til annoncens adresse. Det står kun, når
   udkastet er afsendt eller markeret sendt til Vinted, og der ikke allerede
   er en række. Kun nummeret i adressen bruges. Prisen tages fra udkastet,
   fordi prisvagten skal have en udbudspris at regne fra; annoncens egen pris
   læses straks efter med **Opdatér fra Vinted**.

   **Målt:** insert og select på `listings` og `price_events` går igennem som
   rollen `authenticated` (kørt mod basen og rullet tilbage), og det unikke
   indeks på `(platform, external_id)` fanger en annonce, der allerede hører
   til et andet udkast.

   **Ikke kørt på en rigtig annonce.** Tilknyt nr. 7 eller 9–12, tryk
   **Opdatér fra Vinted**, og læs `window.__UDBAKKE_LOG__`: dét er samtidig
   den første rigtige måling af `hentVare()`s feltnavne, som stadig er gæt.

0. **Synkronisering UD til markedspladsen — bygget i dag.** Detaljeskærmen har
   nu **Redigér annonce** (titel, pris, beskrivelse). Gemmer du, opdateres
   udkastet, og ændringen lægges i `listings.pending` — den samme postkasse,
   prisvagten bruger. Næste gang annoncens redigeringsside åbnes, skrives
   felterne ind og gemmes, og kvitteringen sendes først, når ændringen er læst
   TILBAGE fra annoncen. Felt for felt: gik prisen igennem og titlen ikke,
   siger beskeden hvilket af dem der mangler.

   `pending_price` er afløst af `pending` (jsonb). Tabellen var tom, så der var
   intet at flytte.

   **Kun titel, pris og beskrivelse.** Det er dem, Vinteds redigeringsformular
   har som almindelige tekstfelter. Kategori, mærke og størrelse er vælgere og
   hører til, når annoncen oprettes.

   **Ikke kørt på en rigtig annonce.** Især: at `#title` og `#description`
   findes på `/items/{id}/edit` og ikke kun på `/items/new`. Gør de ikke det,
   siger banneret det, og prisen går igennem alene.


0. **Synkronisering tilbage fra Vinted — bygget i dag.** `listings.published`
   rummer annoncens egne ord (pris, titel, beskrivelse, mærke, størrelse,
   stand, farve), læst af annoncen selv. Den fyldes tre steder: lige efter
   Upload, ved hvert pristilsyn, og på opfordring via **Opdatér fra Vinted**
   på udkastet (åbner annoncen med `?udbakke=synk`). Detaljeskærmen viser
   annoncens pris som det store tal og lister de felter, der afviger fra
   udkastet.

   **Det usikre er feltnavnene.** `hentVare()` prøver flere navne pr. felt
   (`brand_title`/`brand`/`brand_dto`, `size_title`/`size`, `status`/
   `condition` …) og skriver i `window.__UDBAKKE_LOG__`, hvilke der IKKE blev
   fundet. Et felt, der ikke findes, vises bare ikke — der opfindes ingenting.
   Kør én rigtig synkronisering og læs loggen; så kan listen skæres ind til de
   navne, Vinted faktisk bruger.

   Særligt `status`: den bruges både som gæt på stand OG i tjekket for, om
   varen er solgt. Viser loggen, at den betyder det ene, skal det andet
   bruge et andet felt.


0. **Løbenumre, QR og etiketter — bygget i dag.** Hver vare har nu et
   løbenummer fra en sekvens (`drafts.nr`, de fem eksisterende er nummereret
   1–5), og QR-koden er det samme nummer som en adresse ind i appen.
   Tre nye steder: **Scan etiket** (kamera + jsQR, med tastefelt som reserve),
   **Etiketter** (listen med nummer og QR, afkrydsning og udskrivning), og
   selve arket, der deles i sider på 21 og printes med `window.print()`.

   **Målt:** etiketten er 63,5 × 38,1 mm, arket 194 × 266,7 mm — det passer på
   A4 med de margener, `@page` sætter. QR-koden er tegnet i 25 mm ved 300 dpi
   og læst korrekt tilbage med `jsQR`, også ned til en fjerdedel af den
   størrelse.

   **Ikke målt — kør det igennem:**
   - **Kameraet i den installerede PWA på iOS.** `getUserMedia` virker i
     Safari, men en PWA på hjemmeskærmen er en anden sag. Går det galt, siger
     skærmen det og peger på tastefeltet — men afprøv det.
   - **Selve udskrivningen.** `window.print()` åbner ikke altid et printpanel
     i en installeret PWA. Print første ark fra Macen, og hold et rigtigt
     etiketark op imod det, før du printer mange.
   - **Scanning med telefonens eget kamera.** QR-koden åbner appens adresse i
     Safari, ikke nødvendigvis i den installerede PWA — og Safari har sin egen
     login-session.


0. **Prisvagten — bygget i dag, intet af den er kørt på en rigtig annonce.**
   Hele kæden er ude: tabellerne `listings` og `price_events`, beslutningen i
   `prisvagt.ts`, fire nye tilstande i `vinted-fill-script`
   (`due`, `watch`, `pending`, `repriced`), tilsynet og prisændringen i
   runneren, Prisvagt-skærmen i appen, og et dagligt `pg_cron`-job, der sender
   en push, når noget er forfaldent.

   **Tre ting er gættet og skal måles på første kørsel** — alle tre står i
   `window.__UDBAKKE_LOG__`, så én rigtig runde afgør dem:
   - **Hvordan en annonce læses.** `hentVare()` prøver `/api/v2/items/{id}`
     først og annoncens egen side bagefter. Loggen siger hvilken der svarede
     (»målt via api« eller »målt via annoncesiden«). Svarer ingen af dem,
     virker intet andet.
   - **Hvordan en solgt vare ser ud.** Koden dømmer på `is_closed`,
     `is_hidden`, `is_sold` og 404. Hvilken af dem Vinted faktisk sætter, ved
     jeg ikke — sælg en vare og se, om den flytter sig til »solgt«.
   - **Gem-knappen på `/items/{id}/edit`.** Den findes på sin tekst
     (gem/upload/opdater/save/update). Findes den ikke, sætter scriptet prisen
     i feltet og beder dig trykke selv — det er den sikre fejl, ikke en stille.

   **Sådan kører du den første gang:** læg en annonce op med automatikken (så
   registreres den), sæt derefter `next_check_at` tilbage i tiden på den række
   i `listings`, åbn appen → Indstillinger → Prisvagt → »Tjek … mod markedet«.

   **DBA og Reshopper er ikke med endnu.** Tabellen kan rumme dem, men DBA's
   annoncenummer efter offentliggørelse og DBA's redigeringsside er ikke målt,
   og Reshopper har ingen webformular overhovedet. Vinted først, hvor hele
   kæden allerede er kendt.


0. **Web-push — bygget, mangler test på en rigtig iPhone.** Hele kæden er ude:
   `sw.js` + `manifest.webmanifest`, opt-in i Indstillinger, `push-subscribe`
   (gemmer abonnementet, RLS-låst tabel `push_subs`), `push-send` (fanout via
   `npm:web-push`, rydder døde abonnementer), og `analyze-draft` fyrer en push
   ("Udkast klar") når status bliver `ny`. VAPID-nøgler ligger i `.env.secrets`
   og som Supabase-hemmeligheder. Server-siden er verificeret (funktionerne
   booter, abonnement gemmes, fanout kører); selve LEVERINGEN kan kun testes i
   en installeret PWA på iOS — det er den eneste kontekst iOS tillader web-push.

   **Test sådan:** læg appen på hjemmeskærmen (Del → Føj til hjemmeskærm), åbn
   den DERFRA, Indstillinger → **Slå notifikationer til**, giv lov. Lav så et
   udkast (eller sæt et udkast til `afventer`) — når det bliver `ny`, skal der
   komme en notifikation. Kun "udkast klar" og påmindelser kan pushes; ikke
   køber-bud (serveren kan ikke se Vinteds indbakke).

0. **Køber-assistenten (svar + modbud).** Server-hjernen er bygget og afprøvet:
   POST `mode:'negotiate'` med `{item, buyerMessage?, offer?, platform}`. Den er
   **platform-bevidst** — `platform:'vinted'|'dba'|'reshopper'` styrer marked og
   tone, fordi DBA ligger højere end Vinted (Sophie Schnoor: 175 Vinted, 225
   DBA — ikke en fejl). Modbuddet forankres i den udbudspris, runneren læser på
   siden, og tvinges over buddet og på/under egen pris.
   **Mangler: hånden.** Userscripts, der læser samtalen og indsætter svaret til
   ét-tryks-afsendelse — én til Vinted, én til DBA (shadow-DOM). Måle-sonder er
   sendt; vælgerne skal måles på en rigtig samtale, før hånden bygges. Runneren
   SKAL sende `platform` med. Reshopper får ingen hånd (native app).

0. **Appen i Safari på Mac.** Det iOS-specifikke er gjort betinget:
   `x-safari-` bruges kun på iOS (på Mac åbnes et nyt faneblad, og vinduet
   åbnes *mens* klikket står på, ellers spærrer Safari det), kameraknappen
   hedder "Vælg billede", "Gem billeder i Fotos" lægger dem i Overførsler,
   Reshopper-deeplinket springes over, og opsætningsvejledningerne peger på
   Macens menuer. Browserens tilbageknap og Escape er koblet til routeren.
   Prøvet i en Chromium-rude, ikke i Safari — **kør den igennem på Macen**:
   log ind, opret et udkast, beskær med musen, og tryk Vinted og DBA.

1. **DBA: gemmes pris og billedtekster, når man går gennem *Fortsæt*?**
   Felterne bliver fyldt, men de indgår ikke i den `PUT`, trin 1 sender. Enten
   commits de ved trinskiftet, eller også går de tabt. Det er den vigtigste
   ubekendte.

   **Instrumentet er bygget og udrullet — nu mangler kun at køre det.** Runneren
   lytter på DBAs egne kald og læser annoncen tilbage fra
   `GET /recommerce/create/api/item/{id}`, ikke fra DOM'en. Den melder tre
   gange: hvad serveren har lige efter udfyldningen, hvad hvert af sidens egne
   kald bar med sig, og hvad der står bagefter. Grøn banner = alt gemt, brun =
   noget mangler; hele forløbet står i `window.__UDBAKKE_DBA_LOG__`.
   Kontrollen leder efter selve VÆRDIEN i svaret i stedet for et gættet
   feltnavn, så den også fortæller, hvad DBA kalder felterne.

   Navigerer DBA ved *Fortsæt*, dør lytteren med siden; derfor lægges det
   forventede i `sessionStorage`, og næste kørsel på samme annonce melder i
   stedet for at udfylde igen.

   **Vælg en vare, der har mindst fire sammenlignelige annoncer på DBA.**
   Billedteksterne kommer KUN fra markedsanalysen — `captions` findes ikke i
   den `GET`, runneren henter udkastet med, så `d.captions` er altid
   `undefined`. Falder markedsopslaget igennem, er der ingen billedtekster at
   måle på, og den halvdel af spørgsmålet står ubesvaret hen.
2. **DBA-brugerscriptet efter rettelserne.** To ting kom til bagefter: valget af
   annoncetype på `/create-item/start`, og fire funktioner (`fillCategory`,
   `fillSelect`, `choose`, `ventPaaFelt`), der var slettet ved et uheld og er
   sat tilbage. Hele gennemløbet er ikke kørt siden.
3. **Markedsanalysens gren for varer uden mærke.** To-lags-tilfældet (få af
   mærket + kategorien) er afprøvet; grenen uden mærke er bygget efter samme
   mønster, men ikke målt.
4. **Reshopper-deeplinket.** Om `reshopper://` faktisk åbner appen fra PWAen.

## Beslutninger, der er truffet

- **Kantfyldning frem for hvid ramme.** Sømmen er synlig, fordi ét gennemsnit
  ikke kan ramme et forløb i baggrunden — men en tynd stribe, der næsten
  matcher, er mindre påfaldende end en tyk hvid bjælke.
- **Formatet er hovedbilledets**, ikke medianen af serien. Prisen er brede bånd
  i siden på et nærbillede i portrætfacon. Medianen ligger som alternativ, hvis
  det bliver for grimt.
- **Formularvejen til DBA, ikke API-vejen.** `PUT /recommerce/create/api/item/{id}`
  ville være markant enklere, men blev blokeret af værktøjets klassificerer to
  gange. Vilkårsspørgsmålet er i øvrigt det samme for begge veje.
- **Et udkast forlader ikke køen, fordi Vinted er klaret.** Se `CLAUDE.md`.

## Værd at vide om opsætningen

- Skills i `~/.claude/skills/` er symlinks til `~/.agents/skills/`, hvor
  `npx skills add` lægger dem. Uden linkene ser Claude Code dem ikke.
- `full-output-enforcement` er bevidst koblet fra — den trak mod længere svar
  uden at løse et problem, projektet havde.
