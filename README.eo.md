# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senkonekte:** plene

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar estas hejma buĝeto, kiu funkcias loke, en unu HTML-dosiero, sen konto kaj sen sinkronigo. Ĝi tenas kontojn (kuranta konto, kontanta mono, karto, ŝparaĵoj), kategoriojn kun subkategorioj (defaŭlta rumana aro, redaktebla), transakciojn kun etikedoj kaj notoj, transigojn inter kontoj kaj sumojn en pluraj valutoj kun permane enigitaj kurzoj. Ĝi importas CSV-ekstraktojn per asistanto pri kolumna mapado, aplikas kategoriigajn regulojn, sekvas ripetiĝantajn transakciojn kaj monatajn buĝetojn, produktas raportojn (SVG-diagramoj) kaj enhavas ses kalkulilojn kun travideblaj formuloj. La datumoj estas sentemaj kaj restas en ĉi tiu retumilo; pasvorta ĉifrado de la konservita aro estas laŭvola.

![screenshot](screenshot.en.png)

**Reta aplikaĵo:** https://chiuta.github.io/apps/Gospodar/

## Kiel uzi

- **Komenco:** „Ŝargi ekzemplon” (pruvaj datumoj, kun ekzemplaj kurzoj, ne realaj) aŭ „Aldoni konton”. La baza valuto estas defaŭlte RON (Kontoj › Valutoj kaj kurzoj).
- **Transakcioj:** dato, tipo (elspezo/enspezo) kaj sumo (vi povas ankaŭ tajpi `-50` aŭ `+50`), priskribo, kategorio (aŭ „aŭtomate, laŭ reguloj”), konto, etikedoj, noto. Filtriloj (teksto, konto, kategorio, tipo, intervalo, etikedo), amasa elekto, CSV-eksporto. **Rapida aldono:** la klavo `n` (aŭ la butono) malfermas formularon, en kiu Enter konservas kaj vi restas por la sekva transakcio.
- **Transigoj:** inter du kontoj; se la valutoj malsamas, la envenanta sumo estas proponata laŭ la kurzo, kiun vi enigis, kaj vi povas korekti ĝin. Transigo ne kalkuliĝas en enspezoj/elspezoj.
- **CSV-importo:** vi elektas la dosieron (aŭ algluas la tekston) kaj la celan konton. La aplikaĵo detektas la apartigilon (`,` `;` tabo), la kodadon (UTF-8 / Windows-1250 per `TextDecoder`; vi povas ankaŭ altrudi Windows-1252, ISO-8859-2, UTF-16), la enkondukajn liniojn, la kaplinion, la nombran formon (`1.234,56` kontraŭ `1,234.56`) kaj la datan formon (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), poste divenas la mapadon. Vi konfirmas: daton, subskribitan sumon **aŭ** apartajn debeton/krediton, priskribon (ĝis du kolumnoj), saldon (nur konsekvenca kontrolo). La antaŭrigardo montras ĉiun linion kun ĝia stato (bone / eraro / duobligo) kaj kiom da linioj estos kategoriigitaj aŭtomate. Importoj povas esti malfaritaj laŭ aroj.
- **Importaj profiloj:** nomo + via mapado (kolumnoj laŭ kaplinia nomo aŭ pozicio, apartigilo, kodado, formoj). Profilo estas nur via propra agordo; **ĝi ne estas oficiala formato de iu ajn banko** kaj la aplikaĵo ne asertas la kontraŭon.
- **Duobligoj:** la ŝlosilo estas dato + sumo + normaligita priskribo (sen supersignoj kaj majuskloj, sen signoj). Legitimaj identaj linioj en la sama tago (ekz. du egalaj elprenoj) estas kalkulataj: en reimportado, linio estas duobligo nur se jam ekzistas tiom da kopioj.
- **Kategoriigaj reguloj:** „enhavas” (terminoj apartigitaj per `;`, senatentaj al supersignoj) aŭ regula esprimo, plus sumo inter (absoluta valoro), tipo, konto, asignita kategorio kaj aldonitaj etikedoj. La unua kongrua regulo venkas; la ordo ŝanĝiĝas per ↑ ↓. Ili estas aplikataj en importado, en rapida aldono kaj laŭpete (al nekategoriigitaj aŭ al ĉiuj), kun antaŭrigardo de la efiko kaj malfaro.
- **Ripetiĝantaj:** lupago, salajro, abonoj (ĉiutage/ĉiusemajne/ĉiumonate/ĉiujare, intervalo, fino, paŭzo). Pagendaj eroj **ne estas registrataj aŭtomate**: unu klako registras ilin. La projekcio por la sekva monato montras la pagendajn erojn kaj la projektitan netan rezulton.
- **Buĝetoj:** monata limo por kategorio (la buĝeto de ĉefa kategorio inkluzivas ĝiajn subkategoriojn), progresbreto, statusa teksto (ene de limo / proksima al limo ≥ 80% / superita) kaj listo de avertoj.
- **Raportoj:** elspezoj laŭ kategorio, monata tendenco (12 monatoj), kasfluo kun la tuta saldo je monatfino, ĉefaj komercistoj, komparo monato-al-monato, saldo laŭ konto; ĉiu diagramo havas titolon, priskribon kaj tabelon. **Presi monatan raporton** (presa CSS).
- **Kalkuliloj:** pruntopago (anuitataj kaj egalaj kapitalaj partopagoj, diagramo kaj plena amortiza tabelo), kunmetita interezo kun monataj deponoj, ŝpar-celo, inflacia ĝustigo (la procenton vi enigas), TVA (aldoni/forigi, la procenton vi enigas), valuta konverto (la kurzon vi enigas). Ĉiu montras la formulojn, la paŝojn kun viaj valoroj, la supozojn kaj la averton, ke la rezultoj estas indikaj.
- **Agordoj:** lingvo, etoso, `.fff.json` eksporto/importo (neĉifrita aŭ pasvorte ĉifrita), CSV-eksporto, ĉifrado, aŭtomata ŝlosado, „Forigi ĉion”.

