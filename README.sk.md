# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar je domáci rozpočet, ktorý beží lokálne, v jedinom súbore HTML, bez účtu a bez synchronizácie. Spravuje účty (bežný účet, hotovosť, karta, úspory), kategórie s podkategóriami (predvolená rumunská sada, upraviteľná), transakcie so štítkami a poznámkami, prevody medzi účtami a sumy vo viacerých menách s ručne zadanými výmennými kurzami. Importuje výpisy CSV pomocou sprievodcu priradením stĺpcov, uplatňuje pravidlá kategorizácie, sleduje opakované transakcie a mesačné rozpočty, vytvára správy (grafy SVG) a obsahuje šesť kalkulačiek s transparentnými vzorcami. Údaje sú citlivé a zostávajú v tomto prehliadači; šifrovanie uloženej sady heslom je voliteľné.

![screenshot](screenshot.en.png)

**Živá aplikácia:** https://chiuta.github.io/apps/Gospodar/

## Ako používať

- **Začíname:** „Načítať príklad“ (ukážkové údaje s vzorovými kurzami, nie skutočnými) alebo „Pridať účet“. Základná mena je predvolene RON (Účty › Meny a kurzy).
- **Transakcie:** dátum, typ (výdavok/príjem) a suma (môžete napísať aj `-50` alebo `+50`), popis, kategória (alebo „automaticky, podľa pravidiel“), účet, štítky, poznámka. Filtre (text, účet, kategória, typ, rozsah, štítok), hromadný výber, export do CSV. **Rýchle pridanie:** kláves `n` (alebo tlačidlo) otvorí formulár, v ktorom Enter uloží a zostanete pri ďalšej transakcii.
- **Prevody:** medzi dvoma účtami; ak sa meny líšia, prichádzajúca suma sa navrhne podľa vami zadaného kurzu a môžete ju opraviť. Prevod sa nezapočítava do príjmov/výdavkov.
- **Import CSV:** vyberiete súbor (alebo vložíte text) a cieľový účet. Aplikácia rozpozná oddeľovač (`,` `;` tabulátor), kódovanie (UTF-8 / Windows-1250 pomocou `TextDecoder`; môžete vynútiť aj Windows-1252, ISO-8859-2, UTF-16), úvodné riadky, hlavičku, formát čísel (`1.234,56` oproti `1,234.56`) a formát dátumu (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), potom odhadne priradenie. Vy potvrdíte: dátum, sumu so znamienkom **alebo** samostatný debet/kredit, popis (najviac dva stĺpce), zostatok (iba kontrola konzistencie). Náhľad zobrazí každý riadok s jeho stavom (OK / chyba / duplikát) a koľko riadkov sa kategorizuje automaticky. Importy možno vrátiť späť po dávkach.
- **Profily importu:** názov + vaše priradenie (stĺpce podľa názvu hlavičky alebo pozície, oddeľovač, kódovanie, formáty). Profil je len vaše vlastné nastavenie; **nie je oficiálnym formátom žiadnej banky** a aplikácia to ani netvrdí.
- **Duplikáty:** kľúčom je dátum + suma + normalizovaný popis (bez diakritiky a veľkých písmen, bez znakov). Legitímne identické riadky v rovnaký deň (napr. dva rovnaké výbery) sa započítavajú: pri opätovnom importe je riadok duplikátom len vtedy, ak už existuje toľko kópií.
- **Pravidlá kategorizácie:** „obsahuje“ (výrazy oddelené `;`, bez ohľadu na diakritiku) alebo regulárny výraz, plus suma v rozsahu (absolútna hodnota), typ, účet, pridelená kategória a pridané štítky. Uplatní sa prvé zodpovedajúce pravidlo; poradie sa mení pomocou ↑ ↓. Uplatňujú sa pri importe, pri rýchlom pridaní a na požiadanie (na nekategorizované alebo na všetky), s náhľadom účinku a možnosťou vrátiť späť.
- **Opakované:** nájom, plat, predplatné (denne/týždenne/mesačne/ročne, interval, koniec, pozastavenie). Splatné položky sa **nezaznamenávajú automaticky**: zaznamenáte ich jedným kliknutím. Projekcia na budúci mesiac zobrazí splatné položky a predpokladané čisté saldo.
- **Rozpočty:** mesačný limit na kategóriu (rozpočet hlavnej kategórie zahŕňa jej podkategórie), ukazovateľ priebehu, textový stav (v limite / blízko limitu ≥ 80 % / prekročené) a zoznam upozornení.
- **Správy:** výdavky podľa kategórií, mesačný trend (12 mesiacov), peňažný tok s celkovým zostatkom na konci mesiaca, najväčší obchodníci, medzimesačné porovnanie, zostatok na účet; každý graf má názov, popis a tabuľku. **Vytlačiť mesačnú správu** (tlačové CSS).
- **Kalkulačky:** splátka úveru (anuita a rovnaké splátky istiny, graf a úplný amortizačný plán), zložené úročenie s mesačnými vkladmi, cieľ úspor, úprava o infláciu (mieru zadávate vy), DPH (pripočítanie/odpočítanie, sadzbu zadávate vy), prevod mien (kurz zadávate vy). Každá zobrazuje vzorce, kroky s vašimi hodnotami, predpoklady a upozornenie, že výsledky sú orientačné.
- **Nastavenia:** jazyk, motív, export/import `.fff.json` (nešifrovaný alebo šifrovaný heslom), export do CSV, šifrovanie, automatické zamknutie, „Vymazať všetko“.

