# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar est ratio domestica sumptuum, quae localiter in uno fasciculo HTML operatur, sine ratione usoris et sine synchronizatione. Servat rationes (rationem currentem, pecuniam praesentem, tabellam argentariam, pecuniam depositam), categorias cum subcategoriis (copiam Romanicam praeformatam, quae mutari potest), transactiones cum etiquetis et notis, translationes inter rationes, et summas in pluribus monetis cum cambiis manu inscriptis. Importat extracta CSV per magum ordinationis columnarum, regulas categorizandi adhibet, transactiones recurrentes et rationes mensuales sequitur, relationes (diagrammata SVG) gignit, et sex calculatoria cum formulis perspicuis continet. Data sensibilia sunt et in hoc navigatro manent; cryptatio copiae servatae per tesseram optionalis est.

![screenshot](screenshot.en.png)

**Applicatio viva:** https://chiuta.github.io/apps/Gospodar/

## Quomodo utaris

- **Initium:** «Load example» (data demonstrativa, cum cambiis exempli gratia, non veris) aut «Add account». Moneta fundamentalis est RON per defaltam (Accounts › Currencies and rates).
- **Transactiones:** dies, genus (sumptus/reditus) et summa (etiam `-50` vel `+50` scribere potes), descriptio, categoria (aut «automatic, by rules»), ratio, etiquetae, nota. Filtra (textus, ratio, categoria, genus, intervallum, etiquetum), selectio multiplex, exportatio CSV. **Additio celeris:** clavis `n` (aut bottonus) formam aperit in qua Enter servat et ad transactionem proximam manes.
- **Translationes:** inter duas rationes; si monetae differunt, summa accepta ex cambio a te inscripto proponitur et corrigi potest. Translatio in reditus/sumptus non computatur.
- **Importatio CSV:** fasciculum eligis (aut textum inseris) et rationem destinatam. Applicatio separatorem deprehendit (`,` `;` tabulator), codicem litterarum (UTF-8 / Windows-1250 per `TextDecoder`; etiam Windows-1252, ISO-8859-2, UTF-16 cogere potes), lineas praeambuli, capitulum, formam numerorum (`1.234,56` contra `1,234.56`) et formam dierum (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), deinde ordinationem coniectat. Tu confirmas: diem, summam cum signo **aut** debitum/creditum separata, descriptionem (usque ad duas columnas), residuum (solum ad examen congruentiae). Praevisio unamquamque lineam cum statu suo ostendit (OK / error / duplicatum) et quot lineae sponte categorizabuntur. Importationes per massam retractari possunt.
- **Profila importationis:** nomen + tua ordinatio (columnae secundum nomen capituli aut locum, separator, codex litterarum, formae). Profilum nihil nisi tua propria configuratio est; **non est forma officialis ullius argentariae** et applicatio id non affirmat.
- **Duplicata:** clavis est dies + summa + descriptio normalizata (sine diacriticis et maiusculis, sine signis). Lineae legitimae identicae eodem die (e.g. duae extractiones aequales) numerantur: in reimportatione linea duplicatum est solum si tot exemplaria iam exstant.
- **Regulae categorizandi:** «contains» (termini per `;` separati, diacriticis neglectis) aut expressio regularis, praeterea summa inter (valor absolutus), genus, ratio, categoria assignata et etiquetae additae. Prima regula quae congruit vincit; ordo per ↑ ↓ mutatur. Adhibentur in importatione, in additione celeri et ad petitionem (ad non categorizata aut ad omnia), cum praevisione effectus et retractatione.
- **Recurrentia:** locatio, salarium, subscriptiones (cotidie/hebdomadatim/mensatim/annuatim, intervallum, terminus, intermissio). Res debitae **non sponte inscribuntur**: uno ictu inscribuntur. Proiectio mensis proximi res debitas et residuum proiectum ostendit.
- **Rationes sumptuum (budgets):** limes mensualis pro categoria (ratio categoriae principalis subcategorias suas includit), vectis progressus, textus status (intra limitem / prope limitem ≥ 80% / excessus) et index admonitionum.
- **Relationes:** sumptus per categorias, tendentia mensualis (12 menses), fluxus pecuniae cum residuo totali fine mensis, mercatores praecipui, comparatio mensis cum mense, residuum per rationem; unumquodque diagramma titulum, descriptionem et tabulam habet. **Impressio relationis mensualis** (CSS impressionis).
- **Calculatoria:** solutio mutui (annuitas et rationes aequales capitalis, diagramma et tabula amortizationis plena), usura composita cum depositis mensualibus, finis parsimoniae, correctio inflationis (tu normam inscribis), TVA (addere/demere, norma a te inscripta), conversio monetae (tu cambium inscribis). Unumquodque formulas, gradus cum valoribus tuis, praesuppositiones et admonitionem ostendit eventus indicativos esse.
- **Optiones:** lingua, thema, exportatio/importatio `.fff.json` (non cryptata aut tessera cryptata), exportatio CSV, cryptatio, claudere sponte, «Delete all».

