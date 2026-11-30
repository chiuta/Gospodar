# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilna · **Offline:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar je kućni proračun koji radi lokalno, u jednoj HTML datoteci, bez računa i bez sinkronizacije. Vodi račune (tekući račun, gotovina, kartica, štednja), kategorije s potkategorijama (zadani rumunjski skup, može se uređivati), transakcije s oznakama i bilješkama, prijenose među računima i iznose u više valuta s ručno unesenim tečajevima. Uvozi CSV izvatke pomoću čarobnjaka za mapiranje stupaca, primjenjuje pravila kategorizacije, prati ponavljajuće transakcije i mjesečne proračune, izrađuje izvješća (SVG grafikoni) i uključuje šest kalkulatora s transparentnim formulama. Podaci su osjetljivi i ostaju u ovom pregledniku; šifriranje spremljenog skupa lozinkom je neobavezno.

![screenshot](screenshot.en.png)

**Aplikacija uživo:** https://chiuta.github.io/apps/Gospodar/

## Kako se koristi

- **Početak:** „Učitaj primjer“ (demo podaci, s primjerima tečajeva, ne stvarnima) ili „Dodaj račun“. Osnovna valuta je prema zadanim postavkama RON (Računi › Valute i tečajevi).
- **Transakcije:** datum, vrsta (rashod/prihod) i iznos (možete upisati i `-50` ili `+50`), opis, kategorija (ili „automatski, prema pravilima“), račun, oznake, bilješka. Filtri (tekst, račun, kategorija, vrsta, raspon, oznaka), skupni odabir, izvoz u CSV. **Brzo dodavanje:** tipka `n` (ili gumb) otvara obrazac u kojem Enter sprema, a vi ostajete za sljedeću transakciju.
- **Prijenosi:** između dvaju računa; ako se valute razlikuju, dolazni iznos predlaže se prema tečaju koji ste unijeli i možete ga ispraviti. Prijenos se ne ubraja u prihode/rashode.
- **Uvoz CSV-a:** odaberete datoteku (ili zalijepite tekst) i odredišni račun. Aplikacija prepoznaje separator (`,` `;` tabulator), kodiranje (UTF-8 / Windows-1250 putem `TextDecoder`; možete nametnuti i Windows-1252, ISO-8859-2, UTF-16), uvodne retke, zaglavlje, format brojeva (`1.234,56` naspram `1,234.56`) i format datuma (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), a zatim pretpostavlja mapiranje. Vi potvrđujete: datum, iznos s predznakom **ili** odvojeno duguje/potražuje, opis (do dva stupca), saldo (samo provjera dosljednosti). Pregled prikazuje svaki redak sa statusom (U redu / pogreška / duplikat) i koliko će se redaka automatski kategorizirati. Uvozi se mogu poništiti po skupinama.
- **Profili uvoza:** naziv + vaše mapiranje (stupci prema nazivu zaglavlja ili poziciji, separator, kodiranje, formati). Profil je samo vaša vlastita postavka; **nije službeni format nijedne banke** i aplikacija to ne tvrdi.
- **Duplikati:** ključ je datum + iznos + normalizirani opis (bez dijakritika i velikih slova, bez znakova). Legitimni identični retci istog dana (npr. dva jednaka podizanja) se broje: pri ponovnom uvozu redak je duplikat samo ako već postoji toliko kopija.
- **Pravila kategorizacije:** „sadrži“ (pojmovi odvojeni znakom `;`, neovisno o dijakriticima) ili regularni izraz, uz iznos u rasponu (apsolutna vrijednost), vrstu, račun, dodijeljenu kategoriju i dodane oznake. Pobjeđuje prvo pravilo koje se podudara; redoslijed se mijenja pomoću ↑ ↓. Primjenjuju se pri uvozu, pri brzom dodavanju i na zahtjev (na nekategorizirane ili na sve), uz pregled učinka i poništavanje.
- **Ponavljajuće:** najamnina, plaća, pretplate (dnevno/tjedno/mjesečno/godišnje, interval, kraj, pauza). Dospjele stavke **ne bilježe se automatski**: jedan klik ih bilježi. Projekcija za sljedeći mjesec prikazuje dospjele stavke i projicirani neto iznos.
- **Proračuni:** mjesečno ograničenje po kategoriji (proračun glavne kategorije uključuje njezine potkategorije), traka napretka, tekstualni status (unutar ograničenja / blizu ograničenja ≥ 80 % / prekoračeno) i popis upozorenja.
- **Izvješća:** rashodi po kategorijama, mjesečni trend (12 mjeseci), novčani tok s ukupnim saldom na kraju mjeseca, najveći trgovci, usporedba mjeseca s mjesecom, saldo po računu; svaki grafikon ima naslov, opis i tablicu. **Ispis mjesečnog izvješća** (CSS za ispis).
- **Kalkulatori:** rata kredita (anuitet i jednake otplate glavnice, grafikon i potpuni amortizacijski plan), složena kamata s mjesečnim uplatama, cilj štednje, usklada za inflaciju (stopu unosite vi), PDV (dodavanje/uklanjanje, stopu unosite vi), pretvorba valuta (tečaj unosite vi). Svaki prikazuje formule, korake s vašim vrijednostima, pretpostavke i upozorenje da su rezultati okvirni.
- **Postavke:** jezik, tema, izvoz/uvoz `.fff.json` (nešifriran ili šifriran lozinkom), izvoz u CSV, šifriranje, automatsko zaključavanje, „Izbriši sve“.

