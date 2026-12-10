# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar to budżet domowy działający lokalnie, w jednym pliku HTML, bez konta i bez synchronizacji. Prowadzi rachunki (rachunek bieżący, gotówka, karta, oszczędności), kategorie z podkategoriami (domyślny zestaw rumuński, edytowalny), transakcje z tagami i notatkami, przelewy między rachunkami oraz kwoty w kilku walutach z ręcznie wpisywanymi kursami wymiany. Importuje wyciągi CSV za pomocą kreatora mapowania kolumn, stosuje reguły kategoryzacji, śledzi transakcje cykliczne i budżety miesięczne, tworzy raporty (wykresy SVG) i zawiera sześć kalkulatorów z przejrzystymi wzorami. Dane są wrażliwe i pozostają w tej przeglądarce; szyfrowanie zapisanego zestawu hasłem jest opcjonalne.

![screenshot](screenshot.en.png)

**Aplikacja online:** https://chiuta.github.io/apps/Gospodar/

## Jak używać

- **Pierwsze kroki:** „Wczytaj przykład” (dane demonstracyjne, z przykładowymi kursami wymiany, nie rzeczywistymi) lub „Dodaj rachunek”. Domyślną walutą bazową jest RON (Rachunki › Waluty i kursy).
- **Transakcje:** data, typ (wydatek/przychód) i kwota (można też wpisać `-50` lub `+50`), opis, kategoria (lub „automatycznie, według reguł”), rachunek, tagi, notatka. Filtry (tekst, rachunek, kategoria, typ, zakres, tag), zaznaczanie zbiorcze, eksport CSV. **Szybkie dodawanie:** klawisz `n` (lub przycisk) otwiera formularz, w którym Enter zapisuje, a Ty zostajesz, by wprowadzić kolejną transakcję.
- **Przelewy:** między dwoma rachunkami; jeśli waluty się różnią, kwota przychodząca jest proponowana na podstawie wpisanego kursu wymiany i możesz ją poprawić. Przelew nie wlicza się do przychodów/wydatków.
- **Import CSV:** wybierasz plik (lub wklejasz tekst) i rachunek docelowy. Aplikacja wykrywa separator (`,` `;` tabulator), kodowanie (UTF-8 / Windows-1250 przez `TextDecoder`; możesz też wymusić Windows-1252, ISO-8859-2, UTF-16), wiersze wstępne, nagłówek, format liczb (`1.234,56` vs `1,234.56`) i format daty (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`), a następnie zgaduje mapowanie. Ty potwierdzasz: datę, kwotę ze znakiem **lub** oddzielne obciążenie/uznanie, opis (do dwóch kolumn), saldo (tylko kontrola spójności). Podgląd pokazuje każdy wiersz wraz ze statusem (OK / błąd / duplikat) oraz ile wierszy zostanie skategoryzowanych automatycznie. Importy można cofać partiami.
- **Profile importu:** nazwa + Twoje mapowanie (kolumny według nazwy nagłówka lub pozycji, separator, kodowanie, formaty). Profil to wyłącznie Twoje własne ustawienie; **nie jest oficjalnym formatem żadnego banku** i aplikacja nie twierdzi inaczej.
- **Duplikaty:** kluczem jest data + kwota + znormalizowany opis (bez znaków diakrytycznych i wielkich liter, bez znaków). Uprawnione identyczne wiersze w tym samym dniu (np. dwie równe wypłaty) są zliczane: przy ponownym imporcie wiersz jest duplikatem tylko wtedy, gdy istnieje już tyle samo kopii.
- **Reguły kategoryzacji:** „zawiera” (terminy oddzielone `;`, bez rozróżniania znaków diakrytycznych) lub wyrażenie regularne, a także kwota z przedziału (wartość bezwzględna), typ, rachunek, przypisana kategoria i dodawane tagi. Wygrywa pierwsza pasująca reguła; kolejność zmienia się przyciskami ↑ ↓. Są stosowane przy imporcie, przy szybkim dodawaniu i na żądanie (do nieskategoryzowanych lub do wszystkich), z podglądem skutku i możliwością cofnięcia.
- **Cykliczne:** czynsz, wynagrodzenie, subskrypcje (codziennie/co tydzień/co miesiąc/co rok, interwał, koniec, wstrzymanie). Należne pozycje **nie są księgowane automatycznie**: jedno kliknięcie je rejestruje. Prognoza na następny miesiąc pokazuje należne pozycje i przewidywany wynik netto.
- **Budżety:** miesięczny limit na kategorię (budżet kategorii głównej obejmuje jej podkategorie), pasek postępu, tekst statusu (w limicie / blisko limitu ≥ 80% / przekroczony) i lista ostrzeżeń.
- **Raporty:** wydatki według kategorii, trend miesięczny (12 miesięcy), przepływy pieniężne z łącznym saldem na koniec miesiąca, najwięksi kontrahenci, porównanie miesiąc do miesiąca, saldo na rachunek; każdy wykres ma tytuł, opis i tabelę. **Drukuj raport miesięczny** (CSS do druku).
- **Kalkulatory:** rata kredytu (raty annuitetowe i raty malejące o równej części kapitałowej, wykres i pełny harmonogram spłat), procent składany z miesięcznymi wpłatami, cel oszczędnościowy, korekta o inflację (stopę wpisujesz Ty), VAT (dodawanie/odejmowanie, stawkę wpisujesz Ty), przeliczanie walut (kurs wpisujesz Ty). Każdy pokazuje wzory, kroki z Twoimi wartościami, założenia i ostrzeżenie, że wyniki mają charakter orientacyjny.
- **Ustawienia:** język, motyw, eksport/import `.fff.json` (niezaszyfrowany lub zaszyfrowany hasłem), eksport CSV, szyfrowanie, automatyczna blokada, „Usuń wszystko”.

## Kopia zapasowa i szablony importu (2.1.0)

- **Przypomnienie.** Aplikacja nie działa w tle: przypomnienie pojawia się tylko po jej otwarciu, jeśli upłynęła określona liczba dni i są nowe zmiany. „Zapisano” oznacza jedynie, że plik został pobrany z tej przeglądarki; aplikacja nie może sprawdzić, gdzie go przechowujesz.
- **Parametry zaszyfrowanej kopii zapasowej.** Zaszyfrowana kopia zapasowa używa 256-bitowego AES-GCM, z kluczem wyprowadzanym z hasła przez PBKDF2-SHA256 (600 000 iteracji), losową 16-bajtową solą i nowym 12-bajtowym IV przy każdym eksporcie; format to fff-bundle-enc. Opiera się na Web Crypto przeglądarki i nie została poddana audytowi stron trzecich. Hasło nie jest przechowywane i nie można go odzyskać.
- **Szablony startowe do importu CSV.** Szablony to punkty wyjścia, a nie oficjalne formaty. Revolut: kolumny są tymi, które publicznie udokumentowały osoby trzecie (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), z datami w rodzaju 2025-09-04 08:04:10 i kropką dziesiętną; sprawdź je z własnym eksportem (jeśli nagłówki są w innym języku, używana jest kolejność kolumn). Kolumny Fee i State są zmapowane, ale opcje „pomiń wiersze, których stan jest inny niż COMPLETED” i „odejmij opłatę od kwoty” są domyślnie wyłączone (zob. uwaga pod mapowaniem). BT, BCR, ING: nie mamy zweryfikowanej publicznej specyfikacji; szablon stosuje jedynie zwykłe ustawienia rumuńskie (liczba 1.234,56 oraz wykrywanie nagłówka, daty i separatora), a Ty potwierdzasz mapowanie i zapisujesz własny profil.
- **Opłata (opcjonalnie) / Stan/status (opcjonalnie) (2.2.0).** Obie opcje są domyślnie wyłączone i nigdy nie włączają się same: nie możemy zweryfikować, czy kwota w pliku zawiera już opłatę, ani jak nazwane są stany w języku Twojego eksportu. Skorzystaj z „kontroli salda” w podglądzie: jeśli liczba rozbieżności maleje po zaznaczeniu opcji, ta interpretacja pasuje do Twojego pliku.

## Czego NIE robi i jakie ma ograniczenia

- **Nie udziela porad finansowych, inwestycyjnych ani podatkowych.** Kalkulatory mają charakter orientacyjny i wyświetlają swoje założenia; nie obliczają RRSO/APRC i nie uwzględniają opłat, ubezpieczeń ani podatków.
- **Nie pobiera kursów wymiany** i niczego nie synchronizuje. Kursy są takie, jakie wpisałeś/wpisałaś; raporty i sumy przeliczają według *bieżących* kursów z tabeli, a nie historycznych. Transakcje w walutach bez wpisanego kursu są wyłączone z sum, z ostrzeżeniem.
- Przychód/wydatek określa charakter kategorii (w przypadku nieskategoryzowanych — znak); zwroty w kategorii wydatków pomniejszają wydatek tej kategorii. Przelewy są wyłączone.
- Kwoty są liczbami całkowitymi w jednostkach podrzędnych (centach), z użyciem `BigInt` dla iloczynów i przeliczeń; zaokrąglanie jest „half up” i wykonywane tylko raz na operację (dla kredytów/odsetek — w każdym okresie, tak jak wyświetlane). Waluty o dokładności innej niż 2 miejsca po przecinku są znane tylko dla JPY, KRW (0) oraz BHD, KWD (3).
- Formaty dat z nazwami miesięcy zapisanymi literami nie są rozpoznawane przy imporcie. CSV z kilkoma rachunkami lub walutami w jednym pliku jest importowany do jednego wybranego rachunku.
- Wyrażenia regularne są filtrowane: odwołania wsteczne, lookahead/lookbehind, powtarzane grupy zawierające powtórzenia lub alternatywy (np. `(a+)+`) oraz wyrażenia dłuższe niż 200 znaków są odrzucane; następnie każde wyrażenie jest testowane w Workerze z limitem 300 ms. Podczas stosowania obliczenia mają budżet 3 s i kończą się ostrzeżeniem. Heurystyka może też odrzucić nieszkodliwe wyrażenia postaci `(foo|bar)+`; możesz je przepisać jako `(?:…)` bez powtórzenia lub za pomocą kilku reguł.
- Najwięksi kontrahenci są grupowani heurystycznie według pierwszych słów opisu: w przybliżeniu.
- Magazyn to `localStorage` (limit kilku MB; 20 000 transakcji zajmuje ≈ 1,6 MB). Jeśli zabraknie miejsca lub magazyn jest zablokowany, aplikacja wyraźnie ostrzega, że ostatnie zmiany nie zostały zapisane. Wyczyszczenie danych witryny lub utrata hasła oznacza utratę danych: przechowuj eksporty.
- Import pliku `.fff.json` zastępuje bieżący zestaw (nie scala go).

## Prywatność

Działa lokalnie i niczego nie wysyła. Nie ma analityki, plików cookie ani żądań sieciowych (`connect-src 'none'`). Dane są przechowywane w `localStorage` pod prefiksem `fff.gospodar.`: `data` (zbiór danych, jawnym tekstem, lub brak, jeśli zaszyfrowany), `enc` (zbiór zaszyfrowany), `lang`, `theme`, `backup`.

**Opcjonalne szyfrowanie:** zapisany zestaw jest szyfrowany 256-bitowym AES-GCM (Web Crypto); klucz jest wyprowadzany z hasła przez PBKDF2-SHA256 z 600 000 iteracji (≥ 310 000), losową 16-bajtową solą i nowym IV przy każdym zapisie. Hasło nie jest przechowywane. Po włączeniu kopia jawnym tekstem jest usuwana z przeglądarki. **Jeśli utracisz hasło, zaszyfrowane dane przepadną bezpowrotnie; nie ma możliwości odzyskania.** Dane niezaszyfrowane będą jednak w pamięci strony, dopóki aplikacja jest odblokowana; zablokowanie (ręczne lub automatyczne) usuwa je ze strony. Niezaszyfrowane eksporty `.fff.json` zawierają wszystko, co wprowadziłeś/wprowadziłaś; istnieje również eksport zaszyfrowany hasłem.

## Formaty

- **Import:** CSV/TSV/tekst, UTF-8 (z BOM lub bez), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; pola w cudzysłowach (w tym `""` i podziały wierszy wewnątrz pola), zakończenia CRLF lub LF.
- **Eksport:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; styl standardowy `,` i `.` lub regionalny Excel `;` i `,`; wartości, które mogłyby zostać pomylone z formułami, są poprzedzone apostrofem) oraz `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Wariant zaszyfrowany: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, gdzie tekstem jawnym jest cały powyższy pakiet.

## Techniczne

- Jeden `index.html` (wbudowany HTML, CSS i JS), bez bibliotek, bez `eval`, bez wbudowanych handlerów. CSP: standardowa formuła katalogu (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), bez odstępstw. `worker-src blob:` służy do testu czasu wyrażeń regularnych (Worker z Blob) i lokalnie generowanych pobrań; `style-src 'unsafe-inline'` służy do szerokości pasków postępu.
- Obliczenia kredytów/odsetek używają 40-cyfrowej arytmetyki stałoprzecinkowej z `BigInt`; annuitet = P·r·(1+r)ⁿ/((1+r)ⁿ−1), z miesięcznymi odsetkami zaokrąglanymi w każdym okresie i ostatnią ratą korygowaną.
- Zwarte reguły przechowywania: transakcje są zapisywane jako tablice, tak aby 20 000 wierszy swobodnie mieściło się w `localStorage`.
- Testy: `node tests/test.mjs` (Playwright, Chromium, sieć zablokowana). Zakres: dokładne obliczenia (raty kredytu, procent składany, cel, inflacja, VAT i kursy walut porównane z niezależnym wzorcem napisanym w Pythonie na dokładnych ułamkach (`fractions`), `tests/gen_oracle.py` → `tests/oracle.json`), realistyczne importy CSV zapisane w teście (znaki diakrytyczne, wiersze wstępne, obciążenie/uznanie, UTF-8/BOM, tabulator, Windows-1250, różne formaty liczb i dat, nieprawidłowe wiersze), duplikaty i cofanie importu, profile, reguły (w tym odrzucone niebezpieczne wyrażenia), wiele walut i przelewy, szybkie dodawanie z klawiatury, budżety, transakcje cykliczne (krótkie miesiące, rok przestępny), raporty i drukowanie, szyfrowanie/odszyfrowanie (nic jawnym tekstem w `localStorage`, błędne hasło, zmiana, wyłączenie), eksport/import, 20 000 transakcji, 8 języków, axe-core 0 naruszeń (w tym okna dialogowe, motyw jasny i ciemny), brak przepełnienia przy 360×740 i 1280×800, klawiatura, `prefers-reduced-motion`.

## Strony trzecie

Nie zawiera kodu stron trzecich. Playwright i axe-core są używane w testach (axe-core wstrzykiwany tylko w testach).

## Tłumaczenia

Językiem referencyjnym jest rumuński. Angielski powstał razem z rumuńskim, ale nie został zweryfikowany przez native speakera; **francuski, włoski, hiszpański, portugalski, węgierski i niemiecki to tłumaczenia maszynowe, niezweryfikowane przez native speakerów.** Poprawki są mile widziane. Domyślne kategorie i dane demonstracyjne pozostają po rumuńsku (są to dane, edytowalne).

## Licencja

MIT — zob. plik `LICENSE` w katalogu głównym repozytorium.

## Historia

- 2.2.0 — 2026-10-27: import CSV: opcjonalne kolumny „Fee” (odejmowana od kwoty) i „State” (filtr), domyślnie wyłączone; szablon Revolut je mapuje, ale nie włącza.
- 2.1.0 — 2026-10-27: przypomnienie o kopii zapasowej, udokumentowane parametry zaszyfrowanej kopii zapasowej, szablony startowe do importu (Revolut; BT, BCR, ING oznaczone „format do zweryfikowania”).
- 2.0.0 — 2026-10-26: reguły kategoryzacji uczone z historii i prognoza salda miesiąc po miesiącu.
- 1.0.0 — 2026-10-14: pierwsze wydanie.