## Copia subsidiaria et exemplaria importationis (2.1.0)

- **Monitio.** Applicatio in tergo non operatur: monitio solum apparet cum eam aperis, si tot dies transierunt et mutationes novae exstant. «Recorded» solum significat te fasciculum ex hoc navigatro deposuisse; applicatio verificare non potest ubi eum servaveris.
- **Parametri copiae subsidiariae cryptatae.** Copia cryptata AES-GCM 256 bitorum utitur, cum clave ex tessera derivata per PBKDF2-SHA256 (600 000 iterationes), sale fortuito 16 octetorum et IV recenti 12 octetorum pro unaquaque exportatione; forma est fff-bundle-enc. Nititur Web Crypto navigatri et a tertiis non auditum est. Tessera non servatur et recuperari non potest.
- **Exemplaria initialia pro importatione CSV.** Exemplaria sunt puncta initii, non formae officiales. Revolut: columnae sunt eae quae publice a tertiis documentatae sunt (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), cum diebus ut 2025-09-04 08:04:10 et puncto decimali; eas cum exportatione tua compara (si capitula in alia lingua sunt, ordo columnarum adhibetur). Columnae Fee et State assignantur, sed optiones «skip rows whose state is not COMPLETED» et «subtract the fee from the amount» per defaltam inactivae sunt (vide notam sub ordinatione). BT, BCR, ING: specificationem publicam verificatam non habemus; exemplar solum configurationes Romanicas usitatas adhibet (numerus 1.234,56 et deprehensio capituli, diei et separatoris), et tu ordinationem confirmas et profilum tuum servas.
- **Fee (optional) / State/status (optional) (2.2.0).** Ambae optiones per defaltam inactivae sunt et numquam sponte adhibentur: verificare non possumus utrum summa in fasciculo mercedem iam includat, nec quomodo status in lingua exportationis tuae nominentur. Utere «balance check» in praevisione: si numerus discrepantiarum minuitur postquam optionem notasti, ea interpretatio fasciculo tuo convenit.

## Quid NON facit, et limites eius

- **Nullum consilium financiale, collocationis aut fiscale praebet.** Calculatoria indicativa sunt et praesuppositiones suas ostendunt; APR/APRC non computant et mercedes, assecurationes aut tributa non includunt.
- **Cambia non descendit** et nihil synchronizat. Cambia sunt ea quae inscripsisti; relationes et summae secundum cambia *currentia* in tabula convertuntur, non historica. Transactiones in monetis sine cambio inscripto e summis excluduntur, cum admonitione.
- Reditus/sumptus ex natura categoriae determinatur (non categorizata, ex signo); refusiones intra categoriam sumptus sumptum eius categoriae minuunt. Translationes excluduntur.
- Summae sunt numeri integri in subunitatibus (centesimis), cum `BigInt` pro productis et conversionibus; rotundatio est «half up» et semel tantum per operationem fit (in mutuis/usuris, in unoquoque periodo, ut ostenditur). Monetae cum praecisione alia quam 2 decimalium solum notae sunt JPY, KRW (0) et BHD, KWD (3).
- Formae dierum cum nominibus mensium litteris scriptis in importatione non agnoscuntur. CSV cum pluribus rationibus aut monetis in uno fasciculo in unam rationem electam importatur.
- Expressiones regulares filtrantur: retroreferentiae, lookahead/lookbehind, greges repetiti qui repetitiones aut alternationes continent (e.g. `(a+)+`) et expressiones ultra 200 characteres reiciuntur; deinde unaquaeque expressio in Worker cum limite 300 ms probatur. Cum adhibetur, computatio 3 s budget habet et cum admonitione desinit. Heuristica etiam expressiones innocuas formae `(foo|bar)+` reicere potest; eas ut `(?:…)` sine repetitione aut cum pluribus regulis rescribere potes.
- Mercatores praecipui heuristice per prima verba descriptionis congregantur: approximative.
- Repositorium est `localStorage` (limes aliquot MB; 20 000 transactiones ≈ 1,6 MB occupant). Si spatium deficit aut repositorium impeditur, applicatio manifeste monet ultimas mutationes non esse servatas. Data situs delere aut tesseram amittere est data amittere: exportationes serva.
- Importatio `.fff.json` copiam currentem substituit (non miscet).

## Secretum