## Sigurnosne kopije i predlošci uvoza (2.1.0)

- **Podsjetnik.** Aplikacija ne radi u pozadini: podsjetnik se pojavljuje tek kad je otvorite, ako je prošlo toliko dana i ako ima novih promjena. „Zabilježeno“ samo znači da ste datoteku preuzeli iz ovog preglednika; aplikacija ne može provjeriti gdje ste je pohranili.
- **Parametri šifrirane sigurnosne kopije.** Šifrirana sigurnosna kopija koristi 256-bitni AES-GCM s ključem izvedenim iz lozinke pomoću PBKDF2-SHA256 (600 000 iteracija), nasumičnom 16-bajtnom soli i novim 12-bajtnim IV-om pri svakom izvozu; format je fff-bundle-enc. Oslanja se na Web Crypto preglednika i nije je revidirala treća strana. Lozinka se ne pohranjuje i ne može se povratiti.
- **Početni predlošci za uvoz CSV-a.** Predlošci su polazišta, a ne službeni formati. Revolut: stupci su oni koje su javno dokumentirale treće strane (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), s datumima poput 2025-09-04 08:04:10 i decimalnom točkom; provjerite ih prema vlastitom izvozu (ako su zaglavlja na drugom jeziku, koristi se redoslijed stupaca). Stupci Fee i State su mapirani, ali opcije „preskoči retke čije stanje nije COMPLETED“ i „oduzmi naknadu od iznosa“ prema zadanim su postavkama isključene (vidi napomenu ispod mapiranja). BT, BCR, ING: nemamo provjerenu javnu specifikaciju; predložak primjenjuje samo uobičajene rumunjske postavke (broj 1.234,56 i prepoznavanje zaglavlja, datuma i separatora), a vi potvrđujete mapiranje i spremate vlastiti profil.
- **Naknada (neobavezno) / Stanje/status (neobavezno) (2.2.0).** Obje su opcije prema zadanim postavkama isključene i nikad se ne primjenjuju same: ne možemo provjeriti uključuje li iznos u datoteci već naknadu, niti kako su stanja nazvana na jeziku vašeg izvoza. Koristite „provjeru salda“ u pregledu: ako se broj nepodudaranja smanji nakon što označite opciju, to tumačenje odgovara vašoj datoteci.

