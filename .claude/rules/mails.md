---
paths:
  - "supabase/functions/vinted-mail/**"
  - "supabase/functions/_shared/forsendelse.ts"
  - "sql/008-vinted-mails.sql"
  - "sql/014-mails-analyseres.sql"
  - "sql/024-forsendelse.sql"
  - "sql/025-maerkat-fra-appen.sql"
  - "tools/test-forsendelse.mjs"
---
# Vinteds mails, synkronisering og forsendelse

Flyttet ordret fra CLAUDE.md 2026-10-22. »Dine beslutninger → X« og »Målt, ikke gættet → X« peger på afsnittet X
i en af regelfilerne (se tabellen i CLAUDE.md). Hvert målt fund kostede en fejlsøgning; lav det ikke om uden at måle igen.

## Forsendelsen

Bestemt af dig 19. oktober: **ved salg hentes fragtmærkatet og det andet,
forsendelsen kræver, ind på varen i appen.** Kun Vinted — DBA og Reshopper
sender ingen mails.

- **Kilden er Vinteds mails** (`vinted-mail`, målt på mail 7-49): salget
  (»Send denne ordre inden for 5 dage«, link til samtalen) starter
  forsendelsen som »mærkatet mangler« med fristen ca. 5 dage efter;
  »… fragtmærkat – skal anvendes inden …« (GLS) og »… Fragtkode: …« (DAO)
  giver transportør, sporingskode, DAO's fragtkode, pakkestørrelse,
  transaktions-id og den rigtige frist; »Ordreopdatering til …« giver på
  vej (med anslået levering), afhentes, modtaget; »Denne ordre er fuldført«
  afslutter. Status går kun frem (`RANG`). Mønstrene står i
  `_shared/forsendelse.ts` og vinder over modellen (emnet afgør — salgsmailen
  nævner også fragtmærkatet).
- **Mærkat-mailens emne kan komme på engelsk** (målt 29. december, mail 220: »<titel> shipping label – use by d. …«,
  teksten stadig dansk). Mailen blev ikke læst, og PDF'en gik tabt, for filer gemmes kun fra en læst mærkat-mail. Den
  kendes derfor også på sin faste sætning (»Din fragtmærkat er vedhæftet« / »Din fragtkode er angivet«,
  `MAERKAT_TEKST`), som salgsmailen ikke har. Nævner mailen ikke transportøren, står feltet tomt.
- **Mærkatet** (vedhæftet mailen) gemmes i den **private** mappe
  `maerkater` (`<listing>/<mail>.pdf`) — det kan bære købers navn og
  adresse, så aldrig i `photos`. Appen henter tidsbegrænsede links
  (6 t, `createSignedUrls`). En PDF vælges før et billede; billeder under
  10 kB er Vinteds logoer. **CloudMailin sender vedhæftningen med**
  (målt 19. oktober, mail 50: »mærkat gemt (pdf)«, 104 kB) — `handling`
  siger ellers »ingen fil vedhæftet (N filer: …)«. `?genlaes` har ingen
  filer. Vinteds GLS-mærkat er én A4-side med et kort øverst: »Scan koden
  for at sende pakken«, GLS, modtagerens navn, QR-koden, et nummer og
  sporingskoden.
- **Adressen, mails sendes videre til**, står i `.env.secrets`
  (`CLOUDMAILIN_ADRESSE`) — ikke i repoet, som er offentligt.
- **Varens side**: blokken »Forsendelse« under Vinted, når varen er solgt:
  status, frist (rav, rød det sidste døgn), hvordan (»GLS · Under 1000 g —
  vis mærkatet i pakkeshoppen« / »sig fragtkoden …«), fragtkode og
  sporingskode med Kopiér, **Vis mærkat**, **Lav mærkatet i samtalen** /
  **Åbn samtalen** og forløbet.
- **Opgaver → Haster**: »Lav fragtmærkatet« og »Send pakken inden …«
  (rød under et døgn til fristen, ellers rav), til en mail siger, at
  pakken er på vej. Ingen push — Vinted har selv sendt mailen.
