# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Ultimo nevipen:** 2026-11-22

**Stari:** stabilo · **Offline:** sas

Čhiba e interfaceskiri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar si jekh kheresko bugeto so kerel buti ando than, ande jekh HTML file, bi contosko thaj bi sincronizarimasko. Ovo rakhel e conturi (curento contos, love ando vast, karta, ekonomie), kategorie le podkategoriença (jekh romanikano seto ando adjikhaipen, so šaj te nevaras), tranzakcie le tagurença thaj le notiça, transferuri maškar e conturi thaj sume ande but valute le kursurença kaj ron ando vast. Importilel CSV extraturi prekal jekh wizardo le kolonengo mapinimasko, keril e regule le kategorizarimasko, dikhel e tranzakcie so irin pes thaj e bugetura e masekere, kerel raporturi (SVG grafikuri) thaj si les šov kalkulatorurja le formule so dikhen pes sa. E datura si delikate thaj činen pes ande custom browseri; e parolaça šifrimasko le garavde setosko si opcionalo.

![screenshot](screenshot.en.png)

**Aplikacia živo:** https://chiuta.github.io/apps/Gospodar/

## Sar te ker buti lasa

- **Sar te počines:** "Load example" (demo datura, le kursurença sar exemplo, na le čačipnaskere) vaj "Add account". E bazutni valuta si RON sar standardo (Accounts › Currencies and rates).
- **Tranzakcie:** data, tipo (kheltuiala/venito) thaj suma (šaj te ramos ta `-50` vaj `+50`), discripcia, kategoria (vaj "automatikano, pala regule"), contos, tagurja, nota. Filtrurja (tekst, contos, kategoria, tipo, interval, tag), but selektimasko jekhe drom, export CSV. **Lokhi zumavipen:** o clavišo `n` (vaj o buton) putrel jekh formularo kaj o Enter garavel thaj tu ačhes ando than anglal e aver tranzakcia.
- **Transferuri:** maškar duj conturi; te si aver e valute, e sume so avel propunisardi pala o kursos so ron, thaj šaj te thos čačes. Jekh transferi na ginavel pes sar venito/kheltuiala.
- **Importo CSV:** ikalesa e file (vaj thos o tekst) thaj o contos kaj te džal. E aplikacia arakhel o separatoris (`,` `;` tab), o kodimasko (UTF-8 / Windows-1250 prekal `TextDecoder`; šaj te mukhes ta Windows-1252, ISO-8859-2, UTF-16 zorales), e rindja anglal le headerosko, o header, o formato le numerosko (`1.234,56` vs `1,234.56`) thaj o formato le datako (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), pale gindil o mapinipen. Tu pačas: data, suma le semnoça **vaj** debit/credit alag, discripcia (dži ki duj kolone), balansi (numai te dikhel te si sa jekhe). O dikhipen anglal sikavel sako rindo o statusosa (OK / greša / duplikato) thaj sode rindja ka kategorizuin pes korkori. E importurja šaj te anen palpale pala partia.
- **Profilurja le importosko:** o anav + ćiro mapinipen (kolone pala anav le headerosko vaj pala than, separatoris, kodimasko, formaturi). Jekh profilo si numai ćiro korkoro setimasko; **na si oficialo formato khanikase bankako** thaj e aplikacia na phenel kadja.
- **Duplikaturi:** e čhavi si data + suma + discripcia normalizime (bi diakritikurja thaj bi bare lilvarja, bi semnuri). E rindja so si čače, jekhe, ando jekh džives (sar duj jekhe ikalipena) ginan pes: ka palpale importo, jekh rindo si duplikato numai te si mek sode kopie si.
- **Regule le kategorizarimasko:** "ažukerel" (termenja alag le `;`, bi te dikhel e diakritikurja) vaj jekh regulari expresia, thaj suma maškar (absoluto valori), tipo, contos, kategoria so del pes thaj tagurja so thovel pes. E angli regula so ažukerel zoralol; o rendo parudol pes le ↑ ↓. Keren pes ando importo, ando lokho zumavipen thaj kana mangel pes (pe okola bi kategoria vaj pe sa), le dikhipnaça anglal le efektosko thaj le palpale anipnaça.
- **So irin pes:** kiraja, paga, abonamenturja (sako dives/kurko/masek/berš, interval, agor, pauza). E so si te del pes **na činen pes korkori**: jekh klik činel len. E proiekcia pala o aver masek sikavel e so si te del pes thaj o neto proiektuimo.
- **Bugeturja:** limita e masekeri pala kategoria (o bugeto jekhe bare kategoriako ašalel leskere podkategorie), bara le progresosko, tekst le statusosko (ando limita / paš o limita ≥ 80% / pharuvardo) thaj jekh lista le xaxarimaske.
- **Raporturja:** kheltuiala pala kategorie, trendo e masekero (12 masekurja), cash flow le sumlo balansosa ando agor le masekesko, e majbare dukaja, paraleli maškar masek thaj masek, balansi pala contos; sako grafiko si les anav, discripcia thaj jekh tabela. **Printuin o raporto e masekero** (CSS le printimaske).
- **Kalkulatorurja:** rata le kreditosko (anuitato thaj rate le jekhe principalosa, grafiko thaj sasto planosko le plajimasko), but interesi le masekere thovipnença, ciljo le ekonomiako, ajustimasko pala inflacia (tu rones e rata), TVA (thovipen/ikalipen, e rata ron la tu), konvertimasko le valutengo (tu rones o kursos). Sako sikavel e formule, e angluna le ćire valorença, e asumpcie thaj o xaxaripen kaj e rezultate si numai informativne.
- **Setimata:** čhib, tema, export/import `.fff.json` (bi šifrimasko vaj šifrimen e parolaça), export CSV, šifrimasko, autoblokimasko, "Delete all".

