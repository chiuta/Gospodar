# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Soñki yañartma:** 2026-11-22

**Allı:** istikrarlı · **Oflayn:** tam

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar — hesapsız ve sinhronizasiyasız, bir HTML dosyası içinde mahalliy çalışqan bir aile bütçesidir. O, hesaplarnı (cari hesap, nağd pul, kart, tasarruf), alt kategoriyalı kategoriyalarnı (tüzetilip olğan, Rumıncha ögceden berilgen bir toplam), etiketli ve notlı işlemlerni, hesaplar arası transferlerni ve elnen kirsetilgen kurslı bir qaç valyutadaki meblağlarnı saqlay. CSV ekstrelerini sütun eşleştirme ustası vastasınen ithal ete, kategoriyalaştırma qaidelerini qollana, tekrarlanğan işlemlerni ve aylıq bütçelerni közete, raporlar (SVG grafikler) azırlay ve şeffaf formulalı altı hesaplayıcını ihtiva ete. Malümatlar nazik olıp, bu brauzerde qala; saqlanğan toplamnıñ parol ile şifrelenmesi ihtiyariydir.

![screenshot](screenshot.en.png)

**Canlı ilova:** https://chiuta.github.io/apps/Gospodar/

## Nasıl qullanılır

- **Başlamaq:** "Load example" (real olmağan nümune kurslı demo malümatlar) yaki "Add account". Esas valyuta ögceden RON'dır (Accounts › Currencies and rates).
- **İşlemler:** tarih, tür (masraf/gelir) ve meblağ (`-50` yaki `+50` de yazıp olasıñız), añlatma, kategoriya (yaki "avtomatik, qaidelerge köre"), hesap, etiketler, not. Süzgüçler (metin, hesap, kategoriya, tür, aralıq, etiket), toplu saylav, CSV ihracı. **Tez ekleme:** `n` tuşu (yaki düğme) Enter'nıñ saqlağan ve sıradaki işlem içün qalğan bir forma açar.
- **Transferler:** eki hesap arasında; valyutalar farqlı olsa, kelgen meblağ siz kirsetken kurstan teklif etile ve siz onı düzeltip olasıñız. Transfer gelir/masraflarğa sayılmaz.
- **CSV ithalı:** dosyanı (yaki metinni yapıştırıp) ve maqsat hesapnı saylaysıñız. İlova ayırıcını (`,` `;` tab), kodlamanı (`TextDecoder` vastasınen UTF-8 / Windows-1250; Windows-1252, ISO-8859-2, UTF-16'nı da zorlap olasıñız), başlıqtan evelki satırlarnı, başlıqnı, sayı biçimini (`1.234,56` ve `1,234.56`) ve tarih biçimini (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`) añlay, soñra eşleştirmeni tahmin ete. Siz tasdıqlaysıñız: tarih, işaretli meblağ **yaki** ayrı borç/alacaq, añlatma (eñ çoq eki sütun), qalıq (yalıñız tutarlılıq teşkerüvi içün). Ögkörüv er satırnı vaziyeti ile (OK / hata / tekrar) ve qaç satırnıñ avtomatik kategoriyalaştırılacağını köstere. İthallar toplu olaraq keri alına bilir.
- **İthal profilleri:** ad + siziñ eşleştirmeñiz (başlıq adına yaki mevkige köre sütunlar, ayırıcı, kodlama, biçimler). Profil — yalıñız öz sazlamañızdır; **o, ere bir bankanıñ resmiy biçimi degildir** ve ilova bunıñ aksini iddia etmey.
- **Tekrarlar:** açar — tarih + meblağ + normallaştırılğan añlatma (diakritiksiz ve büyük arifsiz, işaretsiz). Aynı kün içindeki meşru oxşaş satırlar (meselâ eki teñ para çıqarıv) sayıla: ekden ithalde bir satır, yalıñız şu qadar nusha endi bar ise tekrar sayıla.
- **Kategoriyalaştırma qaideleri:** "ihtiva ete" (`;` ile ayrılğan terminler, diakritikke bağlı degil) yaki bir muntazam ifade, bundan ğayrı arasındaki meblağ (mutlaq qıymet), tür, hesap, tayin etilgen kategoriya ve ilâve etilgen etiketler. Eñ evel mutabıq kelgen qaide ğalebe çala; sıra ↑ ↓ ile deñiştirile. Olar ithalde, tez eklemede ve talap boyunca (kategoriyasızlarğa yaki episine) qollanıla, tesirniñ ögkörüvi ve keri alıv ile.
- **Tekrarlanğanlar:** kira, maaş, abonelikler (künlük/aftalıq/aylıq/yıllıq, aralıq, nihayet, ara). Vaqtı kelgenler **avtomatik yazılmaz**: bir tıqlama olarnı yaza. Kelgen ayğa proektsiya vaqtı kelgenlerni ve ögkörülgen netni köstere.
- **Bütçeler:** kategoriya başına aylıq limit (asıl kategoriyanıñ bütçesi onıñ alt kategoriyalarını da ihtiva ete), ilerleme çubuğı, vaziyet metini (limit içinde / limitke yaqın ≥ 80% / aşıldı) ve ihtar cedveli.
- **Raporlar:** kategoriyağa köre masraflar, aylıq ğayret (12 ay), ay soñundaki umumiy qalıq ile nağd pul aqımı, eñ çoq tüşken yerler, aydan aya qıyaslama, hesap başına qalıq; er grafikniñ başlığı, añlatması ve cedveli bar. **Aylıq raportnı bastır** (baskı CSS).
- **Hesaplayıcılar:** kredit töleviniñ (annuitet ve teñ asıl borç tölevleri, grafik ve tam amortizatsiya cedveli), aylıq qoşumlı murekkep faiz, tasarruf maqsadı, enflyatsiya tüzetmesi (nisbetni siz kirsetesiñiz), KDV (ilâve/çıqarma, nisbetni siz kirsetesiñiz), valyuta çevirmesi (kursnı siz kirsetesiñiz). Er biri formulalarnı, siziñ qıymetleriñizle adımlarnı, farazlarnı ve neticelerniñ yaklaşıq olğanı aqqında ihtarnı köstere.
- **Sazlamalar:** til, tema, `.fff.json` ihracı/ithalı (şifresiz yaki parol ile şifrelengen), CSV ihracı, şifreleme, avtomatik qulıp, "Delete all".

## Zapas nusha ve ithal şablonları (2.1.0)

- **Hatırlatma.** İlova arqa fonda çalışmay: hatırlatma yalıñız siz onı açqanda, şu qadar kün keçken ve yañı deñişiklikler olğan olsa, körüne. "Yazıldı" yalıñız dosyanı bu brauzerden yükletkeniñizni añlata; ilova onı nerede saqlağanıñıznı teşkere bilmey.
- **Şifrelengen zapas nusha parametrleri.** Şifrelengen zapas nusha 256-bit AES-GCM qullana; açar paroldan PBKDF2-SHA256 (600 000 tekrar) ile çıqarıla, tesadüfiy 16 baytlıq tuz ve er ihraçta yañı 12 baytlıq IV qullanıla; biçim — fff-bundle-enc. O, brauzerniñ Web Crypto'sına dayana ve üçünci taraflar tarafından denetlenmegen. Parol saqlanmay ve keri tiklenip olmay.
- **CSV ithalı içün başlanğıç şablonları.** Şablonlar — başlanğıç noqtalarıdır, resmiy biçimler degil. Revolut: sütunlar üçünci taraflar tarafından açıq vesiqalanğanlardır (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), 2025-09-04 08:04:10 kibi tarihler ve onluq noqta ile; olarnı öz ihracıñız ile teşkerip baqıñız (başlıqlar başqa tilde olsa, sütun sırası qullanıla). Fee ve State sütunları eşleştirile, amma "vaziyeti COMPLETED olmağan satırlarnı atla" ve "komissiyanı meblağdan çıqar" parametrleri ögceden ğayrı faal (eşleştirme altındaki nota baqıñız). BT, BCR, ING: bizde tasdıqlanğan açıq spetsifikatsiya yoq; şablon yalıñız adetiy Rumın sazlamalarını qolana (1.234,56 sayısı ve başlıq, tarih ve ayırıcınıñ añlanuvı), siz eşleştirmeni tasdıqlaysıñız ve öz profiliñizni saqlaysıñız.
- **Komissiya (ihtiyariy) / Vaziyet/status (ihtiyariy) (2.2.0).** İki parametr de ögceden ğayrı faal ve hiç bir vaqıt öz-özünden qollanılmay: dosyadaki meblağnıñ komissiyanı endi ihtiva etkenini, ne de vaziyetlerniñ ihracıñız tilinde nasıl adlandırılğanını teşkerip olamız. Ögkörüvdeki "qalıq teşkerüvi"ni qullanıñız: parametrni işaretlegeniñizden soñ uyuşmazlıqlar sayısı azalsa, bu añlatma dosyañızğa uyğun kele.

## O NE YAPMAY ve onıñ ağırlıqları

- **O, maliye, yatırım yaki vergi tavsiyeleri bermey.** Hesaplayıcılar yaklaşıqtır ve farazlarını köstereler; olar APR/APRC hesaplamaylar ve komissiyalarnı, sığortanı yaki vergilerni ihtiva etmeyler.
- **O, valyuta kurslarını yüklemey** ve hiç bir şeyni sinhronizatsiya etmey. Kurslar — siz kirsetkenleridir; raporlar ve toplamlar tarihiy olmağan, cedveldeki *cari* kurslar boyunca çevireler. Kursı kirsetilmegen valyutalardaki işlemler ihtar ile toplamlardan çıqarıla.
- Gelir/masraf kategoriyanıñ tabiatı ile belgilene (kategoriyasızlarda — işaretke köre); masraf kategoriyası içindeki qaytarmalar şu kategoriyanıñ masrafını azalta. Transferler çıqarıla.
- Meblağlar alt birimlerde (sent) tam sayılardır, çarpımlar ve çevirmeler içün `BigInt` ile; yuvarlaqlama "half up"tır ve er işlem içün yalıñız bir kere yapıla (kredit/faiz içün, kösterilgen kibi er devirde). Onluq 2'den farqlı sıhhatli valyutalar yalıñız JPY, KRW (0) ve BHD, KWD (3) içün belli.
- Ay adları arifler ile yazılğan tarih biçimleri ithalde tanılmay. Bir dosyada bir qaç hesaplı yaki valyutalı CSV, saylanğan bir hesapqa ithal etile.
- Muntazam ifadeler süzüle: keri havalelendirmeler, lookahead/lookbehind, tekrarlar yaki alternativler ihtiva etken tekrarlanğan gruplar (meselâ `(a+)+`) ve 200 işaretten uzun ifadeler red etile; soñra er ifade 300 ms limitli Worker içinde sınala. Qollanılğanda, esaplama 3 san. bütçege malik ve ihtar ile toqtay. Evristika `(foo|bar)+` kibi zararsız ifadelerni de red etip bile; olarnı tekrarsız `(?:…)` olaraq yaki bir qaç qaide ile yañıdan yazıp olasıñız.
- Eñ çoq tüşken yerler añlatmanıñ ilk sözlerine köre evristik olaraq gruplanalar: yaklaşıq.
- Saqlav — `localStorage` (bir qaç MB limit; 20 000 işlem ≈ 1,6 MB yer ala). Yer bitse yaki saqlav bloklanğan olsa, ilova soñki deñişikliklerniñ saqlanmağanı aqqında açıq ihtar bere. Saytnıñ malümatlarını temizlemek yaki yoqalğan parol malümatnıñ yoqalmasını añlata: ihraçlarnı saqlañız.
- `.fff.json` ithalı cari toplamnı deñiştire (birleştirmey).

## Mahremiyet

O mahalliy çalışa ve hiç bir şey yibermey. Analitika, cookie yaki ağ talapları yoq (`connect-src 'none'`). Malümatlar `localStorage` içinde `fff.gospodar.` öneki ile saqlana: `data` (malümat toplamı, açıq metin olaraq, yaki şifrelengen olsa yoq), `enc` (şifrelengen toplam), `lang`, `theme`, `backup`.

**İhtiyariy şifreleme:** saqlanğan toplam 256-bit AES-GCM (Web Crypto) ile şifrelene; açar paroldan 600 000 tekrarlı (≥ 310 000) PBKDF2-SHA256 ile, tesadüfiy 16 baytlıq tuz ve er saqlavda yañı IV ile çıqarıla. Parol saqlanmay. Faalleştirilgende açıq metin nusha brauzerden siline. **Parolnı yoqatsañız, şifrelengen malümat daima yoqala; keri tiklev yoq.** Şifrelenmegen malümat, ilova qulıpsız olğan müddette, yine de saifeniñ hafızasında olacaq; qulıplav (qol ile yaki avtomatik) onı saifeden çıqara. Şifrelenmegen `.fff.json` ihraçları kirsetkeniñiz episini ihtiva ete; parol ile şifrelengen ihraç da bar.

## Biçimler

- **İthal:** CSV/TSV/metin, UTF-8 (BOM ile yaki BOM'suz), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; tırnaqlı saalar (`""` ve saa içindeki satır sonları da), CRLF yaki LF tamamlayıcıları.
- **İhraç:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; standart stil `,` ve `.` yaki mıntaqavıy Excel `;` ve `,`; formula zannetilip olğan qıymetlerniñ evelinde apostrof qoyula) ve `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Şifrelengen variant: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`, bunda açıq metin yuqarıdaki paketniñ bütünidir.

## Tehnik

- Bir `index.html` (içine kirgen HTML, CSS ve JS), kitaphanesiz, `eval` yoq, içine kirgen işleyiciler yoq. CSP: katalogınıñ standart formulası (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), ayrılmasız. `worker-src blob:` muntazam ifadeler vaqıt sınavına (Blob'dan Worker) ve mahalliy yaratılğan yüklemelerge hızmet ete; `style-src 'unsafe-inline'` ilerleme çubuqlarınıñ enlerine hızmet ete.
- Kredit/faiz esaplamaları `BigInt` ile 40 raqamlı sabit noqtalı arifmetika qullana; annuitet = P·r·(1+r)ⁿ/((1+r)ⁿ−1), aylıq faiz er devirde yuvarlaqlana ve soñki tölev tüzetile.
- Ihtisarlı saqlav qaideleri: işlemler masivler olaraq saqlana, şöyle ki 20 000 satır `localStorage`'qa rahat sığa.
- Testler: `node tests/test.mjs` (Playwright, Chromium, ağ bloklanğan). Qaplav: tam esaplamalar (kredit tölevleri, murekkep faiz, maqsat, enflyatsiya, KDV ve valyuta; Python'da tam rasyonallerle (`fractions`) yazılğan müstaqil orakul ile qıyaslana, `tests/gen_oracle.py` → `tests/oracle.json`), testte yazılğan real CSV ithalları (diakritikler, başlıqtan evelki satırlar, borç/alacaq, UTF-8/BOM, tab, Windows-1250, farqlı sayı ve tarih biçimleri, yañlış satırlar), tekrarlar ve ithalnı keri alıv, profiller, qaideler (red etilgen tehlikeli ifadeler de), çoq valyutalı ve transferler, klaviaturadan tez ekleme, bütçeler, tekrarlanğanlar (qısqa aylar, kebise yılı), raporlar ve baskı, şifreleme/şifreni açuv (`localStorage`'ta açıq metin yoq, yañlış parol, deñiştirme, söndürme), ihraç/ithal, 20 000 işlem, 8 til, axe-core 0 qaide bozuv (dialoglar, açıq ve qara tema da), 360×740 ve 1280×800'de taşuv yoq, klaviatura, `prefers-reduced-motion`.

## Üçünci taraflar

Üçünci taraf kodunı ihtiva etmey. Playwright ve axe-core testlerde qullanıla (axe-core yalıñız testlerde ilâve etile).

## Tercimeler

Rumın tili esas tildir. İngiliz tili Rumın tili ile beraber yazıldı, amma ana tilli bir kişi tarafından teşkerilmedi; **Fransuz, İtalyan, İspan, Portugal, Macar ve Alman tilleri maşina tercimeleridir, ana tilli kişiler tarafından teşkerilmegen.** Tüzetmeler qabul etile. Ögceden berilgen kategoriyalar ve demo malümatlar Rumıncha qala (olar malümattır, tüzetilip olğan).

## Lisenziya

MIT — deposıñ kökündeki `LICENSE` dosyasına baqıñız.

## Tarih

- 2.2.0 — 2026-10-27: CSV ithalı: ihtiyariy "Fee" (meblağdan çıqar) ve "State" (süzgüç) sütunları, ögceden ğayrı faal; Revolut şablonu olarnı eşleştire, amma faalleştirmey.
- 2.1.0 — 2026-10-27: zapas nusha hatırlatması, vesiqalanğan şifrelengen zapas nusha parametrleri, ithal içün başlanğıç şablonları (Revolut; BT, BCR, ING "format to be verified" olaraq işaretlendi).
- 2.0.0 — 2026-10-26: tarihtan öğrenilgen kategoriyalaştırma qaideleri ve ay-ay qalıq tahmini.
- 1.0.0 — 2026-10-14: ilk çıqarılış.