Localiter operatur et nihil mittit. Nullae analyticae, nulla crustula, nullae petitiones retis (`connect-src 'none'`). Data in `localStorage` sub praefixo `fff.gospodar.` servantur: `data` (copia datorum, textu aperto, aut absens si cryptata), `enc` (copia cryptata), `lang`, `theme`, `backup`.

**Cryptatio optionalis:** copia servata AES-GCM 256 bitorum cryptatur (Web Crypto); clavis ex tessera derivatur per PBKDF2-SHA256 cum 600 000 iterationibus (≥ 310 000), sale fortuito 16 octetorum et IV novo in unoquoque servatu. Tessera non servatur. In activatione exemplar textu aperto e navigatro deletur. **Si tesseram amittis, data cryptata in perpetuum amittuntur; recuperatio non est.** Data non cryptata tamen in memoria paginae erunt dum applicatio aperta est; claudere (manuale aut sponte) ea e pagina removet. Exportationes `.fff.json` non cryptatae omnia quae inscripsisti continent; exportatio tessera cryptata etiam exstat.

## Formae

- **Importatio:** CSV/TSV/textus, UTF-8 (cum BOM aut sine), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; campi in citationibus (etiam `""` et fines linearum intra campum), terminatores CRLF aut LF.
- **Exportatio:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; stilus normalis `,` et `.` aut Excel regionalis `;` et `,`; valores qui pro formulis haberi possent apostropho praefiguntur) et `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Varians cryptata: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, ubi textus apertus est totus fasciculus superior.

## Technica

- Unum `index.html` (HTML, CSS et JS incorporata), sine bibliothecis, sine `eval`, sine handlers incorporatis. CSP: formula normalis catalogi (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), sine deviationibus. `worker-src blob:` probationi temporis expressionum regularium (Worker ex Blob) et depositionibus localiter generatis servit; `style-src 'unsafe-inline'` latitudinibus vectium progressus servit.
- Calculationes mutuorum/usurarum arithmetica puncti fixi 40 digitorum cum `BigInt` utuntur; annuitas = P·r·(1+r)ⁿ/((1+r)ⁿ−1), cum usura mensuali in unoquoque periodo rotundata et ultima ratione aptata.
- Regulae repositorii compactae: transactiones ut ordines servantur, ut 20 000 lineae in `localStorage` commode capiantur.
- Probationes: `node tests/test.mjs` (Playwright, Chromium, rete impedita). Ambitus: calculationes exactae (rationes mutui, usura composita, finis, inflatio, TVA et FX cum oraculo independenti in Python cum rationalibus exactis (`fractions`) comparata, `tests/gen_oracle.py` → `tests/oracle.json`), importationes CSV verisimiles in probatione scriptae (diacritica, praeambulum, debitum/creditum, UTF-8/BOM, tabulator, Windows-1250, variae formae numerorum et dierum, lineae invalidae), duplicata et retractatio importationis, profila, regulae (etiam expressiones periculosae reiectae), multimonetarium et translationes, additio celeris a claviatura, rationes sumptuum, recurrentia (menses breves, annus bissextilis), relationes et impressio, cryptatio/decryptatio (nihil textu aperto in `localStorage`, tessera falsa, mutatio, deactivatio), exportatio/importatio, 20 000 transactiones, 8 linguae, axe-core 0 violationes (etiam dialogi, thema clarum et obscurum), nullum redundans spatium in 360×740 et 1280×800, claviatura, `prefers-reduced-motion`.

## Tertii

Nullum codicem tertiorum continet. Playwright et axe-core in probationibus adhibentur (axe-core solum in probationibus iniectum).

## Translationes

Romanica est lingua referentiae. Anglica una cum Romanica scripta est, sed a loquente nativo non verificata; **Francogallica, Italica, Hispanica, Lusitanica, Hungarica et Germanica translationes machinales sunt, a loquentibus nativis non verificatae.** Correctiones grate accipiuntur. Categoriae praeformatae et data demonstrativa Romanica manent (data sunt, mutabilia).

## Licentia

MIT — vide fasciculum `LICENSE` in radice repositorii.

## Historia

- 2.2.0 — 2026-10-27: importatio CSV: columnae optionales «Fee» (a summa subtrahenda) et «State» (filtrum), per defaltam inactivae; exemplar Revolut eas assignat sed non activat.
- 2.1.0 — 2026-10-27: monitio copiae subsidiariae, parametri copiae cryptatae documentati, exemplaria initialia importationis (Revolut; BT, BCR, ING notata «format to be verified»).
- 2.0.0 — 2026-10-26: regulae categorizandi ex historia discentes et praevisio residui mense per mensem.
- 1.0.0 — 2026-10-14: prima editio.
