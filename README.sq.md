# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar është një buxhet familjar që funksionon në mënyrë lokale, në një skedar të vetëm HTML, pa llogari dhe pa sinkronizim. Mban llogari (llogari rrjedhëse, para në dorë, kartë, kursime), kategori me nënkategori (një set rumun i paracaktuar, i redaktueshëm), transaksione me etiketa dhe shënime, transferta mes llogarive dhe shuma në disa monedha me kurse këmbimi të futura me dorë. Importon kallëzime CSV përmes një ndihmësi për përputhjen e kolonave, zbaton rregulla kategorizimi, ndjek transaksionet periodike dhe buxhetet mujore, prodhon raporte (grafikë SVG) dhe përfshin gjashtë kalkulatorë me formula transparente. Të dhënat janë të ndjeshme dhe mbeten në këtë shfletues; enkriptimi i setit të ruajtur me fjalëkalim është opsional.

![screenshot](screenshot.en.png)

**Aplikacioni në internet:** https://chiuta.github.io/apps/Gospodar/

## Si përdoret

- **Fillimi:** „Ngarko shembullin” (të dhëna demonstruese, me kurse shembull, jo të vërteta) ose „Shto llogari”. Monedha bazë është RON si parazgjedhje (Llogaritë › Monedhat dhe kurset).
- **Transaksionet:** data, lloji (shpenzim/të ardhura) dhe shuma (mund të shkruani edhe `-50` ose `+50`), përshkrimi, kategoria (ose „automatike, sipas rregullave”), llogaria, etiketat, shënimi. Filtra (tekst, llogari, kategori, lloj, interval, etiketë), përzgjedhje në grup, eksport CSV. **Shtim i shpejtë:** tasti `n` (ose butoni) hap një formular ku Enter ruan dhe ju qëndroni për transaksionin tjetër.
- **Transfertat:** mes dy llogarive; nëse monedhat ndryshojnë, shuma hyrëse propozohet nga kursi i këmbimit që keni futur dhe mund ta korrigjoni. Një transfertë nuk llogaritet te të ardhurat/shpenzimet.
- **Importi CSV:** zgjidhni skedarin (ose ngjitni tekstin) dhe llogarinë e synuar. Aplikacioni zbulon ndarësin (`,` `;` tab), kodimin (UTF-8 / Windows-1250 përmes `TextDecoder`; mund të detyroni edhe Windows-1252, ISO-8859-2, UTF-16), rreshtat hyrës, kokën, formatin e numrit (`1.234,56` kundrejt `1,234.56`) dhe formatin e datës (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), pastaj hamendëson përputhjen. Ju konfirmoni: datën, shumën me shenjë **ose** debi/kredi të ndara, përshkrimin (deri në dy kolona), gjendjen (vetëm kontroll përputhshmërie). Paraqitja paraprake tregon çdo rresht me statusin e tij (OK / gabim / dublikatë) dhe sa rreshta do të kategorizohen automatikisht. Importet mund të zhbëhen sipas grupeve.
- **Profilet e importit:** emri + përputhja juaj (kolonat sipas emrit të kokës ose pozicionit, ndarësi, kodimi, formatet). Një profil është thjesht cilësimi juaj; **nuk është format zyrtar i asnjë banke** dhe aplikacioni nuk pretendon të kundërtën.
- **Dublikatat:** çelësi është data + shuma + përshkrimi i normalizuar (pa diakritikë dhe shkronja të mëdha, pa shenja). Rreshtat e ligjshëm identikë brenda së njëjtës ditë (p.sh. dy tërheqje të barabarta) numërohen: në riimportim, një rresht është dublikatë vetëm nëse ekzistojnë tashmë aq kopje.
- **Rregullat e kategorizimit:** „përmban” (terma të ndarë me `;`, pa ndjeshmëri ndaj diakritikëve) ose shprehje e rregullt, plus shuma mes (vlerë absolute), lloji, llogaria, kategoria e caktuar dhe etiketat e shtuara. Fiton rregulli i parë që përputhet; renditja ndryshohet me ↑ ↓. Zbatohen gjatë importit, gjatë shtimit të shpejtë dhe sipas kërkesës (te të pakategorizuarat ose te të gjitha), me paraqitje paraprake të efektit dhe zhbërje.
- **Periodike:** qira, rrogë, abonime (çdo ditë/javë/muaj/vit, interval, fund, pauzë). Zërat e maturuar **nuk regjistrohen automatikisht**: një klikim i regjistron. Parashikimi për muajin e ardhshëm tregon zërat e maturuar dhe rezultatin neto të parashikuar.
- **Buxhetet:** kufi mujor për kategori (buxheti i një kategorie kryesore përfshin nënkategoritë e saj), shirit përparimi, tekst statusi (brenda kufirit / afër kufirit ≥ 80% / i tejkaluar) dhe një listë paralajmërimesh.
- **Raportet:** shpenzimet sipas kategorisë, trendi mujor (12 muaj), rrjedha e parasë me bilancin total në fund të muajit, tregtarët kryesorë, krahasimi muaj pas muaji, bilanci për llogari; çdo grafik ka titull, përshkrim dhe tabelë. **Printo raportin mujor** (CSS për printim).
- **Kalkulatorët:** kësti i kredisë (këste anuitete dhe këste me principal të barabartë, grafik dhe plani i plotë i amortizimit), interes i përbërë me depozita mujore, objektivi i kursimit, rregullim për inflacionin (normën e futni ju), TVSH (shto/hiq, norma e futur nga ju), konvertim monedhe (kursin e futni ju). Secili tregon formulat, hapat me vlerat tuaja, supozimet dhe paralajmërimin se rezultatet janë orientuese.
- **Cilësimet:** gjuha, tema, eksport/import `.fff.json` (i pakriptuar ose i kriptuar me fjalëkalim), eksport CSV, enkriptimi, kyçja automatike, „Fshi gjithçka”.