## Rezerva kopio kaj importaj ŝablonoj (2.1.0)

- **Memorigilo.** La aplikaĵo ne funkcias en la fono: la memorigilo aperas nur kiam vi malfermas ĝin, se pasis tiom da tagoj kaj estas novaj ŝanĝoj. „Registrita” signifas nur, ke vi elŝutis la dosieron el ĉi tiu retumilo; la aplikaĵo ne povas kontroli, kie vi konservis ĝin.
- **Parametroj de la ĉifrita rezerva kopio.** La ĉifrita rezerva kopio uzas 256-bitan AES-GCM, kun ŝlosilo derivita el la pasvorto per PBKDF2-SHA256 (600 000 ripetoj), hazarda 16-bajta salo kaj nova 12-bajta IV por ĉiu eksporto; la formato estas fff-bundle-enc. Ĝi dependas de la Web Crypto de la retumilo kaj ne estis kontrolita de triaj partoj. La pasvorto ne estas konservata kaj ne povas esti reakirita.
- **Startaj ŝablonoj por CSV-importo.** La ŝablonoj estas deirpunktoj, ne oficialaj formatoj. Revolut: la kolumnoj estas tiuj publike dokumentitaj de triaj partoj (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), kun datoj kiel 2025-09-04 08:04:10 kaj decimala punkto; kontrolu ilin kontraŭ via propra eksporto (se la kaplinioj estas en alia lingvo, oni uzas la kolumnan ordon). La kolumnoj Fee kaj State estas mapitaj, sed la opcioj „preterpasi liniojn, kies stato ne estas COMPLETED” kaj „subtrahi la kotizon de la sumo” estas defaŭlte malŝaltitaj (vidu la noton sub la mapado). BT, BCR, ING: ni ne havas kontrolitan publikan specifon; la ŝablono aplikas nur kutimajn rumanajn agordojn (nombro 1.234,56 kaj detekto de kaplinio, dato kaj apartigilo), kaj vi konfirmas la mapadon kaj konservas vian propran profilon.
- **Kotizo (laŭvola) / Stato/statuso (laŭvola) (2.2.0).** Ambaŭ opcioj estas defaŭlte malŝaltitaj kaj neniam aplikiĝas memstare: ni ne povas kontroli, ĉu la sumo en la dosiero jam inkluzivas la kotizon, nek kiel la statoj estas nomitaj en la lingvo de via eksporto. Uzu la „saldan kontrolon” en la antaŭrigardo: se la nombro de malakordoj malpliiĝas post ŝaltado de opcio, tiu interpreto taŭgas por via dosiero.