## Backup thaj šablonurja le importosko (2.1.0)

- **Pomenipen.** E aplikacia na kerel buti pe fundo: o pomenipen avel numai kana putres la, te si te nakhle kadala dživesa thaj si nevi paruvimata. "Ramome" phenel numai kaj ikaldan e file andar kado browseri; e aplikacia na šaj te dikhel kaj garuvdan les.
- **Parametrurja le šifrimen backuposko.** O šifrimen backupi use 256-bit AES-GCM, le čhavesa lino andar e parola prekal PBKDF2-SHA256 (600.000 iteracie), jekh salto bi rendosko 16 bajtengo thaj jekh neve IV 12 bajtengo pala sako export; o formato si fff-bundle-enc. Del pes pe Web Crypto le browserosko thaj na sas auditime katar trito džene. E parola na garavel pes thaj na šaj te del pes palpale.
- **Šablonurja kaj te počines importo CSV.** E šablonurja si than kaj te počines, na oficialo formaturi. Revolut: e kolone si okola so si publiko documentime katar aver džene (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), le datenca sar 2025-09-04 08:04:10 thaj le decimalo punktosa; dikh len le ćire exportoça (te si e headerja ande aver čhib, o rendo le kolonengo use pes). E kolone Fee thaj State si mapime, ali e opcie "skip rows whose state is not COMPLETED" thaj "subtract the fee from the amount" si phandle sar standardo (dikh e nota telal o mapinipen). BT, BCR, ING: amen na si verifikimi publiko specifikacia; o šablono thovel numai e uzuale romanikane setimata (numero 1.234,56 thaj arakhipen le headerosko, le datako thaj le separatorosko), thaj tu pačas o mapinipen thaj garaves ćiro korkoro profilo.
- **Fee (opcionalo) / State/status (opcionalo) (2.2.0).** Duj opcie si phandle sar standardo thaj nikana na thon pes korkori: amen na šaj te dikhas te e suma ando file ašalel dej e fee, vaj sar si anavime e stari ande čhib ćire exportosko. Use "o dikhipen le balansosko" ando dikhipen anglal: te zurdol o numero le naxaldipnengo pala so thos jekh opcia, kodoja interpretacia si pe ćiro file.