- **Al administration af forsendelsen kan ske i appen** (bestemt af dig
  19. oktober: »QR-koder og andet relevant … så alt administration kan
  laves i appen«). Mærkat-mailen har INGEN QR-kode i teksten eller
  linkene (målt på mail 10, 41, 48 — kun hjælp/vilkår/privatliv); koden
  står i det vedhæftede mærkat. Derfor:
  - **Vis mærkat** åbner mærkatet i fuld skærm inde i appen (`visMaerkat`,
    `#fs-stor`) på hvid bund, også i mørkt tema, så personalet scanner
    QR-koden af telefonen. En PDF tegnes af pdf.js 3.11.174 fra cdnjs
    (hentet først ved tryk, op til tre sider), et billede vises som det er.
    **Er koden fundet, foldes hele mærkatet sammen bag »Vis hele mærkatet«/»Skjul mærkatet«** (`efterKode`; bestemt af dig 2. november: bunden var rod, og tryk-zoomet på 2,5 × kunne man ikke komme ud af — det er fjernet). Uden kode står mærkatet fremme; zoom giver »Åbn filen« (telefonens egen visning).
    **QR-koden står stort øverst i fuld opløsning** (bestemt af dig
    19. oktober; `fremhaevKode`, `moduler`, jsQR 1.4.0 fra jsdelivr): på
    det rigtige mærkat var den ellers ~70 px bred på telefonen. Siden
    tegnes mindst 2400 px bred (~8 px pr. modul), koden aflæses **modul
    for modul** og tegnes som vektor-SVG (`crispEdges`, 4 modulers kant) —
    præcis samme kode, skarp i enhver størrelse. Den tegnede kode læses
    igen (`svgLaest`) og skal give **de samme bytes**; ellers vises
    udsnittet af mærkatet. **Kod den ikke forfra**: GLS-koden er version
    11 med UTF-8 og ECI (modtagerens adresse med æøå, målt på mail 50), og
    qrcode-generator kan ikke skrive ECI. Over koden står løbenummeret
    stort (som på etiketten på pakken), varens titel og pakkestørrelsen, **fragtfirmaet stort og modtagerens navn** (bestemt af dig 2. november; `maerkatTekst`: modtageren findes kun i PDF'ens tekst, som pdf.js ikke giver i læserækkefølge — navnet er teksten nærmest under »Modtager«; firmaet fra `transportoer`, ellers af mærkatets tekst), under den **Forsendelsesnummer**
    (sporingskoden) stort. Pakkenummeret under GLS' kode er en del af
    billedet i PDF'en, ikke tekst, og kan ikke læses. Den hvide rest af
    A4-siden skæres fra (`udenHvidt`). Findes koden ikke, vises mærkatet
    bare. Prøvet med mail 50's mærkat: vektorkoden læst i 1200 px gav samme
    bytes som PDF'en. **jsQR finder koden i nogle størrelser og ikke i andre** (2. november, flyverdragtens mærkat: ikke fundet i 900 og 1600 px, men i 1200 og 2400 — så stod mærkatet uden zoom på koden). Derfor prøves 900, 1200, 1800 og 2400 px, til koden findes. pdf.js tegner ikke, mens browserruden er skjult — tag et
    skærmbillede, før der ledes efter en fejl.
    Lukkes kun med Luk og ved navigation. **Vis mærkat står også, efter
    pakken er afleveret** (bestemt af dig 19. oktober), som en almindelig
    knap. Uden fil, men med DAO's
    fragtkode: **Vis fragtkoden** stort. Prøvet med et PDF-mærkat med
    QR-kode i prøve-appen: koden læst af `jsQR` fra det tegnede.
  - **Læg mærkatet ind** (`laegMaerkatInd`, `#fs-fil`): PDF'en fra mailen
    eller et skærmbillede af QR-koden, når mærkatet ikke kom med mailen.
    Lægges i `maerkater/<listing>/dig-<tid>.<ext>` (sql/025), og appen
    skriver selv `listings.forsendelse` (`gemForsendelse`, med en hændelse);
    »mangler« bliver »klar«. **Skift mærkatet** lægger et nyt ind.
  - **Send mailen videre**: en mail, du selv videresender (»Fwd:«/»VS:«,
    også med »>«-citat), læses som Vinteds egen (`VIDERE` i
    `_shared/forsendelse.ts`, testet) — så får et gammelt mærkat sin fil,
    hvis tjenesten tager vedhæftningen med.
  - **Afleveret** (`fsAfleveret`) sætter status »på vej« med hændelsen
    »Afleveret i pakkeshoppen (markeret af dig)«, og opgaven forsvinder.
    Vinteds mail bagefter ændrer intet (samme rang).
  - **Følg pakken** (`fsSporLink`): GLS
    `https://gls-group.com/DK/da/find-pakke?match=<kode>`, DAO
    `https://dao.as/find-din-pakke/#q=<kode>` (målt 19. oktober: begge
    svarer 200; DAO's `?stregkode=` sender selv videre til `#q=`). Andre
    transportører: kun i samtalen.

## Bundle — flere varer i én pakke

Bestemt af dig 18. november: **et bundle håndteres som flere salg i én pakke.**
Målt på vinted_mails 165, 166 og 170 (17.-18. november, to Pokémon-trøjer for 50 kr).

- **Salgsmailen nævner ingen titler**, kun »Saml 2 artikler i et bundle« og beløbet (`bundleAntal`). Titlen må ikke
  pege på en vare (heller ikke rette `published.title`). Varerne findes på **samtalen**: annoncer, hvis
  `forsendelse.samtale` er den samme, eller som en tidligere mail med samme `inbox/<id>` pegede på (`paaSamtalen`) —
  her et bud på den ene af varerne. Det er sjældent alle.
- **Fragtmailen nævner alle titlerne** under »Artikel:«, én pr. linje (`pakkensArtikler`). Hver titel findes for sig
  med `findAnnonce`, og fragtkoden, fristen osv. lægges på dem alle.
- `forsendelse.pakke_med` (alle varernes `listings.id`) og `forsendelse.bundle` (`antal`, `beloeb`, `mail`, `at`)
  binder dem sammen. En senere mail, der kun nævner én vare (»Ordreopdatering til …«), går til hele pakken.
- **Beløbet deles, først når alle varerne er fundet** (`saelgBundle`): efter deres udbudte pris, i hele kroner, så
  summen passer (`delBundle`). Salgstiden er salgsmailens. En vare, garderobe-synken allerede har meldt solgt uden
  pris, får også sin del (price_event `rettet`).
- I appen er pakken **én opgave** (»Samme pakke: …«), og »Afleveret« gælder hele pakken (`fsPakken`).
- Testet med `node --test tools/test-forsendelse.mjs`.

## Synkronisering af annoncerne

Bestemt af dig 1. oktober: annoncerne synkroniseres automatisk begge veje,
når der rettes i appen eller på markedspladsen. Kun Vinted — DBA og Reshopper
har ingen række i `listings` endnu.

- **Ingen runde på et ur.** Bestemt af dig 1. oktober: der må ikke tjekkes
  med et fast interval. En baggrundsrunde over alle annoncer blev bygget og
  fjernet igen samme dag. Synkroniseringen sker på hændelser. (Det
  daglige tjek via Genveje, en undtagelse fra 18. oktober, er fjernet
  igen 21. oktober — se »Prisvagten → Ingen tjek-knap«.)
- **Salg, bud og beskeder når serveren som mail fra Vinted** (`vinted-mail`).
  Det er den eneste vej, der virker uden telefonen: Vinted blokerer
  datacenter-IP'er og har ingen webhooks. Se »Vinteds mails« nedenfor.
- **Alle annoncer læses af garderoben** (bestemt af dig 2. november:
  rettes en annonce i Vinteds egen app, skal appen vide det, uden at du
  åbner den). Hver gang en Vinted-side er åben i Safari — en hvilken som
  helst, ikke kun `/items/` — henter runneren garderoben (`garderobeSynk`,
  højst én gang i timen pr. telefon, `localStorage` `udbakke_garderobe_sidst`)
  og sender den i portioner på 25 (`mode:'garderobe'` → `synkAnnonce` med
  `flet`). Garderoben har titel, pris, mærke, størrelse, stand, hjerter og
  `is_closed`/`item_closing_action` (målt 2. november: 65 varer, 840 kB, ét
  kald); **ikke** beskrivelse og farve — de beholdes i `published` og kommer
  stadig fra annoncen selv. Kun aktive annoncer opdateres; kun `sold` er
  solgt (en annonce, der mangler i garderoben, røres ikke); en annonce læst
  af sig selv inden for 15 min (`synced_at`, også sat af `anvendt`) springes
  over, så en garderobe et øjeblik bagud ikke melder en lige sendt rettelse
  tilbage. Billedrækkefølgen tages ikke fra garderoben (fotoSynk kan
  genkende billeder og er for tung til 55 annoncer). Det er ikke et ur: uden
  en åben Vinted-side sker intet (Vinted blokerer servere).
- **Størrelsen sammenlignes lempeligt i appen** (`sammeStoerrelse`): Vinted
  skriver »5 år / 110 cm« og »M / 38 / 10«, udkastet »110« og »M«. Ens, når
  et af udkastets led står som et helt led i Vinteds (målt på garderobens 55
  aktive: »S« ≠ »XXXS / 30 / 2«, »W30 L34« ≠ »M / 38 / 10«).
- **Pris, titel og beskrivelse rettet på Vinted læses af den annonce, du står
  på.** Retter du i Vinteds formular i Safari og trykker Gem, lander du på
  annoncen, og runneren læser den stille. Den stille aflæsning må aldrig
  HENTE annoncesiden (2 MB); den prøver `/api/v2/items/{id}` (som p.t. svarer
  404) og læser ellers kun den side, der allerede er åben (`hentVare(id,
  kunApi)`). Rettes der i Vinteds egen app, sender Vinted ingen mail; så
  kommer det hjem, når du åbner annoncen i Safari, trykker **Opdatér fra
  Vinted**, prisvagten måler den, eller garderoben læses (ikke beskrivelsen).
- **Appen → Vinted sker ved Gem** — også Vinteds vælgere (se vinted.md
  »Felterne til markedspladserne«). Redigeringen starter fra annoncens egne ord
  (`published`), ikke udkastets, og kun det, der afviger fra ANNONCEN, sendes
  ud — en titel rettet på Vinted skrives ikke tilbage, fordi du bagefter rettede
  prisen i appen. Gem lægger ændringen i `pending` og åbner straks
  redigeringssiden, hvor runneren skriver den ind og gemmer. Trykket på Gem ER
  trykket. Prisvagtens nedsættelser er forslag, til du godkender dem; det
  godkendte sættes selv, næste gang telefonen har en Vinted-side åben (se
  »Prisvagten → Kun forslag«); ligger der en i forvejen, siger
  redigeringsskærmen, at den går med ud.
- **Udkastet overskrives stadig aldrig af en synkronisering** — kun af dit eget
  Gem. Forskellen mellem udkast og annonce er det, appen viser. Eneste
  undtagelse: billedernes rækkefølge (se »Billedernes rækkefølge«).
- **En pris rettet på Vinted noteres som `aendret` (»rettet på Vinted«) og
  sætter `last_change_at`.** Ellers ville prisvagten ikke holde sin ro efter en
  håndrettet pris, og gennemgangen af salgene ville ikke se nedsættelsen.
  Rettet titel/beskrivelse noteres som `rettet`.
- **Står et ventende felt allerede i annoncen, fjernes det fra `pending`.** Har
  du skrevet det ind på Vinted selv, er der intet at sende.
- **En rettelse er først sendt, når Vinted har kvitteret** (bestemt af dig
  5. oktober). Efter Gem læser runneren annoncen frisk (`/items/{id}`,
  JSON-LD — titel, HELE beskrivelsen og pris), og `mode:'anvendt'` rydder kun
  de felter af `pending`, der faktisk står i annoncen; resten står stadig som
  klar. Runneren bliver på siden efter Gem (`efterGem`), for Vinted skifter
  adresse uden at genindlæse — før ventede kvitteringen på en sideindlæsning,
  der aldrig kom, og 12 gemte rettelser stod som »klar« i appen. Viser
  redigeringsformularen allerede ændringen, kvitteres der uden at gemme igen.
  »Send N rettelser« åbner med `?udbakke=ret`, og runneren går selv videre til
  den næste (`naeste` i svaret; besøgte annoncer springes over). Gem-knappen
  er den SIDSTE »Gem« uden for vælgerpanelerne — i et bredt vindue har hvert
  panel sin egen.
- **Historiklisten viser annoncens pris og »solgt«**, ikke udkastets pris.

## Vinteds mails

En mailregel sender Vinteds mails videre til en modtagertjeneste
(CloudMailin, Postmark eller en Cloudflare Email Worker), som POSTer dem til
`vinted-mail?key=<MAIL_KEY>`. Funktionen forstår alle tre formater.

- **Hver mail gemmes i `vinted_mails`**, også dem, der ikke blev forstået —
  undtagen besked/bud om en vare, der ikke er vores (se »Mails bruges til alt«).
  Ret aldrig et mønster uden at have set en rigtig mail. Mønstrene for solgt,
  bud og favorit er målt (herunder) og vinder over modellens læsning.
- **Bud-mailen er målt** (9. oktober, første mail): afsender
  `no-reply@vinted.dk`, emnet er på **tysk** (»Neues Angebot für <titel>«),
  teksten dansk (»… vil gerne købe … til en lavere pris«, »Ny pris:
  kr.80.00 i stedet for kr.100.00«). Beløbet står som `kr.80.00` med punktum
  som decimaltegn og læses med `helKroner`, efter at links og
  videresendelsens `>` er fjernet. Linkene er base64-sporingsadresser
  (`links.vinted.com/t/…`), så annoncenummeret står ikke som `items/…` —
  mailen blev knyttet på titlen.
- **Salgsmailen er målt** (9. oktober): emnet »Du har solgt en artikel på
  Vinted«, teksten »<køber> har købt / <titel> / 80.00 kr.«. Beløbet er det,
  varen blev solgt FOR (et accepteret bud), og gemmes som
  `listings.sold_price` — så skal salgsprisen ikke tastes. Mangler beløbet,
  beder push'en stadig om det. Besked-mailen er ikke målt.
- **Favorit-mailen er målt** (9. oktober): »Din <titel> er lige blevet
  markeret som favorit«, teksten »<køber> har markeret din "<titel>" som
  favorit!« med varens AKTUELLE pris (»150.00 kr.«). Prisen i den kan
  afvige fra appens: Acne-trøjen stod til 450 i appen og 150 i mailen —
  rettet i Vinteds egen app, som ikke sender nogen mail om det.
- **Annoncenummeret står kun i HTML'en**, når mailen kommer direkte (ikke
  videresendt): så er der ingen tekstdel, og `udenTags` fjerner linkene.
  Vinteds links er `links.vinted.com/t/<base64>`, hvor base64 er
  `https://www.vinted.dk/e/item?id=<nr>|…`; `annonceNumre` pakker dem ud.
  HTML'en gemmes ikke i `vinted_mails`, kun teksten — de udpakkede links
  gemmes i `laesning.links`.
- **Mailen knyttes til annoncen på nummeret i et link**, ellers på den
  længste titel (mindst seks tegn), der står i mailen, og til sidst på
  titlens ord (`bedsteTitel`: mailens titel og emnet mod appens og Vinteds
  titel, Dice mindst 0,6 og den næstbedste vare mindst 0,15 under). Salgs-
  og forsendelsesmails har intet annoncenummer i linkene, og en titel rettet
  i Vinteds egen app kommer ikke til appen: 19. oktober blev nr. 7 solgt som
  »Teeshoppen Edmund lang parka …«, mens appen kendte »Teeshoppen parka
  vinterjakke …«, og fire mails stod uden annonce. Fundet på ordene skrives
  mailens titel i `published.title` (`price_events` »titlen rettet på Vinted
  (set i mail)«). Prøvet på alle 57 mails: ingen fik en anden annonce end før.
- **Solgt** → annoncen sættes til `solgt` med salgsprisen, hændelse,
  gennemgangen af salgene, og en push. Dit eget køb (»du har købt«, »dit
  køb«) er ikke et salg.
- **Bud** → prisen synkroniseres (»i stedet for kr.100.00«), og buddet
  bliver en opgave »Bud« i appen (`koeber_beskeder`, `intent:'bud'`,
  `kilde:'mail'`) med en push — medmindre indbakken har set det først (se
  »Bud fra Vinteds indbakke«). **Bud-mailen kommer sent eller slet ikke**
  (3. november: to bud kl. 08.08–08.10, mailene kl. 08.23–08.25; buddet på
  skaljakken 2. november kl. 22.54 fik ingen mail).
- **Favorit** → stille: prisen synkroniseres, og hjerterne tælles én op
  (`favourites`). Ingen push (bestemt af dig 9. oktober).
- **Et hjertetal, der ikke blev fundet, er null, aldrig 0** (21. oktober).
  Tilsynet læste `favourite_count` med ét fast feltmønster og skrev 0, når
  det ikke passede — på telefonen (logget ind som sælger) skete det ved hver
  måling siden 18. oktober, og mailenes hjerter blev nulstillet (tæppet 9 → 0,
  Vinted viste 10). `hjerterPaaSiden` finder tallet i enhver rækkefølge, og
  null får serveren til at beholde sit tal. Logger `hjerterne stod ikke på
  siden`, hvis sælgerens side mangler tallet helt — og det gør den altid
  (23. oktober), så hjerterne kommer fra garderoben (`medHjerter`, se
  `vinted.md`). Vinted sender ikke en mail for hvert hjerte: skaljakken fik
  tre mails og havde ti.
- **Besked** → står købers ord i mailen, skriver køber-assistenten et udkast
  (`mode:'negotiate'` med `kilde:'mail'`), og forsiden viser opgaven »Køber
  skriver om …« med **Kopiér svaret**, **Åbn samtalen** og **Klaret**
  (`koeber_beskeder.besvaret_at`). Står ordene ikke i mailen, kommer opgaven
  uden udkast. Besked-mailen er ikke målt endnu.
- **Prisen fra en mail noteres som enhver pris rettet på Vinted** (`synkPris`):
  `aendret` med »rettet på Vinted (set i bud-/favorit-mail)«,
  `last_change_at`, `published.price`, og et ventende prisfelt, der allerede
  står i annoncen, ryddes.
- **Alt andet** → modellens slags (forsendelse, udbetaling, bedømmelse,
  eget_koeb, konto, reklame, andet) og resumé gemmes; første gang en slags
  dukker op, kommer en push »Ny slags mail fra Vinted«. »andet« meldes hver
  gang. Så beslutter vi, hvad slagsen skal bruges til.
- **`?genlaes=<id>`** læser en gemt mail igen og bruger den — uden push og
  uden at tælle hjerter op igen. Til når reglerne er rettet.
- **Samme mail to gange er én mail** (`message_id` er unik). Tjenesterne
  sender igen, hvis de ikke fik svar i tide.
- **En push med en vare åbner varen** (`#v<nr>`), også når appen allerede er
  åben — `sw.js` navigerer den åbne rude. Det samme gælder en fane
  (`#fane-opgaver`, prisforslagenes push).

## Bud fra Vinteds indbakke

Bestemt af dig 3. november: **buddene skal med i appen** — både fra mail og fra
indbakken, for mailen kan komme sent eller slet ikke. Målt samme dag,
logget ind i browserruden:

- `/api/v2/inbox?page=1&per_page=20` giver samtalerne (`id`, `description`,
  `unread`, `updated_at`) men ikke varen. `/api/v2/conversations/{id}` giver
  `transaction` (`item_id`, `item_title`, `buyer_id`, `current_user_side`)
  og `messages`; et bud er `entity_type: 'offer_request_message'` med
  `offer_request_id`, `user_id`, `price`/`original_price` (`{amount,
  currency_code}`), `status` (10 = »Afventer«; set også 20 og 30 på
  besvarede) og `current`. **Opslaget markerer ikke samtalen læst.**
- Runneren (`budSynk`) læser indbakken, når en Vinted-side er åben, højst
  hvert 5. minut, og kun samtaler ændret siden sidst og inden for 7 dage.
  Kun bud fra køberen på en samtale, hvor du er sælger, og kun i DKK.
- Serveren (`mode:'bud'`) gemmer hvert bud én gang i `koeber_beskeder`
  (`kilde:'vinted'`, `vinted_bud`, `offer`, `bud_udbudt`, `samtale`), kun
  på vores egne annoncer, og sender en push for et nyt ventende bud. Ikke
  længere ventende (status ≠ 10 eller ikke `current`) → `besvaret_at`.
- **Mail og indbakke er samme bud, når annonce og beløb er ens inden for et
  døgn** (`budTvilling` i `vinted-mail`; samme opslag i `mode:'bud'`). Den,
  der kommer sidst, skriver sit id på rækken (`vinted_mail_id` /
  `vinted_bud`) og sender ingen push. Ellers talte gennemgangen hvert bud to
  gange (3. november: række 11/13 og 12/14).
- Appen viser et ventende bud som opgave på forsiden (»Bud«, beløbet, hvad
  den står til og procenten, **Svar på Vinted** og **Klaret**). Det
  forsvinder selv, når Vinted siger, det er besvaret.
- **Indbakken kræver en åben Vinted-side i Safari** — Vinted blokerer
  serveren. Uden den kommer buddet med mailen, når den kommer.

## Modbud fra appen

Bestemt af dig 3. november: **et bud kan besvares med et modbud i appen, og
det sættes på Vinted.**

- Kortet »Bud« har **Modbud**, når buddet har Vinteds id (`vinted_bud`) og
  en samtale i indbakken. Feltet foreslår midt mellem buddet og prisen,
  rundet op til 5 kr.; modbuddet skal være over buddet og højst prisen.
  Den åbne formular og det tastede overlever en omtegning (`MODBUD`).
- Appen åbner **Vinteds forside** med
  `#udbakke=modbud&samtale=<id>&bud=<offer_request_id>&kr=<beløb>`, ikke
  samtalen: `/inbox/{id}` omdirigeres til `/inbox/{uuid}?referrer=…`, og
  `#`-delen forsvinder (målt 3. november i browserruden).
- Runneren (`modbudFraApp`) gør som Vinteds egen knap: læser samtalen,
  tjekker at buddet stadig venter (status 10, `current`), at beløbet er over
  buddet og inden for `…/offers/seller_options`, **afviser buddet**
  (`PUT /api/v2/transactions/{t}/offer_requests/{bud}/reject`) og **giver
  modbuddet** (`POST /api/v2/transactions/{t}/offers` med
  `{offer:{price:"150", currency:"DKK"}}`). Vinted viser først »Giv dit
  tilbud«, når buddet er afvist — læst i Vinteds kode og set i en samtale,
  hvor du selv gjorde det (Afvist 250,68, så tilbud 350).
- **Vinteds skrivekald kræver `X-CSRF-Token` og `X-Anon-Id`** (målt 3.
  november: uden 403 »access_denied«, med 200). Nøglen står som
  `CSRF_TOKEN` i sidens HTML, `anon_id` er en cookie (`vintedSkriv`).
- Lykkes det, melder runneren `mode:'modbud'` (`ok`), og serveren skriver
  `modbud`, `modbud_at` og `besvaret_at`; fanen lukkes. Var buddet allerede
  besvaret, eller blev buddet afvist uden at modbuddet kom med, er opgaven
  klaret (`besvaret`), og båndet på Vinted siger, hvad der skete. Samme bud
  sendes ikke to gange fra samme fane (`sessionStorage`).
- **Med `#udbakke=modbud` gør runneren intet andet** (`await`, så `return`,
  før `meldPostet`, prisvagten og synkerne): prisvagtens `selvTil` kunne
  ellers skifte side mellem afvisning og modbud (fundet af review 3.
  november), og så var buddet afvist uden modbud.
- **Ikke afprøvet på telefonen** — afvisning og modbud er kun kørt med
  attrapper i browserruden (et rigtigt kald ville svare køberen). Se `spor`
  »modbud: …«.

## Mails bruges til alt, de kan

Bestemt af dig 9. oktober: **hver indgående mail fra Vinted analyseres
automatisk og bruges til det, den kan — vi lærer af alle hændelser. Stil
spørgsmål ved tvivl.**

- Hver mail læses af en model (`laesMail` i `vinted-mail`, Haiku 5.5, kun
  tekst, ~$0,0005 pr. mail), og læsningen gemmes i `vinted_mails.laesning`.
  De målte mønstre går forud for modellen.
- Det, en mail kan bruges til, bruges: salgspris, aktuel pris, hjerter,
  bud og købers ord (se »Vinteds mails«).
- En ny slags mail meldes med en push første gang, og så spørger Claude dig,
  hvad den skal bruges til. **For Claude:** ved en ny slags i `vinted_mails`,
  læs mailen, foreslå en brug, og spørg — gæt ikke.
- Afsendelse til en køber sker stadig kun ved dit tryk.
- **Kun beskeder og bud på VORES annoncer** (bestemt af dig 16. oktober).
  Vinted sender samme slags mail, når en SÆLGER skriver eller giver et
  tilbud på en vare, du selv har spurgt til (16. oktober: to parykker,
  »Ny besked vedr. …«, »… har lige tilbudt at sælge dig …«). En besked- eller
  bud-mail, der ikke kan knyttes til en annonce i `listings` (nummer i
  linket, ellers titlen), gemmes IKKE, læses ikke af modellen, giver ingen
  push og ingen `koeber_beskeder` (`KOEBERS`/`ikkeVores` i `vinted-mail`).
  `?genlaes` på sådan en sletter den og dens købersamtale. Mail 30-31 og
  deres spor (`koeber_beskeder` 6-7, `forbrug` 164-165) er slettet.