## Kopje rezervë dhe shabllone importi (2.1.0)

- **Kujtesa.** Aplikacioni nuk funksionon në sfond: kujtesa shfaqet vetëm kur e hapni, nëse kanë kaluar aq ditë dhe ka ndryshime të reja. „Regjistruar” do të thotë vetëm se e keni shkarkuar skedarin nga ky shfletues; aplikacioni nuk mund të kontrollojë ku e keni ruajtur.
- **Parametrat e kopjes rezervë të enkriptuar.** Kopja rezervë e enkriptuar përdor AES-GCM 256-bit, me çelës të derivuar nga fjalëkalimi përmes PBKDF2-SHA256 (600 000 përsëritje), kripë të rastësishme 16-bajtëshe dhe IV të ri 12-bajtësh për çdo eksport; formati është fff-bundle-enc. Mbështetet te Web Crypto i shfletuesit dhe nuk është audituar nga palë të treta. Fjalëkalimi nuk ruhet dhe nuk mund të rikuperohet.
- **Shabllone fillestare për importin CSV.** Shabllonet janë pika nisjeje, jo formate zyrtare. Revolut: kolonat janë ato të dokumentuara publikisht nga palë të treta (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), me data si 2025-09-04 08:04:10 dhe pikë dhjetore; kontrolloni ato me eksportin tuaj (nëse kokat janë në një gjuhë tjetër, përdoret renditja e kolonave). Kolonat Fee dhe State janë të përputhura, por opsionet „kapërce rreshtat gjendja e të cilëve nuk është COMPLETED” dhe „zbrit tarifën nga shuma” janë të çaktivizuara si parazgjedhje (shihni shënimin nën përputhjen). BT, BCR, ING: nuk kemi specifikim publik të verifikuar; shablloni zbaton vetëm cilësimet e zakonshme rumune (numri 1.234,56 dhe zbulimi i kokës, datës dhe ndarësit), ndërsa ju konfirmoni përputhjen dhe ruani profilin tuaj.
- **Tarifa (opsionale) / Gjendja/statusi (opsionale) (2.2.0).** Të dyja opsionet janë të çaktivizuara si parazgjedhje dhe nuk zbatohen kurrë vetë: nuk mund të verifikojmë nëse shuma në skedar përfshin tashmë tarifën, as si emërtohen gjendjet në gjuhën e eksportit tuaj. Përdorni „kontrollin e bilancit” në paraqitjen paraprake: nëse numri i mospërputhjeve bie pasi të shënoni një opsion, ky interpretim i përshtatet skedarit tuaj.