## So NA kerel, thaj leskere limite

- **Na del financiaro, investicioneskero vaj taxakero sovetuipen.** E kalkulatorurja si informativne thaj sikaven e asumpcie; na ginan APR/APRC thaj na ašalen fee, asigurimasko vaj taxe.
- **Na ikalel kursurja le valutengere** thaj ni sincronizil khanči. E kursurja si okola so ron; e raporturja thaj e sumlipena konvertin pala e *akanutne* kursurja ande tabela, na pala e istorikane. E tranzakcie ande valute bi kursos so ron pes ikaldon pes andar e sumlipena, le xaxaripnaça.
- Venito/kheltuiala dikhel pes pala e natura la kategoriako (okola bi kategoria, pala o semno); e palpale pe jekh kategoria le kheltuialako zurdon e kheltuiala la kategoriako. E transferuri na ašalon.
- E sume si but numerurja ande subunitati (centi), le `BigInt` pala o produsi thaj konvertimata; e rotunžipen si "half up" thaj keril numai jekh drom pala sako operacia (pala kredite/interesi, pala sako perioda, sar si sikavdo). E valute le precizia aver sar 2 decimale si džanle numai pala JPY, KRW (0) thaj BHD, KWD (3).
- E formaturi le datengere le anavenca le masekurengere ande literi na ašalon pes ando importo. Jekh CSV le but conturença vaj valutença ande jekh file importil pes ande jekh contos so ikalesa.
- E regulare expresie si filtrime: back-references, lookahead/lookbehind, ripitime grupe so ašalen ripitipena vaj alternative (sar `(a+)+`) thaj expresie maj lunge sar 200 karaktere si čhivde avri; pale sako expresia si testuimi ande jekh Worker le limitaça 300 ms. Kana thol pes, o ginavipen si les jekh bugeto 3 s thaj ačhel le xaxaripnaça. O euristiko šaj te čhivel avri ta e expresie bi nasulimasko sar `(foo|bar)+`; šaj te ramos len palpale sar `(?:…)` bi ripitipen vaj but regulença.
- E majbare dukaja si grupime euristikano pala e angluna lava le discripciako: aproksimativo.
- O ikalipen si `localStorage` (limita - nesave MB; 20.000 tranzakcie len ≈ 1,6 MB). Te našal o than vaj te si phandlo o ikalipen, e aplikacia dikhavel e xaxaripen kaj e agorutne paruvimata na si garavde. Te mekes e datura le sajtoske vaj te našaves e parola, našalon e datura: ikal exporturi.
- Importo jekhe `.fff.json` ačhavel e akanutno seto (na jekhetanel les).

## Privatnost

Kerel buti ando than thaj ni bičhalel khanči. Na si analitika, cookie vaj rjetoske rodipena (`connect-src 'none'`). E datura garavel pes ando `localStorage` le prefiksosa `fff.gospodar.`: `data` (o seto le daturengo, ando čisto tekst, vaj nane te si šifrimo), `enc` (o šifrimo seto), `lang`, `theme`, `backup`.

**Šifrimasko opcionalo:** o garavdo seto šifrinel pes le 256-bit AES-GCM (Web Crypto); o čhavi lel pes andar e parola prekal PBKDF2-SHA256 le 600.000 iteracienca (≥ 310.000), jekh salto bi rendosko 16 bajtengo thaj jekh neve IV pala sako garavipen. E parola na garavel pes. Kana činel pes, e kopia ando čisto tekst našavel pes andar o browseri. **Te našaves e parola, e šifrime datura našalon sa o dromeske; nane palpale anipen.** E bi šifrime datura ka ovel ande memoria la lokhaki dok o programo si putardo; o phandipen (manuales vaj korkori) len ikalel andar e than. E bi šifrime exporturja `.fff.json` ašalen sa so thosan; si the jekh export šifrimo e parolaça.

## Formaturi