## Što NE radi i njegova ograničenja

- **Ne daje financijske, investicijske ni porezne savjete.** Kalkulatori su okvirni i prikazuju svoje pretpostavke; ne izračunavaju EKS/APRC i ne uključuju naknade, osiguranje ni poreze.
- **Ne preuzima tečajeve** i ništa ne sinkronizira. Tečajevi su oni koje ste unijeli; izvješća i zbrojevi preračunavaju se prema *trenutnim* tečajevima u tablici, a ne povijesnima. Transakcije u valutama bez unesenog tečaja isključene su iz zbrojeva, uz upozorenje.
- Prihod/rashod određuje se prema prirodi kategorije (nekategorizirani prema predznaku); povrati unutar kategorije rashoda smanjuju rashod te kategorije. Prijenosi su isključeni.
- Iznosi su cijeli brojevi u podjedinicama (centima), uz `BigInt` za umnoške i pretvorbe; zaokruživanje je „half up“ i obavlja se samo jednom po operaciji (kod kredita/kamata, u svakom razdoblju, kako je prikazano). Valute s preciznošću različitom od 2 decimale poznate su samo za JPY, KRW (0) i BHD, KWD (3).
- Formati datuma s nazivima mjeseci slovima ne prepoznaju se pri uvozu. CSV s više računa ili valuta u jednoj datoteci uvozi se u jedan odabrani račun.
- Regularni izrazi se filtriraju: povratne reference, lookahead/lookbehind, ponavljane skupine koje sadrže ponavljanja ili alternacije (npr. `(a+)+`) i izrazi dulji od 200 znakova odbijaju se; zatim se svaki izraz testira u Workeru s ograničenjem od 300 ms. Pri primjeni izračun ima proračun od 3 s i zaustavlja se uz upozorenje. Heuristika može odbiti i bezopasne izraze oblika `(foo|bar)+`; možete ih prepisati kao `(?:…)` bez ponavljanja ili s više pravila.
- Najveći trgovci grupiraju se heuristički prema prvim riječima opisa: približno.
- Pohrana je `localStorage` (ograničenje od nekoliko MB; 20 000 transakcija zauzima ≈ 1,6 MB). Ako ponestane prostora ili je pohrana blokirana, aplikacija vidljivo upozorava da posljednje promjene nisu spremljene. Brisanje podataka web-mjesta ili izgubljena lozinka znači izgubljene podatke: čuvajte izvoze.
- Uvoz datoteke `.fff.json` zamjenjuje trenutni skup (ne spaja ga).

## Privatnost

Radi lokalno i ništa ne šalje. Nema analitike, kolačića ni mrežnih zahtjeva (`connect-src 'none'`). Podaci se čuvaju u `localStorage` s prefiksom `fff.gospodar.`: `data` (skup podataka, u čistom tekstu, ili odsutan ako je šifriran), `enc` (šifrirani skup), `lang`, `theme`, `backup`.

**Neobavezno šifriranje:** spremljeni skup šifrira se 256-bitnim AES-GCM-om (Web Crypto); ključ se izvodi iz lozinke pomoću PBKDF2-SHA256 sa 600 000 iteracija (≥ 310 000), nasumičnom 16-bajtnom soli i novim IV-om pri svakom spremanju. Lozinka se ne pohranjuje. Pri aktivaciji se kopija u čistom tekstu briše iz preglednika. **Ako izgubite lozinku, šifrirani podaci trajno su izgubljeni; oporavka nema.** Nešifrirani podaci ipak će biti u memoriji stranice dok je aplikacija otključana; zaključavanje (ručno ili automatsko) uklanja ih sa stranice. Nešifrirani izvozi `.fff.json` sadrže sve što ste unijeli; postoji i izvoz šifriran lozinkom.

## Formati