## Zálohy a šablóny importu (2.1.0)

- **Pripomienka.** Aplikácia nebeží na pozadí: pripomienka sa zobrazí až pri jej otvorení, ak uplynulo toľko dní a existujú nové zmeny. „Zaznamenané“ znamená iba to, že ste súbor stiahli z tohto prehliadača; aplikácia nemôže skontrolovať, kde ste ho uložili.
- **Parametre šifrovanej zálohy.** Šifrovaná záloha používa 256-bitový AES-GCM s kľúčom odvodeným z hesla pomocou PBKDF2-SHA256 (600 000 iterácií), náhodnou 16-bajtovou soľou a novým 12-bajtovým IV pri každom exporte; formát je fff-bundle-enc. Opiera sa o Web Crypto prehliadača a nebola auditovaná tretími stranami. Heslo sa neukladá a nemožno ho obnoviť.
- **Východiskové šablóny pre import CSV.** Šablóny sú východiskové body, nie oficiálne formáty. Revolut: stĺpce sú tie, ktoré verejne zdokumentovali tretie strany (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), s dátumami ako 2025-09-04 08:04:10 a desatinnou bodkou; skontrolujte ich podľa vlastného exportu (ak sú hlavičky v inom jazyku, použije sa poradie stĺpcov). Stĺpce Fee a State sú priradené, ale možnosti „preskočiť riadky, ktorých stav nie je COMPLETED“ a „odpočítať poplatok od sumy“ sú predvolene vypnuté (pozri poznámku pod priradením). BT, BCR, ING: nemáme overenú verejnú špecifikáciu; šablóna uplatňuje len obvyklé rumunské nastavenia (číslo 1.234,56 a rozpoznanie hlavičky, dátumu a oddeľovača) a priradenie potvrdzujete vy a ukladáte si vlastný profil.
- **Poplatok (voliteľné) / Stav (voliteľné) (2.2.0).** Obe možnosti sú predvolene vypnuté a nikdy sa neuplatnia samy: nevieme overiť, či suma v súbore už zahŕňa poplatok, ani ako sú stavy pomenované v jazyku vášho exportu. Použite „kontrolu zostatku“ v náhľade: ak sa po zaškrtnutí možnosti počet nezrovnalostí zníži, tento výklad zodpovedá vášmu súboru.

