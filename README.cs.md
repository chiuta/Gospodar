# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar je domácí rozpočet, který běží lokálně, v jediném souboru HTML, bez účtu a bez synchronizace. Vede účty (běžný účet, hotovost, karta, úspory), kategorie s podkategoriemi (výchozí rumunská sada, upravitelná), transakce se štítky a poznámkami, převody mezi účty a částky ve více měnách s ručně zadanými směnnými kurzy. Importuje výpisy CSV pomocí průvodce přiřazením sloupců, uplatňuje pravidla kategorizace, sleduje opakované transakce a měsíční rozpočty, vytváří přehledy (grafy SVG) a obsahuje šest kalkulaček s transparentními vzorci. Data jsou citlivá a zůstávají v tomto prohlížeči; šifrování uložené sady heslem je volitelné.

![screenshot](screenshot.en.png)

**Živá aplikace:** https://chiuta.github.io/apps/Gospodar/

## Jak používat

- **Začínáme:** „Načíst příklad“ (ukázková data, s vzorovými kurzy, nikoli skutečnými) nebo „Přidat účet“. Základní měna je ve výchozím nastavení RON (Účty › Měny a kurzy).
- **Transakce:** datum, typ (výdaj/příjem) a částka (můžete napsat i `-50` nebo `+50`), popis, kategorie (nebo „automaticky, podle pravidel“), účet, štítky, poznámka. Filtry (text, účet, kategorie, typ, rozsah, štítek), hromadný výběr, export do CSV. **Rychlé přidání:** klávesa `n` (nebo tlačítko) otevře formulář, ve kterém Enter uloží a zůstanete u další transakce.
- **Převody:** mezi dvěma účty; pokud se měny liší, příchozí částka se navrhne podle vámi zadaného kurzu a můžete ji opravit. Převod se nezapočítává do příjmů/výdajů.
- **Import CSV:** vyberete soubor (nebo vložíte text) a cílový účet. Aplikace rozpozná oddělovač (`,` `;` tabulátor), kódování (UTF-8 / Windows-1250 pomocí `TextDecoder`; můžete vynutit i Windows-1252, ISO-8859-2, UTF-16), úvodní řádky, záhlaví, formát čísel (`1.234,56` oproti `1,234.56`) a formát data (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), poté odhadne přiřazení. Vy potvrdíte: datum, částku se znaménkem **nebo** samostatně debet/kredit, popis (nejvýše dva sloupce), zůstatek (pouze kontrola konzistence). Náhled zobrazí každý řádek s jeho stavem (OK / chyba / duplicita) a kolik řádků bude kategorizováno automaticky. Importy lze vrátit zpět po dávkách.
- **Profily importu:** název + vaše přiřazení (sloupce podle názvu záhlaví nebo pozice, oddělovač, kódování, formáty). Profil je jen vaše vlastní nastavení; **není oficiálním formátem žádné banky** a aplikace to ani netvrdí.
- **Duplicity:** klíčem je datum + částka + normalizovaný popis (bez diakritiky a velkých písmen, bez znaků). Legitimní shodné řádky ve stejný den (např. dva stejné výběry) se počítají: při opakovaném importu je řádek duplicitou, jen pokud už existuje tolik kopií.
- **Pravidla kategorizace:** „obsahuje“ (výrazy oddělené `;`, bez ohledu na diakritiku) nebo regulární výraz, plus částka v rozsahu (absolutní hodnota), typ, účet, přiřazená kategorie a přidané štítky. Uplatní se první odpovídající pravidlo; pořadí se mění pomocí ↑ ↓. Uplatňují se při importu, při rychlém přidání a na požádání (na nekategorizované nebo na všechny), s náhledem účinku a možností vrátit zpět.
- **Opakované:** nájem, plat, předplatné (denně/týdně/měsíčně/ročně, interval, konec, pozastavení). Splatné položky se **nezaznamenávají automaticky**: zaznamenáte je jedním kliknutím. Projekce na příští měsíc zobrazí splatné položky a předpokládaný čistý výsledek.
- **Rozpočty:** měsíční limit na kategorii (rozpočet hlavní kategorie zahrnuje její podkategorie), ukazatel průběhu, textový stav (v limitu / blízko limitu ≥ 80 % / překročeno) a seznam upozornění.
- **Přehledy:** výdaje podle kategorií, měsíční trend (12 měsíců), peněžní tok s celkovým zůstatkem na konci měsíce, nejčastější obchodníci, meziměsíční srovnání, zůstatek podle účtů; každý graf má název, popis a tabulku. **Vytisknout měsíční přehled** (tiskové CSS).
- **Kalkulačky:** splátka úvěru (anuita a stejné splátky jistiny, graf a úplný umořovací plán), složené úročení s měsíčními vklady, cíl úspor, úprava o inflaci (míru zadáváte vy), DPH (přidání/odebrání, sazbu zadáváte vy), převod měn (kurz zadáváte vy). Každá zobrazuje vzorce, kroky s vašimi hodnotami, předpoklady a upozornění, že výsledky jsou orientační.
- **Nastavení:** jazyk, motiv, export/import `.fff.json` (nešifrovaný nebo šifrovaný heslem), export do CSV, šifrování, automatický zámek, „Smazat vše“.