- **Uvoz:** CSV/TSV/tekst, UTF-8 (s BOM-om ili bez), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; polja u navodnicima (uključujući `""` i prijelome redaka unutar polja), završetci CRLF ili LF.
- **Izvoz:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; standardni stil `,` i `.` ili regionalni Excel `;` i `,`; vrijednostima koje bi se mogle zamijeniti s formulama dodaje se apostrof ispred) i `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Šifrirana varijanta: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, gdje je otvoreni tekst cijeli gornji paket.

## Tehnički podaci

- Jedan `index.html` (ugrađeni HTML, CSS i JS), bez biblioteka, bez `eval`, bez ugrađenih rukovatelja. CSP: standardna formula kataloga (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), bez odstupanja. `worker-src blob:` služi testu vremena regularnih izraza (Worker iz Bloba) i lokalno generiranim preuzimanjima; `style-src 'unsafe-inline'` služi širinama traka napretka.
- Izračuni kredita/kamata koriste aritmetiku s fiksnim zarezom od 40 znamenaka pomoću `BigInt`; anuitet = P·r·(1+r)ⁿ/((1+r)ⁿ−1), pri čemu se mjesečna kamata zaokružuje u svakom razdoblju, a posljednja rata se prilagođava.
- Pravila kompaktne pohrane: transakcije se spremaju kao nizovi, tako da 20 000 redaka udobno stane u `localStorage`.
- Testovi: `node tests/test.mjs` (Playwright, Chromium, mreža blokirana). Pokrivenost: točni izračuni (rate kredita, složena kamata, cilj, inflacija, PDV i tečajevi uspoređeni s neovisnim oraklom napisanim u Pythonu s točnim racionalnim brojevima (`fractions`), `tests/gen_oracle.py` → `tests/oracle.json`), realistični uvozi CSV-a zapisani u testu (dijakritici, uvodni retci, duguje/potražuje, UTF-8/BOM, tabulator, Windows-1250, različiti formati brojeva i datuma, neispravni retci), duplikati i poništavanje uvoza, profili, pravila (uključujući odbijene opasne izraze), više valuta i prijenosi, brzo dodavanje s tipkovnice, proračuni, ponavljajuće (kratki mjeseci, prijestupna godina), izvješća i ispis, šifriranje/dešifriranje (ništa u čistom tekstu u `localStorage`, pogrešna lozinka, promjena, isključivanje), izvoz/uvoz, 20 000 transakcija, 8 jezika, axe-core 0 povreda (uključujući dijaloge, svijetlu i tamnu temu), bez preljeva pri 360×740 i 1280×800, tipkovnica, `prefers-reduced-motion`.

## Treće strane

Ne sadrži kod trećih strana. Playwright i axe-core koriste se u testovima (axe-core se ubacuje samo u testovima).

## Prijevodi

Rumunjski je referentni jezik. Engleski je napisan zajedno s rumunjskim, ali ga nije provjerio izvorni govornik; **francuski, talijanski, španjolski, portugalski, mađarski i njemački strojni su prijevodi, koje izvorni govornici nisu provjerili.** Ispravci su dobrodošli. Zadane kategorije i demo podaci ostaju na rumunjskom (podaci su, mogu se uređivati).

## Licencija

MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Povijest

- 2.2.0 — 2026-10-27: uvoz CSV-a: neobavezni stupci „Naknada“ (oduzima se od iznosa) i „Stanje“ (filtar), prema zadanim postavkama isključeni; predložak Revolut mapira ih, ali ih ne uključuje.
- 2.1.0 — 2026-10-27: podsjetnik za sigurnosnu kopiju, dokumentirani parametri šifrirane sigurnosne kopije, početni predlošci za uvoz (Revolut; BT, BCR, ING označeni „format za provjeru“).
- 2.0.0 — 2026-10-26: pravila kategorizacije naučena iz povijesti i mjesečna prognoza salda.
- 1.0.0 — 2026-10-14: prvo izdanje.