## Kion ĝi NE faras, kaj ĝiaj limoj

- **Ĝi donas neniun financan, investan aŭ impostan konsilon.** La kalkuliloj estas indikaj kaj montras siajn supozojn; ili ne kalkulas APR/APRC kaj ne inkluzivas kotizojn, asekuron aŭ impostojn.
- **Ĝi ne elŝutas valutajn kurzojn** kaj nenion sinkronigas. La kurzoj estas tiuj, kiujn vi enigis; raportoj kaj sumoj konvertas laŭ la *aktualaj* kurzoj en la tabelo, ne la historiaj. Transakcioj en valutoj sen enigita kurzo estas ekskluditaj el la sumoj, kun averto.
- Enspezo/elspezo estas determinata de la naturo de la kategorio (por nekategoriigitaj, de la signo); repagoj en elspeza kategorio malpliigas la elspezon de tiu kategorio. Transigoj estas ekskluditaj.
- Sumoj estas entjeroj en subunuoj (cendoj), kun `BigInt` por produtoj kaj konvertoj; rondigo estas „half up” kaj okazas nur unufoje por operacio (por pruntoj/interezoj, en ĉiu periodo, kiel montrate). Valutoj kun alia precizeco ol 2 decimaloj estas konataj nur por JPY, KRW (0) kaj BHD, KWD (3).
- Datformoj kun monatnomoj skribitaj per literoj ne estas rekonataj en importado. CSV kun pluraj kontoj aŭ valutoj en unu dosiero estas importata en unu elektitan konton.
- Regulaj esprimoj estas filtrataj: retroreferencoj, lookahead/lookbehind, ripetataj grupoj enhavantaj ripetojn aŭ alternativojn (ekz. `(a+)+`) kaj esprimoj pli longaj ol 200 signoj estas rifuzataj; poste ĉiu esprimo estas testata en Worker kun limo de 300 ms. Kiam aplikata, la kalkulo havas buĝeton de 3 s kaj haltas kun averto. La heŭristiko povas ankaŭ rifuzi sendanĝerajn esprimojn de la formo `(foo|bar)+`; vi povas reskribi ilin kiel `(?:…)` sen ripeto aŭ per pluraj reguloj.
- La ĉefaj komercistoj estas grupigataj heŭristike laŭ la unuaj vortoj de la priskribo: proksimume.
- La konservejo estas `localStorage` (limo de kelkaj MB; 20 000 transakcioj okupas ≈ 1,6 MB). Se la spaco elĉerpiĝas aŭ la konservado estas blokita, la aplikaĵo videble avertas, ke la plej lastaj ŝanĝoj ne estis konservitaj. Forigo de la retejaj datumoj aŭ perdita pasvorto signifas perditajn datumojn: konservu eksportojn.
- Importo de `.fff.json` anstataŭigas la nunan aron (ĝi ne kunfandas ĝin).

## Privateco

Ĝi funkcias loke kaj nenion sendas. Ne ekzistas analizado, kuketoj aŭ retaj petoj (`connect-src 'none'`). La datumoj estas konservataj en `localStorage` sub la prefikso `fff.gospodar.`: `data` (la datumaro, en klara teksto, aŭ foresta se ĉifrita), `enc` (la ĉifrita aro), `lang`, `theme`, `backup`.

**Laŭvola ĉifrado:** la konservita aro estas ĉifrata per 256-bita AES-GCM (Web Crypto); la ŝlosilo estas derivata el la pasvorto per PBKDF2-SHA256 kun 600 000 ripetoj (≥ 310 000), hazarda 16-bajta salo kaj nova IV ĉe ĉiu konservo. La pasvorto ne estas konservata. Ĉe aktivigo, la klarteksta kopio estas forigata el la retumilo. **Se vi perdas la pasvorton, la ĉifritaj datumoj perdiĝas porĉiame; ne ekzistas reakiro.** Neĉifritaj datumoj tamen troviĝos en la memoro de la paĝo dum la aplikaĵo estas malŝlosita; ŝlosado (permana aŭ aŭtomata) forigas ilin el la paĝo. Neĉifritaj `.fff.json` eksportoj enhavas ĉion, kion vi enigis; ekzistas ankaŭ pasvorte ĉifrita eksporto.