## Çfarë NUK bën dhe kufizimet e tij

- **Nuk jep këshilla financiare, investimi ose tatimore.** Kalkulatorët janë orientues dhe shfaqin supozimet e tyre; nuk llogarisin APR/APRC dhe nuk përfshijnë tarifa, sigurime ose tatime.
- **Nuk shkarkon kurse këmbimi** dhe nuk sinkronizon asgjë. Kurset janë ato që keni futur; raportet dhe totalet konvertojnë me kurset *aktuale* në tabelë, jo me ato historike. Transaksionet në monedha pa kurs të futur përjashtohen nga totalet, me një paralajmërim.
- Të ardhurat/shpenzimet përcaktohen nga natyra e kategorisë (për të pakategorizuarat, nga shenja); kthimet brenda një kategorie shpenzimesh ulin shpenzimin e asaj kategorie. Transfertat përjashtohen.
- Shumat janë numra të plotë në nënnjësi (cent), me `BigInt` për prodhimet dhe konvertimet; rrumbullakimi është „half up” dhe bëhet vetëm një herë për veprim (për kreditë/interesat, në çdo periudhë, siç shfaqet). Monedhat me saktësi tjetër nga 2 shifra dhjetore njihen vetëm për JPY, KRW (0) dhe BHD, KWD (3).
- Formatet e datave me emra muajsh me shkronja nuk njihen gjatë importit. Një CSV me disa llogari ose monedha në një skedar importohet në një llogari të vetme të zgjedhur.
- Shprehjet e rregullta filtrohen: referencat prapa, lookahead/lookbehind, grupet e përsëritura që përmbajnë përsëritje ose alternativa (p.sh. `(a+)+`) dhe shprehjet mbi 200 karaktere refuzohen; pastaj çdo shprehje testohet në një Worker me kufi 300 ms. Kur zbatohet, llogaritja ka një buxhet 3 s dhe ndalet me një paralajmërim. Heuristika mund të refuzojë edhe shprehje të padëmshme të formës `(foo|bar)+`; mund t'i rishkruani si `(?:…)` pa përsëritje ose me disa rregulla.
- Tregtarët kryesorë grupohen heuristikisht sipas fjalëve të para të përshkrimit: afërsisht.
- Ruajtja është `localStorage` (kufi disa MB; 20 000 transaksione zënë ≈ 1,6 MB). Nëse mbaron hapësira ose ruajtja është e bllokuar, aplikacioni paralajmëron dukshëm se ndryshimet e fundit nuk u ruajtën. Pastrimi i të dhënave të sajtit ose humbja e fjalëkalimit do të thotë humbje të dhënash: ruani eksportet.
- Importimi i një `.fff.json` zëvendëson setin aktual (nuk e bashkon).

## Privatësia

Funksionon lokalisht dhe nuk dërgon asgjë. Nuk ka analitikë, cookies ose kërkesa rrjeti (`connect-src 'none'`). Të dhënat ruhen në `localStorage` me prefiksin `fff.gospodar.`: `data` (bashkësia e të dhënave, me tekst të qartë, ose mungon nëse është e enkriptuar), `enc` (seti i enkriptuar), `lang`, `theme`, `backup`.

**Enkriptim opsional:** seti i ruajtur enkriptohet me AES-GCM 256-bit (Web Crypto); çelësi derivohet nga fjalëkalimi përmes PBKDF2-SHA256 me 600 000 përsëritje (≥ 310 000), kripë të rastësishme 16-bajtëshe dhe IV të ri në çdo ruajtje. Fjalëkalimi nuk ruhet. Në aktivizim, kopja me tekst të qartë fshihet nga shfletuesi. **Nëse humbni fjalëkalimin, të dhënat e enkriptuara humbin përgjithmonë; nuk ka rikuperim.** Të dhënat e pa-enkriptuara megjithatë do të jenë në kujtesën e faqes sa kohë aplikacioni është i shkyçur; kyçja (manuale ose automatike) i heq nga faqja. Eksportet `.fff.json` të pakriptuara përmbajnë gjithçka që keni futur; ekziston edhe eksport i enkriptuar me fjalëkalim.

## Formatet