## Čo NErobí a jeho obmedzenia

- **Neposkytuje finančné, investičné ani daňové poradenstvo.** Kalkulačky sú orientačné a zobrazujú svoje predpoklady; nepočítajú RPMN a nezahŕňajú poplatky, poistenie ani dane.
- **Nesťahuje výmenné kurzy** a nič nesynchronizuje. Kurzy sú tie, ktoré ste zadali; správy a súčty sa prepočítavajú podľa *aktuálnych* kurzov v tabuľke, nie historických. Transakcie v menách bez zadaného kurzu sú zo súčtov vylúčené, s upozornením.
- Príjem/výdavok sa určuje podľa povahy kategórie (nekategorizované podľa znamienka); vrátenia v rámci kategórie výdavkov znižujú výdavok tejto kategórie. Prevody sú vylúčené.
- Sumy sú celé čísla v podjednotkách (centoch), s `BigInt` pre súčiny a prevody; zaokrúhľuje sa „half up“ a iba raz za operáciu (pri úveroch/úrokoch v každom období, tak ako sa zobrazuje). Meny s inou presnosťou ako 2 desatinné miesta sú známe iba pre JPY, KRW (0) a BHD, KWD (3).
- Formáty dátumu s názvami mesiacov písanými slovom sa pri importe nerozpoznávajú. CSV s viacerými účtami alebo menami v jednom súbore sa importuje do jedného vybraného účtu.
- Regulárne výrazy sa filtrujú: spätné odkazy, lookahead/lookbehind, opakované skupiny obsahujúce opakovania alebo alternácie (napr. `(a+)+`) a výrazy dlhšie ako 200 znakov sa odmietnu; potom sa každý výraz testuje vo Workeri s limitom 300 ms. Pri uplatnení má výpočet rozpočet 3 s a zastaví sa s upozornením. Heuristika môže odmietnuť aj neškodné výrazy tvaru `(foo|bar)+`; môžete ich prepísať ako `(?:…)` bez opakovania alebo pomocou viacerých pravidiel.
- Najväčší obchodníci sú zoskupení heuristicky podľa prvých slov popisu: približne.
- Úložiskom je `localStorage` (limit niekoľko MB; 20 000 transakcií zaberá ≈ 1,6 MB). Ak sa miesto minie alebo je úložisko zablokované, aplikácia viditeľne upozorní, že posledné zmeny neboli uložené. Vymazanie údajov stránky alebo strata hesla znamená stratu údajov: uchovávajte exporty.
- Import súboru `.fff.json` nahradí aktuálnu sadu (nezlúči ju).

## Súkromie

Beží lokálne a nič neodosiela. Neexistujú žiadne analytické nástroje, cookies ani sieťové požiadavky (`connect-src 'none'`). Údaje sa uchovávajú v `localStorage` pod predponou `fff.gospodar.`: `data` (súbor údajov, v čitateľnej podobe, alebo chýba, ak je šifrovaný), `enc` (šifrovaná sada), `lang`, `theme`, `backup`.

**Voliteľné šifrovanie:** uložená sada sa šifruje 256-bitovým AES-GCM (Web Crypto); kľúč sa odvodzuje z hesla pomocou PBKDF2-SHA256 so 600 000 iteráciami (≥ 310 000), náhodnou 16-bajtovou soľou a novým IV pri každom uložení. Heslo sa neukladá. Pri aktivácii sa kópia v čitateľnej podobe z prehliadača vymaže. **Ak heslo stratíte, šifrované údaje sú natrvalo stratené; obnova neexistuje.** Nešifrované údaje budú napriek tomu v pamäti stránky, kým je aplikácia odomknutá; zamknutie (ručné alebo automatické) ich zo stránky odstráni. Nešifrované exporty `.fff.json` obsahujú všetko, čo ste zadali; existuje aj export šifrovaný heslom.

## Formáty