## Zálohy a šablony importu (2.1.0)

- **Připomenutí.** Aplikace neběží na pozadí: připomenutí se zobrazí jen při jejím otevření, pokud uplynulo tolik dní a existují nové změny. „Zaznamenáno“ znamená pouze to, že jste soubor stáhli z tohoto prohlížeče; aplikace nemůže zkontrolovat, kam jste jej uložili.
- **Parametry šifrované zálohy.** Šifrovaná záloha používá 256bitový AES-GCM s klíčem odvozeným z hesla pomocí PBKDF2-SHA256 (600 000 iterací), náhodnou 16bajtovou solí a novým 12bajtovým IV při každém exportu; formát je fff-bundle-enc. Spoléhá na Web Crypto prohlížeče a nebyla auditována třetími stranami. Heslo se neukládá a nelze je obnovit.
- **Výchozí šablony pro import CSV.** Šablony jsou výchozí body, nikoli oficiální formáty. Revolut: sloupce jsou ty, které veřejně zdokumentovaly třetí strany (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), s daty jako 2025-09-04 08:04:10 a desetinnou tečkou; zkontrolujte je podle vlastního exportu (pokud jsou záhlaví v jiném jazyce, použije se pořadí sloupců). Sloupce Fee a State jsou přiřazeny, ale volby „přeskočit řádky, jejichž stav není COMPLETED“ a „odečíst poplatek od částky“ jsou ve výchozím stavu vypnuté (viz poznámka pod přiřazením). BT, BCR, ING: nemáme ověřenou veřejnou specifikaci; šablona uplatňuje jen obvyklá rumunská nastavení (číslo 1.234,56 a rozpoznání záhlaví, data a oddělovače) a přiřazení potvrzujete vy a ukládáte si vlastní profil.
- **Poplatek (volitelné) / Stav (volitelné) (2.2.0).** Obě volby jsou ve výchozím stavu vypnuté a nikdy se neuplatní samy: nemůžeme ověřit, zda částka v souboru již zahrnuje poplatek, ani jak se stavy jmenují v jazyce vašeho exportu. Použijte „kontrolu zůstatku“ v náhledu: pokud se po zaškrtnutí volby počet nesrovnalostí sníží, tento výklad odpovídá vašemu souboru.

## Co NEDĚLÁ a jeho omezení

- **Neposkytuje finanční, investiční ani daňové poradenství.** Kalkulačky jsou orientační a zobrazují své předpoklady; nepočítají RPSN a nezahrnují poplatky, pojištění ani daně.
- **Nestahuje směnné kurzy** a nic nesynchronizuje. Kurzy jsou ty, které jste zadali; přehledy a součty se přepočítávají podle *aktuálních* kurzů v tabulce, nikoli historických. Transakce v měnách bez zadaného kurzu jsou ze součtů vyloučeny, s upozorněním.
- Příjem/výdaj se určuje podle povahy kategorie (nekategorizované podle znaménka); vratky v rámci kategorie výdajů snižují výdaj této kategorie. Převody jsou vyloučeny.
- Částky jsou celá čísla v podjednotkách (centech), s `BigInt` pro součiny a převody; zaokrouhlení je „half up“ a provádí se pouze jednou na operaci (u úvěrů/úroků v každém období, tak jak je zobrazeno). Měny s jinou přesností než 2 desetinná místa jsou známy pouze pro JPY, KRW (0) a BHD, KWD (3).
- Formáty data s názvy měsíců psanými slovy se při importu nerozpoznávají. CSV s více účty nebo měnami v jednom souboru se importuje do jednoho zvoleného účtu.
- Regulární výrazy se filtrují: zpětné odkazy, lookahead/lookbehind, opakované skupiny obsahující opakování nebo alternace (např. `(a+)+`) a výrazy delší než 200 znaků se odmítnou; poté se každý výraz testuje ve Workeru s limitem 300 ms. Při uplatnění má výpočet rozpočet 3 s a zastaví se s upozorněním. Heuristika může odmítnout i neškodné výrazy tvaru `(foo|bar)+`; můžete je přepsat jako `(?:…)` bez opakování nebo pomocí více pravidel.
- Nejčastější obchodníci jsou seskupeni heuristicky podle prvních slov popisu: přibližně.
- Úložištěm je `localStorage` (limit několik MB; 20 000 transakcí zabírá ≈ 1,6 MB). Pokud dojde místo nebo je úložiště zablokováno, aplikace viditelně upozorní, že poslední změny nebyly uloženy. Vymazání dat webu nebo ztráta hesla znamená ztrátu dat: uchovávejte exporty.
- Import souboru `.fff.json` nahradí aktuální sadu (nesloučí ji).