- **Import:** CSV/TSV/tekst, UTF-8 (me ose pa BOM), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; fusha me thonjëza (përfshirë `""` dhe ndarje rreshtash brenda një fushe), mbyllës CRLF ose LF.
- **Eksport:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; stil standard `,` dhe `.` ose Excel rajonal `;` dhe `,`; vlerat që mund të ngatërrohen me formula parashtesohen me apostrof) dhe `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Varianti i enkriptuar: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, ku teksti i qartë është i gjithë paketa e mësipërme.

## Teknike

- Një `index.html` i vetëm (HTML, CSS dhe JS të brendshëm), pa biblioteka, pa `eval`, pa trajtues të brendshëm. CSP: formula standarde e katalogut (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), pa shmangie. `worker-src blob:` shërben për testin e kohës së shprehjeve të rregullta (Worker nga një Blob) dhe shkarkimet e gjeneruara lokalisht; `style-src 'unsafe-inline'` shërben për gjerësitë e shiritave të përparimit.
- Llogaritjet e kredisë/interesit përdorin aritmetikë me presje fikse 40-shifrore me `BigInt`; anuiteti = P·r·(1+r)ⁿ/((1+r)ⁿ−1), me interesin mujor të rrumbullakosur në çdo periudhë dhe këstin e fundit të rregulluar.
- Rregulla kompakte ruajtjeje: transaksionet ruhen si vargje, në mënyrë që 20 000 rreshta të qëndrojnë rehat në `localStorage`.
- Teste: `node tests/test.mjs` (Playwright, Chromium, rrjeti i bllokuar). Mbulimi: llogaritje të sakta (këstet e kredisë, interesi i përbërë, objektivi, inflacioni, TVSH dhe kurset FX krahasuar me një orakull të pavarur të shkruar në Python me thyesa të sakta (`fractions`), `tests/gen_oracle.py` → `tests/oracle.json`), importe CSV realiste të shkruara në test (diakritikë, hyrje, debi/kredi, UTF-8/BOM, tab, Windows-1250, formate të ndryshme numrash dhe datash, rreshta të pavlefshëm), dublikata dhe zhbërje importi, profile, rregulla (përfshirë shprehje të rrezikshme të refuzuara), shumë monedha dhe transferta, shtim i shpejtë nga tastiera, buxhete, periodike (muaj të shkurtër, vit i brishtë), raporte dhe printim, enkriptim/dekriptim (asgjë me tekst të qartë në `localStorage`, fjalëkalim i gabuar, ndryshim, çaktivizim), eksport/import, 20 000 transaksione, 8 gjuhë, axe-core 0 shkelje (përfshirë dialogët, temën e çelët dhe të errët), pa tejkalim në 360×740 dhe 1280×800, tastierë, `prefers-reduced-motion`.

## Palë të treta

Nuk përmban kod të palëve të treta. Playwright dhe axe-core përdoren në teste (axe-core injektohet vetëm në teste).

## Përkthimet

Rumanishtja është gjuha referuese. Anglishtja u shkrua së bashku me rumanishten, por nuk është verifikuar nga një folës amtar; **frëngjishtja, italishtja, spanjishtja, portugalishtja, hungarishtja dhe gjermanishtja janë përkthime automatike, të paverifikuara nga folës amtarë.** Korrigjimet mirëpriten. Kategoritë e paracaktuara dhe të dhënat demonstruese mbeten në rumanisht (janë të dhëna, të redaktueshme).

## Licenca

MIT — shihni skedarin `LICENSE` në rrënjën e repozitorit.

## Historiku

- 2.2.0 — 2026-10-27: importi CSV: kolona opsionale „Fee” (zbritet nga shuma) dhe „State” (filtër), të çaktivizuara si parazgjedhje; shablloni Revolut i përputh, por nuk i aktivizon.
- 2.1.0 — 2026-10-27: kujtesa e kopjes rezervë, parametrat e dokumentuar të kopjes rezervë të enkriptuar, shabllone fillestare për import (Revolut; BT, BCR, ING të shënuara „format për t'u verifikuar”).
- 2.0.0 — 2026-10-26: rregulla kategorizimi të mësuara nga historiku dhe parashikim i bilancit muaj pas muaji.
- 1.0.0 — 2026-10-14: botimi i parë.