- **Importo:** CSV/TSV/tekst, UTF-8 (BOM-estar vaj bi lesko), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; fielduri ande guillemets (le `""` thaj le rindengo phandipnença andre ande jekh field), agorutne CRLF vaj LF.
- **Export:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; standardo stilo `,` thaj `.` vaj regionalo Excel `;` thaj `,`; e valori so šaj te ovel pačade sar formule hatin le apostrofosa anglal) thaj `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  E šifrimi varianta: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, kaj o čisto tekst si o sasto bundle opral.

## Tehnikano

- Jekh `index.html` (HTML, CSS thaj JS andre), bi biblioteke, bi `eval`, bi handleri andre. CSP: e standardo formula le katalogosko (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), bi parudipena. `worker-src blob:` ašalel o test le vaktosko le regularone expresiengo (Worker andar jekh Blob) thaj e ikalipena kerde ando than; `style-src 'unsafe-inline'` ašalel e bareipena le barengo le progresosko.
- E ginavipena le kreditosko/interesosko use aritmetika le fiksone punktosa 40 cifrengi le `BigInt`; anuitato = P·r·(1+r)ⁿ/((1+r)ⁿ−1), le masekere interesosa rotunžime pe sako perioda thaj e agorutni rata ažustuimi.
- Kompaktne regule le ikalipnaske: e tranzakcie garaven pes sar masivurja, te 20.000 rindja te šaj te del pes lokhes ando `localStorage`.
- Testurja: `node tests/test.mjs` (Playwright, Chromium, e rjeta phandli). Ašalipen: čače ginavipena (rate le kreditosko, but interesi, ciljo, inflacia, TVA thaj FX paraleli jekh nezavisno oraklosa ramome ando Python le čače racionalenca (`fractions`), `tests/gen_oracle.py` → `tests/oracle.json`), realistikane importurja CSV ramome ando test (diakritikurja, rindja anglal, debit/credit, UTF-8/BOM, tab, Windows-1250, aver formaturi le numerengo thaj le datengo, rindja bi čačipnasko), duplikaturja thaj palpale anipen le importosko, profilurja, regule (le but bi laše expresienca čhivde avri), but valute thaj transferuri, lokho zumavipen katar o clavišo, bugeturja, so irin pes (cinje masekurja, bareberš), raporturja thaj printimasko, šifrimasko/dešifrimasko (khanči ando čisto tekst ando `localStorage`, bi laši parola, paruvipen, phandipen), export/import, 20.000 tranzakcie, 8 čhiba, axe-core 0 violacie (le dialogurença, avge thaj kalo tema), bi overflow ki 360×740 thaj 1280×800, clavišo, `prefers-reduced-motion`.

## Trite džene

Nane ande leste kodo katar trite džene. Playwright thaj axe-core use pes ando testurja (axe-core thol pes numai ando testurja).

## Prevodurja

E romaniaki čhib si e referenca. E englezikani sas ramome jekhetane la romaniaka, ali na sas verifikime katar jekh nativo vorbitoris; **e franciaki, italiaki, spaniaki, portugalaki, ungriaki thaj nemcaki si mašinake prevodurja, na verifikime katar nativone vorbitoriurja.** E koriktuipena si sukar avile. E standardone kategorie thaj e demo datura ačhon ande romaniaki čhib (si datura, šaj te nevaras len).

## Licenca

MIT — dikh o file `LICENSE` ando koreno le repozitoriosko.

## Istoria

- 2.2.0 — 2026-10-27: importo CSV: opcionale kolone "Fee" (te lel pes andar e suma) thaj "State" (filtro), phandle sar standardo; o šablono Revolut mapil len ali na putrel len.
- 2.1.0 — 2026-10-27: pomenipen le backuposko, documentime parametrurja le šifrimen backuposko, šablonurja kaj te počines importo (Revolut; BT, BCR, ING phandle sar "format to be verified").
- 2.0.0 — 2026-10-26: regule le kategorizarimasko sikle andar e istoria thaj jekh prognoza le balansosko masek pala masek.
- 1.0.0 — 2026-10-14: o pervo ikalipen.