## Soukromí

Běží lokálně a nic neodesílá. Neexistuje žádná analytika, soubory cookie ani síťové požadavky (`connect-src 'none'`). Data se uchovávají v `localStorage` pod předponou `fff.gospodar.`: `data` (datová sada, v čitelné podobě, nebo chybí, je-li šifrována), `enc` (šifrovaná sada), `lang`, `theme`, `backup`.

**Volitelné šifrování:** uložená sada se šifruje 256bitovým AES-GCM (Web Crypto); klíč se odvozuje z hesla pomocí PBKDF2-SHA256 se 600 000 iteracemi (≥ 310 000), náhodnou 16bajtovou solí a novým IV při každém uložení. Heslo se neukládá. Při aktivaci se kopie v čitelné podobě z prohlížeče smaže. **Pokud heslo ztratíte, šifrovaná data jsou trvale ztracena; obnova neexistuje.** Nešifrovaná data budou přesto v paměti stránky, dokud je aplikace odemčená; zamknutí (ruční nebo automatické) je ze stránky odstraní. Nešifrované exporty `.fff.json` obsahují vše, co jste zadali; existuje také export šifrovaný heslem.

## Formáty

- **Import:** CSV/TSV/text, UTF-8 (s BOM nebo bez), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; pole v uvozovkách (včetně `""` a zalomení řádků uvnitř pole), zakončení CRLF nebo LF.
- **Export:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; standardní styl `,` a `.` nebo regionální Excel `;` a `,`; hodnoty, které by mohly být zaměněny za vzorce, mají předponu apostrof) a `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Šifrovaná varianta: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, kde otevřeným textem je celý výše uvedený balíček.

## Technické

- Jediný `index.html` (vložený HTML, CSS a JS), bez knihoven, bez `eval`, bez vložených obslužných funkcí. CSP: standardní vzorec katalogu (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), bez odchylek. `worker-src blob:` slouží testu času regulárních výrazů (Worker z Blobu) a lokálně generovaným stahováním; `style-src 'unsafe-inline'` slouží šířkám ukazatelů průběhu.
- Výpočty úvěrů/úroků používají 40místnou aritmetiku s pevnou řádovou čárkou pomocí `BigInt`; anuita = P·r·(1+r)ⁿ/((1+r)ⁿ−1), přičemž měsíční úrok se zaokrouhluje v každém období a poslední splátka se upraví.
- Pravidla kompaktního ukládání: transakce se ukládají jako pole, takže 20 000 řádků se pohodlně vejde do `localStorage`.
- Testy: `node tests/test.mjs` (Playwright, Chromium, síť zablokována). Pokrytí: přesné výpočty (splátky úvěru, složené úročení, cíl, inflace, DPH a kurzy porovnané s nezávislým orákulem napsaným v Pythonu s přesnými racionálními čísly (`fractions`), `tests/gen_oracle.py` → `tests/oracle.json`), realistické importy CSV zapsané v testu (diakritika, úvodní řádky, debet/kredit, UTF-8/BOM, tabulátor, Windows-1250, různé formáty čísel a dat, neplatné řádky), duplicity a vrácení importu, profily, pravidla (včetně odmítnutých nebezpečných výrazů), více měn a převody, rychlé přidání z klávesnice, rozpočty, opakované (krátké měsíce, přestupný rok), přehledy a tisk, šifrování/dešifrování (nic v čitelné podobě v `localStorage`, nesprávné heslo, změna, vypnutí), export/import, 20 000 transakcí, 8 jazyků, axe-core 0 porušení (včetně dialogů, světlého a tmavého motivu), žádné přetékání při 360×740 a 1280×800, klávesnice, `prefers-reduced-motion`.

## Třetí strany

Neobsahuje žádný kód třetích stran. Playwright a axe-core se používají v testech (axe-core se vkládá pouze v testech).

## Překlady

Referenčním jazykem je rumunština. Angličtina vznikla společně s rumunštinou, ale nebyla ověřena rodilým mluvčím; **francouzština, italština, španělština, portugalština, maďarština a němčina jsou strojové překlady, neověřené rodilými mluvčími.** Opravy jsou vítány. Výchozí kategorie a ukázková data zůstávají v rumunštině (jsou to data, upravitelná).

## Licence

MIT — viz soubor `LICENSE` v kořenovém adresáři repozitáře.

## Historie

- 2.2.0 — 2026-10-27: import CSV: volitelné sloupce „Poplatek“ (odečíst od částky) a „Stav“ (filtr), ve výchozím stavu vypnuté; šablona Revolut je přiřazuje, ale nezapíná.
- 2.1.0 — 2026-10-27: připomenutí zálohy, zdokumentované parametry šifrované zálohy, výchozí šablony pro import (Revolut; BT, BCR, ING označené „formát k ověření“).
- 2.0.0 — 2026-10-26: pravidla kategorizace naučená z historie a měsíční prognóza zůstatku.
- 1.0.0 — 2026-10-14: první vydání.