- **Import:** CSV/TSV/text, UTF-8 (s BOM alebo bez), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; polia v úvodzovkách (vrátane `""` a zalomení riadkov vo vnútri poľa), ukončovače CRLF alebo LF.
- **Export:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; štandardný štýl `,` a `.` alebo regionálny Excel `;` a `,`; hodnoty, ktoré by sa dali zameniť za vzorce, majú predponu apostrof) a `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Šifrovaný variant: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, kde otvoreným textom je celý vyššie uvedený balík.

## Technické

- Jediný `index.html` (vložený HTML, CSS a JS), bez knižníc, bez `eval`, bez vložených obslužných funkcií. CSP: štandardný vzorec katalógu (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), bez odchýlok. `worker-src blob:` slúži na test času regulárnych výrazov (Worker z Blobu) a na lokálne generované stiahnutia; `style-src 'unsafe-inline'` slúži na šírky ukazovateľov priebehu.
- Výpočty úverov/úrokov používajú 40-ciferný aritmetický formát s pevnou rádovou čiarkou pomocou `BigInt`; anuita = P·r·(1+r)ⁿ/((1+r)ⁿ−1), pričom mesačný úrok sa zaokrúhľuje v každom období a posledná splátka sa upraví.
- Pravidlá kompaktného ukladania: transakcie sa ukladajú ako polia, takže 20 000 riadkov sa pohodlne zmestí do `localStorage`.
- Testy: `node tests/test.mjs` (Playwright, Chromium, sieť zablokovaná). Pokrytie: presné výpočty (splátky úveru, zložené úročenie, cieľ, inflácia, DPH a kurzy porovnané s nezávislým orákulom napísaným v Pythone s presnými racionálnymi číslami (`fractions`), `tests/gen_oracle.py` → `tests/oracle.json`), realistické importy CSV zapísané v teste (diakritika, úvodné riadky, debet/kredit, UTF-8/BOM, tabulátor, Windows-1250, rôzne formáty čísel a dátumov, neplatné riadky), duplikáty a vrátenie importu, profily, pravidlá (vrátane odmietnutých nebezpečných výrazov), viacero mien a prevody, rýchle pridanie z klávesnice, rozpočty, opakované (krátke mesiace, priestupný rok), správy a tlač, šifrovanie/dešifrovanie (nič v čitateľnej podobe v `localStorage`, nesprávne heslo, zmena, vypnutie), export/import, 20 000 transakcií, 8 jazykov, axe-core 0 porušení (vrátane dialógov, svetlého a tmavého motívu), žiadne pretekanie pri 360×740 a 1280×800, klávesnica, `prefers-reduced-motion`.

## Tretie strany

Neobsahuje žiadny kód tretích strán. Playwright a axe-core sa používajú v testoch (axe-core sa vkladá iba v testoch).

## Preklady

Referenčným jazykom je rumunčina. Angličtina vznikla spolu s rumunčinou, ale nebola overená rodeným hovorcom; **francúzština, taliančina, španielčina, portugalčina, maďarčina a nemčina sú strojové preklady, neoverené rodenými hovorcami.** Opravy sú vítané. Predvolené kategórie a ukážkové údaje zostávajú v rumunčine (sú to údaje, upraviteľné).

## Licencia

MIT — pozri súbor `LICENSE` v koreňovom adresári repozitára.

## História

- 2.2.0 — 2026-10-27: import CSV: voliteľné stĺpce „Poplatok“ (odpočítať od sumy) a „Stav“ (filter), predvolene vypnuté; šablóna Revolut ich priraďuje, ale nezapína.
- 2.1.0 — 2026-10-27: pripomienka zálohy, zdokumentované parametre šifrovanej zálohy, východiskové šablóny pre import (Revolut; BT, BCR, ING označené „formát na overenie“).
- 2.0.0 — 2026-10-26: pravidlá kategorizácie naučené z histórie a mesačná prognóza zostatku.
- 1.0.0 — 2026-10-14: prvé vydanie.
