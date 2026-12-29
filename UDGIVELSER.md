# Udgivelser

Hver blok herunder er et punkt, der kan vendes tilbage til. Nyeste staar
oeverst. Versionsnumrene er dem, Supabase svarede med lige efter udrulningen,
og indholds-fingeraftrykket er git's eget traehash for funktionens mappe — to
udgivelser med samme fingeraftryk indeholder det samme.

```
./tools/tilbage.sh                      # se listen
./tools/tilbage.sh udgivelse-0003       # hele udgivelsen tilbage
./tools/tilbage.sh udgivelse-0003 dba-fill-script   # kun den ene funktion
./tools/tilbage.sh udgivelse-0003 app   # kun PWAen
```

Filen skrives af `tools/udgiv.sh`. Ret den ikke i haanden.

## udgivelse-0172 — 2026-12-29 10:10

Mærkat-mailen læses også, når Vinteds emne er på engelsk (mail 220).

Commit `f53eb7f` — Læs mærkat-mailen, også når Vinteds emne er på engelsk (mail 220) (#7)  
App: `app.js?v=16cba818` · `style.css?v=57092ac2`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v111 | `997abfe2` |
| dba-fill-script | v58 | `48788f46` |
| push-send | v11 | `cce82c40` |
| push-subscribe | v15 | `d858f120` |
| reshopper-draft | v49 | `2087d804` |
| vinted-fill-script | v155 | `a9808afd` |
| vinted-mail ← | v44 | `4c74aa96` |

## udgivelse-0171 — 2026-12-02 09:00

Commit `be4d648` — Salgspris og plads for salg på DBA og Reshopper  
App: `app.js?v=16cba818` · `style.css?v=57092ac2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v111 | `997abfe2` |
| dba-fill-script | v58 | `48788f46` |
| push-send | v11 | `cce82c40` |
| push-subscribe | v15 | `d858f120` |
| reshopper-draft | v49 | `2087d804` |
| vinted-fill-script | v155 | `a9808afd` |
| vinted-mail | v43 | `f921f2c6` |

## udgivelse-0170 — 2026-11-18 21:08

Commit `e6f16d5` — Bundle: flere varer solgt i én pakke  
App: `app.js?v=1372b941` · `style.css?v=57092ac2`  
Udrullet: analyze-draft, dba-fill-script, push-subscribe, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v110 | `997abfe2` |
| dba-fill-script ← | v57 | `48788f46` |
| push-send | v10 | `cce82c40` |
| push-subscribe ← | v14 | `d858f120` |
| reshopper-draft ← | v48 | `2087d804` |
| vinted-fill-script ← | v154 | `a9808afd` |
| vinted-mail ← | v42 | `f921f2c6` |

## udgivelse-0169 — 2026-11-07 11:48

Commit `f29bbdc` — Prompt-cache på de fem trin med gentagne systemprompter  
App: `app.js?v=ae93c5b4` · `style.css?v=57092ac2`  
Udrullet: analyze-draft, dba-fill-script, push-subscribe, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v109 | `997abfe2` |
| dba-fill-script ← | v56 | `48788f46` |
| push-send | v10 | `cce82c40` |
| push-subscribe ← | v13 | `d858f120` |
| reshopper-draft ← | v47 | `2087d804` |
| vinted-fill-script ← | v153 | `a9808afd` |
| vinted-mail ← | v41 | `09ce417f` |

## udgivelse-0168 — 2026-11-05 21:49

Commit `239ff56` — Prisvagten holder nye varer op mod nyprisen, ikke mod brugte  
App: `app.js?v=ae93c5b4` · `style.css?v=57092ac2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v108 | `997abfe2` |
| dba-fill-script | v55 | `48788f46` |
| push-send | v10 | `cce82c40` |
| push-subscribe | v12 | `d858f120` |
| reshopper-draft | v46 | `2087d804` |
| vinted-fill-script ← | v152 | `a9808afd` |
| vinted-mail | v40 | `09ce417f` |

## udgivelse-0167 — 2026-11-05 20:53

Commit `da7634c` — Kvitteringen venter på Vinteds fejlside, og den lukkede nøgle siger til  
App: `app.js?v=ae93c5b4` · `style.css?v=57092ac2`  
Udrullet: analyze-draft, dba-fill-script, push-subscribe, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v108 | `997abfe2` |
| dba-fill-script ← | v55 | `48788f46` |
| push-send | v10 | `cce82c40` |
| push-subscribe ← | v12 | `d858f120` |
| reshopper-draft ← | v46 | `2087d804` |
| vinted-fill-script ← | v151 | `7dd07f40` |
| vinted-mail ← | v40 | `09ce417f` |

## udgivelse-0166 — 2026-11-05 17:11

Commit `ee73cad` — Appen: CSP og SRI, temaet ud af index.html  
App: `app.js?v=ae93c5b4` · `style.css?v=57092ac2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v106 | `997abfe2` |
| dba-fill-script | v53 | `48788f46` |
| push-send | v9 | `cce82c40` |
| push-subscribe | v10 | `d858f120` |
| reshopper-draft | v44 | `2087d804` |
| vinted-fill-script | v149 | `7c4b82bc` |
| vinted-mail | v38 | `09ce417f` |

## udgivelse-0165 — 2026-11-05 17:04

Commit `8a73b86` — analyze-draft: det døde søgekald fjernet  
App: `app.js?v=ae93c5b4` · `style.css?v=57092ac2`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v106 | `997abfe2` |
| dba-fill-script | v53 | `48788f46` |
| push-send | v9 | `cce82c40` |
| push-subscribe | v10 | `d858f120` |
| reshopper-draft | v44 | `2087d804` |
| vinted-fill-script | v149 | `7c4b82bc` |
| vinted-mail | v38 | `09ce417f` |

## udgivelse-0164 — 2026-11-03 18:17

Commit `0a92a08` — Klientnøglen ud af koden: hentes efter login, gammel nøgle i en overgang  
App: `app.js?v=ae93c5b4` · `style.css?v=57092ac2`  
Udrullet: analyze-draft, dba-fill-script, push-subscribe, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v101 | `c789b74b` |
| dba-fill-script ← | v49 | `48788f46` |
| push-send | v5 | `cce82c40` |
| push-subscribe ← | v6 | `d858f120` |
| reshopper-draft ← | v40 | `2087d804` |
| vinted-fill-script ← | v145 | `7c4b82bc` |
| vinted-mail ← | v34 | `09ce417f` |

## udgivelse-0163 — 2026-11-03 08:47

Commit `a1e06d1` — Modbud på bud fra appen, sat på Vinted af runneren  
App: `app.js?v=8b91ccb0` · `style.css?v=57092ac2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v100 | `c789b74b` |
| dba-fill-script | v48 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v39 | `8b0e0533` |
| vinted-fill-script ← | v144 | `980cc954` |
| vinted-mail | v33 | `09ce417f` |

## udgivelse-0162 — 2026-11-03 08:33

Commit `07d0289` — Bud: mail og indbakke er samme bud; bud fra mail vises også i appen  
App: `app.js?v=4ad3c493` · `style.css?v=cf43b5d5`  
Udrullet: vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v100 | `c789b74b` |
| dba-fill-script | v48 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v39 | `8b0e0533` |
| vinted-fill-script ← | v143 | `70f9b45f` |
| vinted-mail ← | v33 | `09ce417f` |

## udgivelse-0161 — 2026-11-03 08:26

Commit `9f333d3` — Bud-synk: ingen backticks i runnerens kommentar (String.raw)  
App: `app.js?v=fca08653` · `style.css?v=cf43b5d5`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v100 | `c789b74b` |
| dba-fill-script | v48 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v39 | `8b0e0533` |
| vinted-fill-script ← | v142 | `43f8c93f` |
| vinted-mail | v32 | `68f3750b` |

## udgivelse-0160 — 2026-11-02 22:43

Commit `d627f02` — Mærkatet: fragtfirmaet stort og modtagerens navn ved QR-koden  
App: `app.js?v=558eff0b` · `style.css?v=cf43b5d5`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v100 | `c789b74b` |
| dba-fill-script | v48 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v39 | `8b0e0533` |
| vinted-fill-script | v141 | `a0a9821d` |
| vinted-mail | v32 | `68f3750b` |

## udgivelse-0159 — 2026-11-02 22:35

Commit `962cc14` — Mærkatet: hele mærkatet foldet bag en knap, når QR-koden vises; tryk-zoomet fjernet  
App: `app.js?v=9d1f5c67` · `style.css?v=4ad2f8e4`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v100 | `c789b74b` |
| dba-fill-script | v48 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v39 | `8b0e0533` |
| vinted-fill-script | v141 | `a0a9821d` |
| vinted-mail | v32 | `68f3750b` |

## udgivelse-0158 — 2026-11-02 22:24

Commit `de7ff26` — Mærkatet: QR-koden findes i flere størrelser, så der zoomes ind på den  
App: `app.js?v=d318ba3d` · `style.css?v=55aa579b`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v100 | `c789b74b` |
| dba-fill-script | v48 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v39 | `8b0e0533` |
| vinted-fill-script | v141 | `a0a9821d` |
| vinted-mail | v32 | `68f3750b` |

## udgivelse-0157 — 2026-11-02 21:32

Commit `cf2a1db` — Vinteds vælgere: Radix-knapperne virker igen, og rettede vælgere går fra appen til Vinted  
App: `app.js?v=cc34bbbf` · `style.css?v=55aa579b`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v100 | `c789b74b` |
| dba-fill-script ← | v48 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft ← | v39 | `8b0e0533` |
| vinted-fill-script ← | v141 | `a0a9821d` |
| vinted-mail ← | v32 | `68f3750b` |

## udgivelse-0156 — 2026-11-02 20:27

Commit `8657042` — Garderobe-synk: alle annoncer læst fra Vinteds garderobe, når en Vinted-side er åben  
App: `app.js?v=99bef1f0` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v140 | `9a036e27` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0155 — 2026-11-02 20:13

Commit `bc03bcc` — Runneren: ingen backticks i en kommentar inde i String.raw  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v139 | `2f6686e0` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0154 — 2026-11-02 17:53

Commit `df160ed` — udgiv.sh og tilbage.sh: --yes til functions deploy (ny Supabase-CLI kræver det fra en agent)  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v138 | `d772ddca` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0153 — 2026-10-31 09:59

Commit `5d42674` — Runneren: måler kun et slukket skærmbillede, når samme side kommer frem igen — ikke ved hvert sideskift  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v137 | `f5eb0621` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0152 — 2026-10-31 09:52

Commit `36bcf08` — Runneren: intet bånd om at trykke; en lydløs video holder skærmen tændt, når Safari afviser låsen  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v136 | `df33b77f` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0151 — 2026-10-31 09:40

Commit `341d143` — Runneren: finder titel, beskrivelse og pris på label, nu da Vinted har givet dem Reacts egne id'er  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v135 | `34bfb501` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0150 — 2026-10-31 09:36

Commit `e0b6980` — Runneren: sporer siden, når redigeringssidens felter ikke findes, og venter 30 s  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v134 | `592f4b38` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0149 — 2026-10-30 17:54

Commit `66174bf` — Skærmen: bånd beder om et tryk, når Safari afviser låsen; låsen holdes også, når prisvagten sætter priser  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v133 | `0c87615d` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0148 — 2026-10-30 17:49

Commit `f86de51` — Prisvagt: »Sæt på Vinted nu« for godkendte priser  
App: `app.js?v=8f40abac` · `style.css?v=55aa579b`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script | v132 | `9725b9cc` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0147 — 2026-10-23 17:17

Commit `b96c471` — Hjerter fra garderoben: sælgerens egen annonceside har intet favourite_count  
App: `app.js?v=88f66e7c` · `style.css?v=4197740c`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v132 | `9725b9cc` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0146 — 2026-10-21 23:03

Commit `38f0d85` — Hjerter: findes i enhver feltrækkefølge, og ikke fundet er null, ikke 0  
App: `app.js?v=88f66e7c` · `style.css?v=4197740c`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v131 | `be13e10a` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0145 — 2026-10-21 16:41

Commit `6653731` — Prisvagt: dagligt tjek via Genveje fjernet  
App: `app.js?v=88f66e7c` · `style.css?v=4197740c`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v130 | `32ea3b44` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0144 — 2026-10-21 11:37

Commit `ac41403` — Tjek priserne nu: alle annoncer, skaermen taendt og bekraeftet i appen  
App: `app.js?v=e7e674fa` · `style.css?v=c377b7d7`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script ← | v128 | `e1cfea9e` |
| vinted-mail | v31 | `68f3750b` |

## udgivelse-0143 — 2026-10-19 18:56

Commit `159c9c0` — vinted-mail: salget faar mailens tid, ogsaa ved genlaesning  
App: `app.js?v=d17247cc` · `style.css?v=c377b7d7`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v99 | `c789b74b` |
| dba-fill-script | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v38 | `8b0e0533` |
| vinted-fill-script | v127 | `c9839c01` |
| vinted-mail ← | v31 | `68f3750b` |

## udgivelse-0142 — 2026-10-19 18:54

Commit `d4d2242` — Solgt nr. 7: mails parres på titlens ord, solgt annonce læses af item_status, mærkatet kan ses efter afsendelse  
App: `app.js?v=d17247cc` · `style.css?v=c377b7d7`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v99 | `c789b74b` |
| dba-fill-script ← | v47 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft ← | v38 | `8b0e0533` |
| vinted-fill-script ← | v127 | `c9839c01` |
| vinted-mail ← | v30 | `670f85c4` |

## udgivelse-0141 — 2026-10-19 17:35

Commit `c6dfedb` — Løbenummeret på mærkatet: annoncen hentes med draft_id  
App: `app.js?v=2fd87785` · `style.css?v=c377b7d7`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v98 | `c789b74b` |
| dba-fill-script | v46 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v37 | `8b0e0533` |
| vinted-fill-script | v126 | `f1292738` |
| vinted-mail | v29 | `f40e42c1` |

## udgivelse-0140 — 2026-10-19 17:21

Commit `bb0c618` — Mærkatet: løbenummeret stort over varens titel  
App: `app.js?v=4b17e1a8` · `style.css?v=c377b7d7`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v98 | `c789b74b` |
| dba-fill-script | v46 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v37 | `8b0e0533` |
| vinted-fill-script | v126 | `f1292738` |
| vinted-mail | v29 | `f40e42c1` |

## udgivelse-0139 — 2026-10-19 17:18

Commit `93250cb` — Mærkatet: QR-koden tegnet som vektor modul for modul, varen og forsendelsesnummeret ved koden  
App: `app.js?v=fec28501` · `style.css?v=45455880`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v98 | `c789b74b` |
| dba-fill-script | v46 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v37 | `8b0e0533` |
| vinted-fill-script | v126 | `f1292738` |
| vinted-mail | v29 | `f40e42c1` |

## udgivelse-0138 — 2026-10-19 17:11

Commit `032b2c1` — Mærkatet: QR-koden skåret ud og vist stort, den hvide A4-rest fjernet  
App: `app.js?v=ac764fae` · `style.css?v=7a65fa27`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v98 | `c789b74b` |
| dba-fill-script | v46 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v37 | `8b0e0533` |
| vinted-fill-script | v126 | `f1292738` |
| vinted-mail | v29 | `f40e42c1` |

## udgivelse-0137 — 2026-10-19 16:58

Commit `b4c38d3` — Forsendelsen i appen: mærkatet i fuld skærm, læg det ind, afleveret, følg pakken  
App: `app.js?v=a4615d82` · `style.css?v=2047ccbe`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v98 | `c789b74b` |
| dba-fill-script ← | v46 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft ← | v37 | `8b0e0533` |
| vinted-fill-script ← | v126 | `f1292738` |
| vinted-mail ← | v29 | `f40e42c1` |

## udgivelse-0136 — 2026-10-19 16:46

Commit `d229054` — Forsendelse: Kopiér-knappen klemmer ikke sporingskoden  
App: `app.js?v=f9c76432` · `style.css?v=1a76d391`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v97 | `c789b74b` |
| dba-fill-script | v45 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v36 | `8b0e0533` |
| vinted-fill-script | v125 | `f1292738` |
| vinted-mail | v28 | `f40e42c1` |

## udgivelse-0135 — 2026-10-19 16:42

Commit `df18712` — Forsendelsen på varen: fragtmærkat, frist, sporing og status fra Vinteds mails  
App: `app.js?v=f9c76432` · `style.css?v=bbe57980`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v97 | `c789b74b` |
| dba-fill-script ← | v45 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft ← | v36 | `8b0e0533` |
| vinted-fill-script ← | v125 | `f1292738` |
| vinted-mail ← | v28 | `f40e42c1` |

## udgivelse-0134 — 2026-10-19 15:44

Commit `ca57d60` — Annoncering i appen: øre rundes før kronerne, pauselinjen kun på den boostede annonce, manuel række på den aktive annonce, Konto uden annoncering ved fejl  
App: `app.js?v=d6aa44e2` · `style.css?v=f75b6b4c`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v96 | `c789b74b` |
| dba-fill-script | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v35 | `8b0e0533` |
| vinted-fill-script | v124 | `f1292738` |
| vinted-mail | v27 | `8be53fa4` |

## udgivelse-0133 — 2026-10-19 15:40

Commit `6c3d8d9` — Appen: boost og betalt annoncering på varens side (tragt, dom, manuel registrering) og på Konto  
App: `app.js?v=e3097398` · `style.css?v=f75b6b4c`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v96 | `c789b74b` |
| dba-fill-script | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v35 | `8b0e0533` |
| vinted-fill-script | v124 | `f1292738` |
| vinted-mail | v27 | `8be53fa4` |

## udgivelse-0132 — 2026-10-19 15:35

Commit `d051466` — Boost: samme vare knyttes ikke to gange af to faner; nyeste raekke afgoer maalingen; kun Vinteds egne boost pauser prisvagten  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v96 | `c789b74b` |
| dba-fill-script | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v35 | `8b0e0533` |
| vinted-fill-script ← | v124 | `f1292738` |
| vinted-mail | v27 | `8be53fa4` |

## udgivelse-0131 — 2026-10-19 15:33

Commit `3a4414b` — Boost i gennemgangen af salgene og Køb igen: mærket, aldrig »sælger let« alene på boost-salg  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v96 | `c789b74b` |
| dba-fill-script | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v35 | `8b0e0533` |
| vinted-fill-script ← | v123 | `605340f0` |
| vinted-mail | v27 | `8be53fa4` |

## udgivelse-0130 — 2026-10-19 15:29

Commit `419a5fc` — Boost: runneren finder fakturaens varer i garderoben og henter Vinteds tal; prisvagten holder ro under et boost  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v96 | `c789b74b` |
| dba-fill-script | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v35 | `8b0e0533` |
| vinted-fill-script ← | v122 | `e7969183` |
| vinted-mail | v27 | `8be53fa4` |

## udgivelse-0129 — 2026-10-19 15:26

Commit `8970a69` — Annoncering: én vare (»1 Artikel«), salg uden pris, »I alt«-linjen, uafrundede graenser (gennemgangen af task 1)  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v96 | `c789b74b` |
| dba-fill-script | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v35 | `8b0e0533` |
| vinted-fill-script | v121 | `763ee357` |
| vinted-mail ← | v27 | `8be53fa4` |

## udgivelse-0128 — 2026-10-19 15:25

Commit `fd6f2d7` — Betalt annoncering: tabellerne (023) og Vinteds boost-faktura bliver en ordre  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v96 | `c789b74b` |
| dba-fill-script | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft | v35 | `8b0e0533` |
| vinted-fill-script | v121 | `763ee357` |
| vinted-mail ← | v26 | `8be53fa4` |

## udgivelse-0127 — 2026-10-19 13:42

Commit `bf566cd` — Gemini: 403 sætter modellen på pause; målingerne fra nøglen  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v96 | `c789b74b` |
| dba-fill-script ← | v44 | `efdfae13` |
| push-send | v5 | `cce82c40` |
| push-subscribe | v5 | `989f990f` |
| reshopper-draft ← | v35 | `8b0e0533` |
| vinted-fill-script ← | v121 | `763ee357` |
| vinted-mail ← | v25 | `43aee8a9` |

## udgivelse-0126 — 2026-10-19 13:31

Commit `ac17b6f` — Modelkald via Gemini (gratis) med Claude som reserve, styret pr. trin  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v94 | `c789b74b` |
| dba-fill-script ← | v42 | `efdfae13` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v33 | `8b0e0533` |
| vinted-fill-script ← | v119 | `763ee357` |
| vinted-mail ← | v23 | `43aee8a9` |

## udgivelse-0125 — 2026-10-19 10:24

Commit `f0fec3b` — Billeder lægges til og fjernes, også i en annonce, der er ude  
App: `app.js?v=b9d1ab7b` · `style.css?v=b8dcb4e0`  
Udrullet: analyze-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v93 | `cb971e7c` |
| dba-fill-script | v41 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v32 | `63727506` |
| vinted-fill-script ← | v118 | `7b4d7124` |
| vinted-mail | v22 | `48755620` |

## udgivelse-0124 — 2026-10-19 06:59

Commit `6c809e1` — Pasform smides væk led for led, nytFoto tjekker at filen findes, spec og CLAUDE.md passer til koden  
App: `app.js?v=89f36fd9` · `style.css?v=0c06a2f9`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v92 | `1d0d05bb` |
| dba-fill-script ← | v41 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v32 | `63727506` |
| vinted-fill-script ← | v117 | `95621ae9` |
| vinted-mail ← | v22 | `48755620` |

## udgivelse-0123 — 2026-10-19 06:52

Commit `3ca30b1` — Pasform: en skala uden markering er ingen pasform, og et svar om det, siden ikke siger, smides væk  
App: `app.js?v=89f36fd9` · `style.css?v=0c06a2f9`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v91 | `1d0d05bb` |
| dba-fill-script ← | v40 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v31 | `63727506` |
| vinted-fill-script ← | v116 | `a22578a6` |
| vinted-mail ← | v21 | `48755620` |

## udgivelse-0122 — 2026-10-19 06:49

Commit `0c1d35d` — Tag dit eget: serveren lægger billedet til i én sætning (append_draft_photo), svaret lukker ingen anden skærm, filvælger på computeren  
App: `app.js?v=89f36fd9` · `style.css?v=0c06a2f9`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v90 | `1d0d05bb` |
| dba-fill-script | v39 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v30 | `63727506` |
| vinted-fill-script ← | v115 | `a22578a6` |
| vinted-mail | v20 | `48755620` |

## udgivelse-0121 — 2026-10-19 06:31

Commit `7edc882` — nytFoto: kun færdiganalyserede varer, svarer ikke_optimeret når delkaldet ikke fik billedet optimeret; et fejlet delkald rører ikke prisnoten  
App: `app.js?v=1bc08647` · `style.css?v=8bae9b54`  
Udrullet: analyze-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v90 | `1d0d05bb` |
| dba-fill-script | v39 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v30 | `63727506` |
| vinted-fill-script ← | v114 | `9b91c15a` |
| vinted-mail | v20 | `48755620` |

## udgivelse-0120 — 2026-10-19 06:25

Commit `91a012b` — Et billede på kroppen isoleres ikke; mode nytFoto optimerer ét nyt billede i et klar-udkast  
App: `app.js?v=1bc08647` · `style.css?v=8bae9b54`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v89 | `dc094d12` |
| dba-fill-script ← | v39 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v30 | `63727506` |
| vinted-fill-script ← | v113 | `2b51daab` |
| vinted-mail ← | v20 | `48755620` |

## udgivelse-0119 — 2026-10-19 05:26

Commit `4b0d26a` — Opgaver bygget som Lager: tal-felter som faner, rækker med billede og tre linjer, to spalter på computerskærmen  
App: `app.js?v=1bc08647` · `style.css?v=8bae9b54`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v112 | `cd90f89b` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0118 — 2026-10-19 05:00

Commit `dba5d56` — Prisforslagenes push åbner Opgaver; Ude uden pris siger »ingen pris«; »Venter også« tilbage; Mere-kortet hentes igen ved tilbage  
App: `app.js?v=960c0444` · `style.css?v=a97f58d2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v112 | `cd90f89b` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0117 — 2026-10-19 01:19

Commit `e48cc10` — Opgaver: kun det nyeste svar tæller, ingen falsk »Intet venter«, »Godkend alle« siger hvad der fejlede  
App: `app.js?v=6f68530f` · `style.css?v=a97f58d2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v111 | `5996313e` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0116 — 2026-10-19 01:12

Commit `2102d3a` — Notér trin 3 af redesignet  
App: `app.js?v=2d9c103e` · `style.css?v=a97f58d2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v111 | `5996313e` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0115 — 2026-10-19 00:59

Commit `caaeba1` — Notér trin 2 af redesignet  
App: `app.js?v=d6e78b87` · `style.css?v=76310292`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v111 | `5996313e` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0114 — 2026-10-19 00:46

Commit `90d1664` — Notér trin 1 af redesignet  
App: `app.js?v=78d29618` · `style.css?v=c32d6f0c`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v111 | `5996313e` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0113 — 2026-10-18 23:58

Commit `f690a71` — Én skrift: Space Mono og versal-etiketter væk, tal med tabular-nums  
App: `app.js?v=373dfdce` · `style.css?v=0ea11b2a`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v110 | `8f779f9d` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0112 — 2026-10-18 23:02

Commit `7764f7d` — Computerskærm: Prisvagt, Konto, Mere, Redigér, Etiketter og Køb igen  
App: `app.js?v=373dfdce` · `style.css?v=b11ed07a`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v110 | `8f779f9d` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0111 — 2026-10-18 22:44

Commit `d4835bd` — Computerskærm: faner som sidebjælke, lager i gitter, varens side i to spalter  
App: `app.js?v=14ab29c3` · `style.css?v=15db00dd`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v110 | `8f779f9d` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0110 — 2026-10-18 22:23

Commit `1a2fb2c` — Mac-webapp: Vinted via link-klik i samme vindue, så Safari ikke åbner  
App: `app.js?v=7dad01fd` · `style.css?v=1e4dbfe2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v110 | `8f779f9d` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0109 — 2026-10-18 22:12

Commit `dc9492d` — Mac-webapp: Vinted i appens eget vindue, og tilbage til fanen bagefter  
App: `app.js?v=0899caf2` · `style.css?v=1e4dbfe2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v110 | `8f779f9d` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0108 — 2026-10-18 22:01

Commit `e07900d` — Mac-webapp: genkend webappen på »ikke browser«, vis visningen i Mere  
App: `app.js?v=91ab5b2d` · `style.css?v=1e4dbfe2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v109 | `f282d50e` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0107 — 2026-10-18 21:55

Commit `80bd27a` — Mac-webapp: åbn Vinted med x-safari-, så det lander i rigtig Safari  
App: `app.js?v=569f5f3c` · `style.css?v=1e4dbfe2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v109 | `f282d50e` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0106 — 2026-10-18 21:50

Commit `650ea30` — Mac-webapp: åbn Vinted med et link-klik, så det lander i Safari  
App: `app.js?v=ccda48c1` · `style.css?v=1e4dbfe2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v109 | `f282d50e` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0105 — 2026-10-18 21:45

Commit `d7b7167` — Mac-webapp: appen lukker Vinted-vinduet, når runneren melder færdig  
App: `app.js?v=d2dd816f` · `style.css?v=1e4dbfe2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v108 | `603a4e0f` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0104 — 2026-10-18 21:40

Commit `a152457` — Mac-webapp: Vinted-vinduet lukker sig selv efter prisvagten  
App: `app.js?v=dee9eebb` · `style.css?v=1e4dbfe2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v107 | `c21fa345` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0103 — 2026-10-18 21:30

Commit `21abf4d` — Mere: versionen nederst (udgivelse, app-stempel, hentet kl.)  
App: `app.js?v=b6c5c39b` · `style.css?v=1e4dbfe2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v106 | `cd768946` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0102 — 2026-10-18 21:22

Commit `6f261f7` — Mac-webapp: åbn udadgående adresser uden et tomt vindue først  
App: `app.js?v=fee13bf7` · `style.css?v=9047eedf`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v106 | `cd768946` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0101 — 2026-10-18 14:38

Commit `436937c` — Lager: ingen opgave om prisforslag på forsiden  
App: `app.js?v=6ad08f7b` · `style.css?v=9047eedf`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v106 | `cd768946` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0100 — 2026-10-18 13:32

Commit `688f3b4` — Prisvagt: »Tjek priserne nu« — manuelt tjek via #udbakke=vagt-nu  
App: `app.js?v=600937cb` · `style.css?v=9047eedf`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v106 | `cd768946` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0099 — 2026-10-18 12:35

Commit `5d2261a` — Runner: ingen parentes efter »appen« i kommentaren (check-runner)  
App: `app.js?v=3fbf8904` · `style.css?v=9047eedf`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v105 | `4b6f6795` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0098 — 2026-10-18 00:38

Commit `87444e3` — Runner: ingen backtick i kommentaren (String.raw)  
App: `app.js?v=25dd5c37` · `style.css?v=d0308437`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script ← | v104 | `cc400c58` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0097 — 2026-10-17 20:38

Commit `49ab725` — Appen fylder hele skærmen som hjemmeskærmsapp (100lvh i standalone)  
App: `app.js?v=5db18218` · `style.css?v=5b9e86a2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v103 | `7ac5efb4` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0096 — 2026-10-17 14:15

Commit `51f3177` — Solgt eller taget ned på en plads uden tilknyttet annonce (nr. 45)  
App: `app.js?v=5db18218` · `style.css?v=71624179`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v88 | `66083c2e` |
| dba-fill-script | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v29 | `63727506` |
| vinted-fill-script | v103 | `7ac5efb4` |
| vinted-mail | v19 | `48755620` |

## udgivelse-0095 — 2026-10-17 14:05

Commit `bcc8075` — Redigér: alle markedspladsernes felter — kategori, farve, stand, køn m.m.  
App: `app.js?v=8abc3f74` · `style.css?v=71624179`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v88 | `66083c2e` |
| dba-fill-script ← | v38 | `94aa7134` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v29 | `63727506` |
| vinted-fill-script ← | v103 | `7ac5efb4` |
| vinted-mail ← | v19 | `48755620` |

## udgivelse-0094 — 2026-10-17 13:53

Commit `0a7c544` — Temavalg i Mere: som enheden, lyst eller mørkt  
App: `app.js?v=a8b7e5f0` · `style.css?v=ae9cae3c`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0093 — 2026-10-17 13:47

Commit `1c5f555` — Ny palet: varm hvid bund, hvide kort, petrol-accent og pille om den aktive fane  
App: `app.js?v=81d71dd9` · `style.css?v=beef3f1a`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0092 — 2026-10-17 13:26

Commit `14d9979` — Redesign: faner i bunden, kort Mere, Opsætning som tjekliste, ryddeligere varens side  
App: `app.js?v=81d71dd9` · `style.css?v=6c251364`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0091 — 2026-10-17 13:15

Commit `ea759c7` — Konto: omsætning, salg pr. måned og AI-udgifter i Mere  
App: `app.js?v=815dcc46` · `style.css?v=54dad8ba`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0090 — 2026-10-17 13:09

Commit `a809058` — Haptik: iOS giver intet ryk fra en webside — kun vibrate på Android  
App: `app.js?v=a1d0c11c` · `style.css?v=869a1d5e`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0089 — 2026-10-17 13:01

Commit `5d2dfad` — Træk og slip: haptisk ryk på iPhone via kontakt-tricket  
App: `app.js?v=bb09cca7` · `style.css?v=869a1d5e`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0088 — 2026-10-17 12:58

Commit `1916ab5` — Træk og slip af billederne: svævende billede, pladsholder og numre  
App: `app.js?v=c06dccfd` · `style.css?v=869a1d5e`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0087 — 2026-10-17 12:50

Commit `9f54d29` — Billedrækkefølgen: genkend billederne, når Vinted har lagt dem op på ny  
App: `app.js?v=87d374be` · `style.css?v=9fb2cad4`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script ← | v102 | `36699a3e` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0086 — 2026-10-17 12:41

Commit `c0f2020` — Appen siger til, når en annonces billeder ikke kan følge med  
App: `app.js?v=87d374be` · `style.css?v=9fb2cad4`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script | v101 | `44000750` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0085 — 2026-10-17 12:40

Commit `80d1215` — Billedrækkefølgen: parr ikke igen, når Vinted har lagt billederne op på ny  
App: `app.js?v=d56fa805` · `style.css?v=9fb2cad4`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script ← | v101 | `44000750` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0084 — 2026-10-17 12:25

Commit `f310dca` — Billedernes rækkefølge: træk og slip i appen, synkroniseret med Vinted begge veje  
App: `app.js?v=d56fa805` · `style.css?v=9fb2cad4`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script ← | v100 | `b000eb59` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0083 — 2026-10-17 09:15

Omskriv: rettede felter går forud for den gamle tekst. Udrullet fra en cloud-session som 0082 (import af commit dd1ed20 fra raw.githubusercontent.com).

Commit `dd1ed20` — Omskriv: rettede felter går forud for den gamle tekst  
App: `app.js?v=0149c23b` · `style.css?v=5a1481ee`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script ← | v98 | `e1288cd2` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0082 — 2026-10-17 09:13

Udrullet fra en cloud-session med Supabase-MCP'en: indgangsfilen importerer git-commit 5ab8756 fra raw.githubusercontent.com, og Supabase bager den ind. Runneren fra ?script=1 er tjekket identisk med den forrige (73930 tegn, samme md5).

Commit `5ab8756` — Omskriv: ny titel, når et felt i titlen er rettet  
App: `app.js?v=0149c23b` · `style.css?v=5a1481ee`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v87 | `66083c2e` |
| dba-fill-script | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v28 | `e05b374e` |
| vinted-fill-script ← | v97 | `89ed5f33` |
| vinted-mail | v18 | `48755620` |

## udgivelse-0081 — 2026-10-16 14:33

Commit `89c6e86` — Intet opslag uden maerke: billederne alene gav forkerte Teeshoppen-fund  
App: `app.js?v=0357ee15` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v87 | `66083c2e` |
| dba-fill-script ← | v37 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v28 | `e05b374e` |
| vinted-fill-script ← | v96 | `85aa52cc` |
| vinted-mail ← | v18 | `48755620` |

## udgivelse-0080 — 2026-10-16 14:27

Commit `2ea084e` — Opslaget ser op til otte billeder; »str. ukendt« fjernes fra titlen  
App: `app.js?v=0357ee15` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v86 | `66083c2e` |
| dba-fill-script ← | v36 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v27 | `e05b374e` |
| vinted-fill-script ← | v95 | `85aa52cc` |
| vinted-mail ← | v17 | `48755620` |

## udgivelse-0079 — 2026-10-16 14:21

Commit `15fa39b` — Maerket og haengemaerket laeses af maerkerne; produktsidens maerke vinder  
App: `app.js?v=0357ee15` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v85 | `ce1b3e43` |
| dba-fill-script ← | v35 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v26 | `e05b374e` |
| vinted-fill-script ← | v94 | `328689cc` |
| vinted-mail ← | v16 | `48755620` |

## udgivelse-0078 — 2026-10-16 14:14

Commit `6a77a01` — Opslaget ogsaa uden maerke og med de foerste fire billeder  
App: `app.js?v=0357ee15` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v84 | `9300ecfd` |
| dba-fill-script ← | v34 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v25 | `e05b374e` |
| vinted-fill-script ← | v93 | `36489f7e` |
| vinted-mail ← | v15 | `48755620` |

## udgivelse-0077 — 2026-10-16 13:54

Commit `380472d` — Opslaget paa Haiku 5.5, prisen laest af produktsidens JSON-LD i DKK  
App: `app.js?v=0357ee15` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v83 | `bdb22c35` |
| dba-fill-script ← | v33 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v24 | `e05b374e` |
| vinted-fill-script ← | v92 | `08053030` |
| vinted-mail ← | v14 | `48755620` |

## udgivelse-0076 — 2026-10-16 13:42

Commit `60d22dc` — Slå varen op med billeder og web_fetch; produktsiden er fundamentet; ny vare uden nypris saettes ikke ned  
App: `app.js?v=0357ee15` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v82 | `bdb22c35` |
| dba-fill-script ← | v32 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v23 | `e05b374e` |
| vinted-fill-script ← | v91 | `08053030` |
| vinted-mail ← | v13 | `48755620` |

## udgivelse-0075 — 2026-10-16 13:26

Commit `863d35b` — Flet main (udgivelse-0074 fra en anden session)  
App: `app.js?v=a600dad3` · `style.css?v=5a1481ee`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v81 | `93193533` |
| dba-fill-script | v31 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v22 | `e05b374e` |
| vinted-fill-script | v90 | `5161c368` |
| vinted-mail ← | v12 | `48755620` |

## udgivelse-0074 — 2026-10-16 09:00

Udrullet fra en cloud-session via Supabase-MCP (ingen .env.secrets dér); versionerne aflæst med list_edge_functions.

Commit `52b9470` — vinted-mail: kommentaren til findAnnonce tilbage paa plads  
App: `app.js?v=ba5c7f08` · `style.css?v=5a1481ee`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v80 | `93193533` |
| dba-fill-script | v30 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v21 | `e05b374e` |
| vinted-fill-script | v89 | `19646ddc` |
| vinted-mail ← | v10 | `48755620` |

## udgivelse-0073 — 2026-10-16 10:00

Commit `efe67be` — Kommentar uden parentes efter et ord (check-runner)  
App: `app.js?v=ba5c7f08` · `style.css?v=5a1481ee`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v80 | `93193533` |
| dba-fill-script | v30 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v21 | `e05b374e` |
| vinted-fill-script ← | v89 | `19646ddc` |
| vinted-mail | v9 | `0df45ee9` |

## udgivelse-0072 — 2026-10-09 21:46

Commit `17e5d6f` — Boernetoej faar boernestoerrelsen i cm, aldrig S/M/L  
App: `app.js?v=ba5c7f08` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v80 | `93193533` |
| dba-fill-script ← | v30 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v21 | `e05b374e` |
| vinted-fill-script ← | v88 | `1c57d615` |
| vinted-mail ← | v9 | `0df45ee9` |

## udgivelse-0071 — 2026-10-09 21:42

Commit `29bf66f` — Boerneartikler skrives til foraelderen, der koeber til sit barn  
App: `app.js?v=ba5c7f08` · `style.css?v=5a1481ee`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v79 | `18e1546a` |
| dba-fill-script ← | v29 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v20 | `e05b374e` |
| vinted-fill-script ← | v87 | `cfbf494d` |
| vinted-mail ← | v8 | `0df45ee9` |

## udgivelse-0070 — 2026-10-09 13:06

Commit `c4241b8` — Hver mail fra Vinted laeses af en model og bruges  
App: `app.js?v=ba5c7f08` · `style.css?v=5a1481ee`  
Udrullet: vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v78 | `18e1546a` |
| dba-fill-script | v28 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v19 | `e05b374e` |
| vinted-fill-script ← | v86 | `cfbf494d` |
| vinted-mail ← | v7 | `0df45ee9` |

## udgivelse-0069 — 2026-10-09 12:49

Commit `f89bc87` — Annoncenummeret laeses af Vinteds base64-sporingslinks  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v78 | `18e1546a` |
| dba-fill-script | v28 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v19 | `e05b374e` |
| vinted-fill-script | v85 | `3de58946` |
| vinted-mail ← | v6 | `74b6b904` |

## udgivelse-0068 — 2026-10-09 09:59

Commit `3278b78` — Salgsprisen laeses af Vinteds salgsmail  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v78 | `18e1546a` |
| dba-fill-script | v28 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v19 | `e05b374e` |
| vinted-fill-script | v85 | `3de58946` |
| vinted-mail ← | v5 | `cf58eca1` |

## udgivelse-0067 — 2026-10-09 09:26

Commit `2e25c97` — Vinteds bud-mail genkendes (tysk emne, kr.80.00)  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v78 | `18e1546a` |
| dba-fill-script | v28 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v19 | `e05b374e` |
| vinted-fill-script | v85 | `3de58946` |
| vinted-mail ← | v4 | `9ba0c670` |

## udgivelse-0066 — 2026-10-08 22:27

Commit `64e8dd5` — Hvert modelkald noteres i forbrug (tokens og pris)  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v78 | `18e1546a` |
| dba-fill-script ← | v28 | `e4683a25` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v19 | `e05b374e` |
| vinted-fill-script ← | v85 | `3de58946` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0065 — 2026-10-08 21:20

Commit `0da07f5` — Ogsaa »præg af brug« og »brugsspor« rettes efter modellen  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v77 | `0022fd88` |
| dba-fill-script ← | v27 | `8880d0c9` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v18 | `a31c8881` |
| vinted-fill-script ← | v84 | `baf0bbb1` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0064 — 2026-10-08 21:16

Commit `80c621e` — Ogsaa »uden pletter eller huller« o.l. rettes efter modellen  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v76 | `0022fd88` |
| dba-fill-script ← | v26 | `8880d0c9` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v17 | `a31c8881` |
| vinted-fill-script ← | v83 | `baf0bbb1` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0063 — 2026-10-08 21:14

Commit `73e0447` — Forbudte vendinger haandhaeves efter modellen (udenForbudte)  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v75 | `0022fd88` |
| dba-fill-script ← | v25 | `8880d0c9` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v16 | `a31c8881` |
| vinted-fill-script ← | v82 | `baf0bbb1` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0062 — 2026-10-08 21:11

Commit `d7b8c9f` — Flere forbudte vendinger om stand (set paa nr. 47)  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v74 | `1adbbe3a` |
| dba-fill-script ← | v24 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v15 | `a31c8881` |
| vinted-fill-script ← | v81 | `1ae9ec1a` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0061 — 2026-10-08 21:09

Commit `744bcf2` — Maal kraever cm, W/L eller et maalord - stoerrelsesomregning frasorteres i koden  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v73 | `1adbbe3a` |
| dba-fill-script | v23 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v14 | `a31c8881` |
| vinted-fill-script | v80 | `1ae9ec1a` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0060 — 2026-10-08 21:07

Commit `b88b082` — Stoerrelsesomregning er ikke maal (nr. 47)  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v72 | `5460c0e8` |
| dba-fill-script | v23 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v14 | `a31c8881` |
| vinted-fill-script | v80 | `1ae9ec1a` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0059 — 2026-10-08 21:06

Commit `4857aec` — Ret syntaksfejl i beskrivelse.ts; udgiv.sh tjekker syntaksen med esbuild  
App: `app.js?v=23578419` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v71 | `53af43ed` |
| dba-fill-script ← | v23 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v14 | `a31c8881` |
| vinted-fill-script ← | v80 | `1ae9ec1a` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0058 — 2026-10-08 19:40

Commit `b6a502e` — Gammel indbagt runner afvises: egen vagt, r=2 paa hvert kald, spor og baand  
App: `app.js?v=99598778` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v70 | `4055dd2c` |
| dba-fill-script | v22 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v13 | `a31c8881` |
| vinted-fill-script ← | v79 | `ff138abb` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0057 — 2026-10-08 19:31

Commit `737b884` — Udfyldningens log sendes med clear og gemmes i spor; spor via timedFetch  
App: `app.js?v=99598778` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v70 | `4055dd2c` |
| dba-fill-script | v22 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v13 | `a31c8881` |
| vinted-fill-script ← | v78 | `80c22c18` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0056 — 2026-10-08 19:18

Commit `3126fe1` — Runnerens spor gemmes i tabellen spor; prisens udfald spores  
App: `app.js?v=99598778` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v70 | `4055dd2c` |
| dba-fill-script | v22 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v13 | `a31c8881` |
| vinted-fill-script ← | v77 | `4c683497` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0055 — 2026-10-08 18:56

Commit `0976c48` — Markedsrunden melder, naar Vinteds soegning fejler paa telefonen, og proever igen  
App: `app.js?v=99598778` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v70 | `4055dd2c` |
| dba-fill-script | v22 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v13 | `a31c8881` |
| vinted-fill-script ← | v76 | `dea442ff` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0054 — 2026-10-08 18:14

Commit `0a46380` — Skaermen holdes taendt, mens runneren arbejder (Wake Lock)  
App: `app.js?v=99598778` · `style.css?v=64c0b54a`  
Udrullet: dba-fill-script, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v70 | `4055dd2c` |
| dba-fill-script ← | v22 | `e86e8c45` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v13 | `a31c8881` |
| vinted-fill-script ← | v75 | `681197fc` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0053 — 2026-10-08 18:00

Commit `6be3e4d` — Fanen lukker sig selv, naar runneren er faerdig og intet venter (Udbakke luk)  
App: `app.js?v=99598778` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v70 | `4055dd2c` |
| dba-fill-script | v21 | `c449af3b` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v13 | `a31c8881` |
| vinted-fill-script ← | v74 | `32ca2e29` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0052 — 2026-10-08 17:31

Commit `c78f33e` — Tjek mod markedet: appens flag efter # - Vinted smider ?udbakke=vagt vaek ved omdirigeringen  
App: `app.js?v=c83f8896` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v70 | `4055dd2c` |
| dba-fill-script | v21 | `c449af3b` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v13 | `a31c8881` |
| vinted-fill-script ← | v73 | `d810f1a1` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0051 — 2026-10-08 17:30

Commit `05ac8d1` — tjek-live: varslet om ny udgave af brugerscriptet står foran runneren  
App: `app.js?v=b6f02e8c` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v70 | `4055dd2c` |
| dba-fill-script ← | v21 | `c449af3b` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v13 | `a31c8881` |
| vinted-fill-script ← | v72 | `a4b8dc5d` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0050 — 2026-10-08 16:55

Commit `b24666b` — Prisfeltet faar fokus, foer prisen skrives: Vinteds valutafelt gav en tom pris paa redigeringssiden  
App: `app.js?v=238554cd` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v68 | `4055dd2c` |
| dba-fill-script | v19 | `87bae55d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v11 | `a31c8881` |
| vinted-fill-script ← | v70 | `0b8241b8` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0049 — 2026-10-08 16:35

Commit `04aab96` — Brugerscriptet kører på hele vinted.dk, så annoncen meldes efter Upload  
App: `app.js?v=238554cd` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v68 | `4055dd2c` |
| dba-fill-script | v19 | `87bae55d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v11 | `a31c8881` |
| vinted-fill-script ← | v69 | `f7058022` |
| vinted-mail | v3 | `888c83f1` |

## udgivelse-0048 — 2026-10-08 16:26

Commit `f396d9a` — Priser skrives som hele kroner med komma og to nuller (89,00 kr)  
App: `app.js?v=238554cd` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v68 | `4055dd2c` |
| dba-fill-script ← | v19 | `87bae55d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v11 | `a31c8881` |
| vinted-fill-script ← | v68 | `7f8c9c54` |
| vinted-mail ← | v3 | `888c83f1` |

## udgivelse-0047 — 2026-10-05 08:18

Commit `31628f4` — Rettelser kvitteres med Vinted: runneren bliver på siden efter Gem, læser annoncen frisk, og serveren rydder kun det, der står i annoncen  
App: `app.js?v=4362adb2` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v67 | `4055dd2c` |
| dba-fill-script | v18 | `87bae55d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v10 | `a31c8881` |
| vinted-fill-script ← | v67 | `83bfd009` |
| vinted-mail | v2 | `8bd594cd` |

## udgivelse-0046 — 2026-10-05 08:08

Commit `38265ca` — Titler skrives aldrig kun med store bogstaver: regel i prompten og ingenVersaler() efter modellen  
App: `app.js?v=896214ba` · `style.css?v=64c0b54a`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v67 | `4055dd2c` |
| dba-fill-script ← | v18 | `87bae55d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v10 | `a31c8881` |
| vinted-fill-script ← | v66 | `af909eb1` |
| vinted-mail | v2 | `8bd594cd` |

## udgivelse-0045 — 2026-10-05 07:54

Commit `9086af7` — Hvad skal jeg købe igen?: ubrugte varer pr. kategori og produkt ud fra egne salg  
App: `app.js?v=896214ba` · `style.css?v=64c0b54a`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v66 | `cbc5da4f` |
| dba-fill-script | v17 | `ff35394d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v9 | `a31c8881` |
| vinted-fill-script ← | v65 | `32d70879` |
| vinted-mail | v2 | `8bd594cd` |

## udgivelse-0044 — 2026-10-03 00:54

Commit `282836e` — Ingen zoom i appen: viewport, touch-action og knib stoppet  
App: `app.js?v=c41a30fe` · `style.css?v=8ab674d9`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v66 | `cbc5da4f` |
| dba-fill-script | v17 | `ff35394d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v9 | `a31c8881` |
| vinted-fill-script | v64 | `b11abdc4` |
| vinted-mail | v2 | `8bd594cd` |

## udgivelse-0043 — 2026-10-03 00:49

Commit `8deeee4` — Lageret: én fase pr. vare, opgaver på forsiden, en række pr. markedsplads  
App: `app.js?v=42016a81` · `style.css?v=34e075ba`  
Udrullet: dba-fill-script, vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v66 | `cbc5da4f` |
| dba-fill-script ← | v17 | `ff35394d` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v9 | `a31c8881` |
| vinted-fill-script ← | v64 | `b11abdc4` |
| vinted-mail ← | v2 | `8bd594cd` |

## udgivelse-0042 — 2026-10-02 12:05

Commit `ba51a80` — Efterloeb: udfyldte udkast parres med garderoben, og runneren sender sine trin hjem  
App: `app.js?v=830d0347` · `style.css?v=43fdde2d`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v66 | `cbc5da4f` |
| dba-fill-script | v16 | `e17424c6` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v9 | `a31c8881` |
| vinted-fill-script ← | v63 | `99deb822` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0041 — 2026-10-02 11:19

Commit `d627310` — Brugerscriptet er kun en indlaeser  
App: `app.js?v=830d0347` · `style.css?v=43fdde2d`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v66 | `cbc5da4f` |
| dba-fill-script | v16 | `e17424c6` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v9 | `a31c8881` |
| vinted-fill-script ← | v62 | `8799f55e` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0040 — 2026-10-02 11:08

Commit `37d482f` — Farven tages fra maerket  
App: `app.js?v=830d0347` · `style.css?v=43fdde2d`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v66 | `cbc5da4f` |
| dba-fill-script ← | v16 | `e17424c6` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v9 | `a31c8881` |
| vinted-fill-script ← | v61 | `08a068b9` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0039 — 2026-10-02 11:01

Commit `d393416` — Find den nye annonce i garderoben, ikke paa en adresse  
App: `app.js?v=830d0347` · `style.css?v=43fdde2d`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v65 | `c09319c9` |
| dba-fill-script | v15 | `e17424c6` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v8 | `a31c8881` |
| vinted-fill-script ← | v60 | `d5b36c31` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0038 — 2026-10-02 10:46

Commit `11765ba` — Ny vare prissaettes mod sin nypris  
App: `app.js?v=830d0347` · `style.css?v=43fdde2d`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v65 | `c09319c9` |
| dba-fill-script ← | v15 | `e17424c6` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft ← | v8 | `a31c8881` |
| vinted-fill-script ← | v59 | `ef43a62a` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0037 — 2026-10-02 09:53

Commit `0c36f84` — Tre ens linjer på hvert kort, én skrift og størrelse  
App: `app.js?v=830d0347` · `style.css?v=43fdde2d`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v64 | `0f683ced` |
| dba-fill-script | v14 | `f8f22c92` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v7 | `a31c8881` |
| vinted-fill-script | v58 | `593f6e03` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0036 — 2026-10-02 09:43

Commit `8444b52` — Vis løbenummeret på kortet og i toppen af udkastet  
App: `app.js?v=e54e0372` · `style.css?v=7fa4cebf`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v64 | `0f683ced` |
| dba-fill-script | v14 | `f8f22c92` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v7 | `a31c8881` |
| vinted-fill-script | v58 | `593f6e03` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0035 — 2026-10-02 09:23

Commit `532eb78` — Meld kun den nye annonce som lagt op  
App: `app.js?v=9a9e1409` · `style.css?v=992bac91`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v64 | `0f683ced` |
| dba-fill-script | v14 | `f8f22c92` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v7 | `a31c8881` |
| vinted-fill-script ← | v58 | `593f6e03` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0034 — 2026-10-01 17:01

Commit `df1448f` — Billedernes farver er tro mod varen  
App: `app.js?v=9a9e1409` · `style.css?v=992bac91`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v64 | `0f683ced` |
| dba-fill-script | v14 | `f8f22c92` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v7 | `a31c8881` |
| vinted-fill-script | v57 | `38292428` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0033 — 2026-10-01 16:37

Commit `d9bf308` — Markedstjek af prisen: Vinteds soegning er flyttet til api.vinted.dk  
App: `app.js?v=9a9e1409` · `style.css?v=992bac91`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v63 | `d1a050f0` |
| dba-fill-script | v14 | `f8f22c92` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v7 | `a31c8881` |
| vinted-fill-script ← | v57 | `38292428` |
| vinted-mail | v1 | `b2c342ef` |

## udgivelse-0032 — 2026-10-01 16:35

Commit `a4c2dac` — Vinteds mails som push, og ingen runde paa et ur  
App: `app.js?v=9a9e1409` · `style.css?v=992bac91`  
Udrullet: vinted-fill-script, vinted-mail

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v63 | `d1a050f0` |
| dba-fill-script | v14 | `f8f22c92` |
| push-send | v4 | `cce82c40` |
| push-subscribe | v4 | `989f990f` |
| reshopper-draft | v7 | `a31c8881` |
| vinted-fill-script ← | v56 | `20613c95` |
| vinted-mail ← | v1 | `b2c342ef` |

## udgivelse-0031 — 2026-10-01 16:30

Commit `e468bd7` — Tilknyt annoncen efter Upload, selv om Vinted ikke genindlaeser siden  
Bærer også »Hele kroner overalt: fortolk prisen foer den rundes« (`cdd07a9`, faldt ud af historikken ved et `reset` i en parallel session — indholdet ligger i `98efe3b`)  
App: `app.js?v=9a9e1409` · `style.css?v=992bac91`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v62 | `8e2f7050` |
| dba-fill-script ← | v13 | `15e4217a` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft ← | v6 | `09be45c1` |
| vinted-fill-script ← | v54 | `8bbdcc5e` |

## udgivelse-0030 — 2026-10-01 09:25

Commit `783e7c4` — Synkroniser annoncerne automatisk begge veje  
App: `app.js?v=e7a629c2` · `style.css?v=992bac91`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v61 | `8e2f7050` |
| dba-fill-script | v12 | `15e4217a` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v5 | `09be45c1` |
| vinted-fill-script ← | v53 | `3f712c0b` |

## udgivelse-0029 — 2026-10-01 09:07

Commit `faa7f49` — Laer af salgene: udfald, koeberspoergsmaal og erfaringer i prompterne  
App: `app.js?v=5c0b3066` · `style.css?v=992bac91`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v61 | `8e2f7050` |
| dba-fill-script ← | v12 | `15e4217a` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft ← | v5 | `09be45c1` |
| vinted-fill-script ← | v52 | `ad8af3aa` |

## udgivelse-0028 — 2026-10-01 08:41

Commit `0d50957` — Skriv annoncetekster efter faelles regler, med nypris og maal  
App: `app.js?v=db1ee933` · `style.css?v=73b03d41`  
Udrullet: analyze-draft, dba-fill-script, reshopper-draft, vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v60 | `8d6761a5` |
| dba-fill-script ← | v11 | `bf1caef5` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft ← | v4 | `f5407e75` |
| vinted-fill-script ← | v51 | `1ea036a7` |

## udgivelse-0027 — 2026-09-30 18:29

Commit `a1ad4ff` — Lad udgiv.sh komme sig over et fejlet Pages-byg  
App: `app.js?v=db1ee933` · `style.css?v=73b03d41`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v59 | `0d8dc260` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0026 — 2026-09-30 18:10

Commit `1bb467e` — Lad en annonce, der ikke er lagt op af appen, blive tilknyttet  
App: `app.js?v=d52333fc` · `style.css?v=73b03d41`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v59 | `0d8dc260` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0025 — 2026-09-30 17:53

Commit `8c203a0` — Behold originalen, naar du beskaerer manuelt  
App: `app.js?v=b00a00ce` · `style.css?v=1594422e`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v59 | `0d8dc260` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0024 — 2026-09-30 17:48

Commit `e09de9e` — Lad kontrollen pege paa kraven i stedet for at gaette grader  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v59 | `0d8dc260` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0023 — 2026-09-30 17:45

Commit `5835ef5` — Giv hver bjaelke farven fra den side, den roerer  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v58 | `0fb3e2fc` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0022 — 2026-09-30 17:40

Commit `19efc66` — Lad rammen glide vaek fra rodet, naar den vokser  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v57 | `3cc05a88` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0021 — 2026-09-30 17:32

Commit `9ace926` — Lad rod i baggrunden ikke fritage fra prisen paa isolering  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v56 | `ca799876` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0020 — 2026-09-30 17:29

Commit `01923a5` — Isoler kun en hel vare, naar det koster lidt  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v55 | `a94d0e20` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0019 — 2026-09-30 17:20

Commit `60855fc` — Lad naerbilleder boeje formatet, og find baggrunden som flertal  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v54 | `51e175c9` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0018 — 2026-09-30 12:52

Commit `db7f9a7` — Lad naerbilleder tage af luften frem for at faa hvide bjaelker  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v53 | `0fae7439` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0017 — 2026-09-30 12:49

Commit `ccf458c` — Ret billedbehandlingen: staaende format, og fyld i baggrundens farve  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: analyze-draft

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v52 | `f90d5c69` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v50 | `51698b03` |

## udgivelse-0016 — 2026-09-30 12:30

Commit `072e3c8` — Gendan renderDetail, og synkroniser ogsaa den anden vej  
App: `app.js?v=f9220621` · `style.css?v=1594422e`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script ← | v50 | `51698b03` |

## udgivelse-0015 — 2026-09-30 12:19

Commit `5592a1b` — Synkroniser annoncens egne oplysninger tilbage til appen  
App: `app.js?v=3c97af90` · `style.css?v=a5a41887`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script ← | v49 | `0d5215b1` |

## udgivelse-0014 — 2026-09-30 12:04

Commit `04c6e0e` — Lad en vare komme tilbage fra 'afsendt', og lad et maerke tages af igen  
App: `app.js?v=6c24247c` · `style.css?v=9b4beb02`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v48 | `60249c2c` |

## udgivelse-0013 — 2026-09-30 11:42

Commit `00ff461` — Giv hvert produkt et loebenummer, en QR-kode og en etiket  
App: `app.js?v=ba676520` · `style.css?v=6b51f320`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v48 | `60249c2c` |

## udgivelse-0012 — 2026-09-30 11:00

Commit `faeec58` — Lad de afsendte annoncer aabne  
App: `app.js?v=83a3c7f0` · `style.css?v=01cc6ac7`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v48 | `60249c2c` |

## udgivelse-0011 — 2026-09-30 07:03

Commit `96ad4bc` — Lad prisvagtens begrundelse naevne den pris, der faktisk bliver sat  
App: `app.js?v=3d930e41` · `style.css?v=b43c799f`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script ← | v48 | `60249c2c` |

## udgivelse-0010 — 2026-09-30 06:58

Commit `4d5a630` — Byg prisvagten: hold oeje med det der ikke saelges, og saet prisen ned  
App: `app.js?v=3d930e41` · `style.css?v=b43c799f`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script ← | v47 | `2edc4b1e` |

## udgivelse-0009 — 2026-09-28 09:45

Commit `91ef356` — Faa opdaterings-banneret til at virke: sammenlign stempler, ikke ETag  
App: `app.js?v=e064d3fd` · `style.css?v=3bce8da2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send | v3 | `cce82c40` |
| push-subscribe | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v46 | `8fe8c9ac` |

## udgivelse-0008 — 2026-09-27 22:08

Commit `c744c31` — Byg web-push: sig til paa telefonen naar et udkast er klar  
App: `app.js?v=45992f6c` · `style.css?v=3bce8da2`  
Udrullet: analyze-draft, push-send, push-subscribe

| funktion | live | indhold |
|---|---|---|
| analyze-draft ← | v51 | `e68ee069` |
| dba-fill-script | v10 | `dca7af78` |
| push-send ← | v3 | `cce82c40` |
| push-subscribe ← | v3 | `989f990f` |
| reshopper-draft | v3 | `cdb3cb0a` |
| vinted-fill-script | v46 | `8fe8c9ac` |

## udgivelse-0007 — 2026-09-25 11:29

Commit `c2f1866` — Gor koeber-assistenten platform-bevidst  
App: `app.js?v=554a69e1` · `style.css?v=3bce8da2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v48 | `5fe7fff8` |
| dba-fill-script | v9 | `dca7af78` |
| reshopper-draft | v2 | `cdb3cb0a` |
| vinted-fill-script ← | v45 | `8fe8c9ac` |

## udgivelse-0006 — 2026-09-25 10:32

Commit `802a3b0` — Byg hjernen bag koeber-assistenten: svar og modbud  
App: `app.js?v=554a69e1` · `style.css?v=3bce8da2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v48 | `5fe7fff8` |
| dba-fill-script | v9 | `dca7af78` |
| reshopper-draft | v2 | `cdb3cb0a` |
| vinted-fill-script ← | v43 | `1a253012` |

## udgivelse-0005 — 2026-09-25 09:27

Commit `5662bb5` — Skriv Vinted-prisen i hele kroner  
App: `app.js?v=554a69e1` · `style.css?v=3bce8da2`  
Udrullet: vinted-fill-script

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v48 | `5fe7fff8` |
| dba-fill-script | v9 | `dca7af78` |
| reshopper-draft | v2 | `cdb3cb0a` |
| vinted-fill-script ← | v39 | `652c33b1` |

## udgivelse-0004 — 2026-09-25 09:12

Commit `22a9000` — Gor appen brugbar i Safari paa en Mac  
App: `app.js?v=554a69e1` · `style.css?v=3bce8da2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v48 | `5fe7fff8` |
| dba-fill-script | v9 | `dca7af78` |
| reshopper-draft | v2 | `cdb3cb0a` |
| vinted-fill-script | v38 | `d88d6182` |

## udgivelse-0003 — 2026-09-22 16:12

Commit `4611263` — Giv knapperne i en sektion luft, og laeg afstanden i systemet  
App: `app.js?v=8863fec1` · `style.css?v=3bce8da2`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v48 | `5fe7fff8` |
| dba-fill-script | v9 | `dca7af78` |
| reshopper-draft | v2 | `cdb3cb0a` |
| vinted-fill-script | v38 | `d88d6182` |

## udgivelse-0002 — 2026-09-21 14:24

Commit `16b434c` — Loft appen: musetilstande, maalbredde, skelet - og sort tekst i moerkt tema  
App: `app.js?v=8c34e060` · `style.css?v=09e32b6c`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v48 | `5fe7fff8` |
| dba-fill-script | v9 | `dca7af78` |
| reshopper-draft | v2 | `cdb3cb0a` |
| vinted-fill-script | v38 | `d88d6182` |

## udgivelse-0001 — 2026-09-21 14:03

Commit `291f980` — Giv udgivelserne historik, saa der altid er en vej tilbage  
App: `app.js?v=3ba9b506 · style.css?v=d02c611a`  
Udrullet: ingen funktioner (kun noteret)

| funktion | live | indhold |
|---|---|---|
| analyze-draft | v48 | `5fe7fff8` |
| dba-fill-script | v9 | `dca7af78` |
| reshopper-draft | v2 | `cdb3cb0a` |
| vinted-fill-script | v38 | `d88d6182` |