## Formatoj

- **Importo:** CSV/TSV/teksto, UTF-8 (kun aŭ sen BOM), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; citilaj kampoj (inkluzive de `""` kaj linisaltoj ene de kampo), finiloj CRLF aŭ LF.
- **Eksporto:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; norma stilo `,` kaj `.` aŭ regiona Excel `;` kaj `,`; valoroj, kiuj povus esti konfuzitaj kun formuloj, ricevas apostrofon antaŭe) kaj `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  La ĉifrita varianto: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, kie la klara teksto estas la tuta supra pako.

## Teknike

- Unu sola `index.html` (enigita HTML, CSS kaj JS), sen bibliotekoj, sen `eval`, sen enigitaj traktiloj. CSP: la norma formulo de la katalogo (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), sen devioj. `worker-src blob:` servas la tempolimigan testadon de regulaj esprimoj (Worker el Blob) kaj loke generitajn elŝutojn; `style-src 'unsafe-inline'` servas la larĝojn de la progresbretoj.
- La kalkuloj de pruntoj/interezoj uzas 40-ciferan fiksvirgulan aritmetikon per `BigInt`; anuitato = P·r·(1+r)ⁿ/((1+r)ⁿ−1), kun la monata intereso rondigita en ĉiu periodo kaj la lasta partopago alĝustigita.
- Kompaktaj konservaj reguloj: transakcioj estas konservataj kiel tabeloj, tiel ke 20 000 linioj komforte enkapas en `localStorage`.
- Testoj: `node tests/test.mjs` (Playwright, Chromium, reto blokita). Kovro: precizaj kalkuloj (pruntopartoj, kunmetita intereso, celo, inflacio, TVA kaj valutaj kurzoj komparitaj kun sendependa orakolo skribita en Python per precizaj frakcioj (`fractions`), `tests/gen_oracle.py` → `tests/oracle.json`), realismaj CSV-importoj skribitaj en la testo (supersignoj, enkonduko, debeto/krediko, UTF-8/BOM, tabo, Windows-1250, malsamaj nombraj kaj datformoj, malvalidaj linioj), duobligoj kaj malfaro de importo, profiloj, reguloj (inkluzive de rifuzitaj danĝeraj esprimoj), multvalutaj kaj transigoj, rapida aldono per klavaro, buĝetoj, ripetiĝantaj (mallongaj monatoj, superjaro), raportoj kaj presado, ĉifrado/malĉifrado (nenio en klara teksto en `localStorage`, malĝusta pasvorto, ŝanĝo, malŝalto), eksporto/importo, 20 000 transakcioj, 8 lingvoj, axe-core 0 malobservoj (inkluzive de dialogoj, hela kaj malhela etoso), neniu superfluo ĉe 360×740 kaj 1280×800, klavaro, `prefers-reduced-motion`.

## Triaj partoj

Ĝi enhavas neniun triaparta kodon. Playwright kaj axe-core estas uzataj en la testoj (axe-core injektita nur en la testoj).

## Tradukoj

La rumana estas la referenca lingvo. La angla estis verkita kune kun la rumana, sed ne estis kontrolita de denaska parolanto; **la franca, itala, hispana, portugala, hungara kaj germana estas maŝintradukoj, ne kontrolitaj de denaskaj parolantoj.** Korektoj estas bonvenaj. La defaŭltaj kategorioj kaj la pruvaj datumoj restas en la rumana (ili estas datumoj, redakteblaj).

## Licenco

MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Historio

- 2.2.0 — 2026-10-27: CSV-importo: laŭvolaj kolumnoj „Fee” (subtrahata de la sumo) kaj „State” (filtrilo), defaŭlte malŝaltitaj; la Revolut-ŝablono mapas ilin, sed ne ŝaltas ilin.
- 2.1.0 — 2026-10-27: memorigilo pri rezerva kopio, dokumentitaj parametroj de la ĉifrita rezerva kopio, startaj ŝablonoj por importo (Revolut; BT, BCR, ING markitaj „formato kontrolenda”).
- 2.0.0 — 2026-10-26: kategoriigaj reguloj lernitaj el la historio kaj monat-post-monata saldoprognozo.
- 1.0.0 — 2026-10-14: unua eldono.
