# Gospodar

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Gospodar, hesap açmadan ve eşitleme olmadan, tek bir HTML dosyası içinde yerel olarak çalışan bir ev bütçesi uygulamasıdır. Hesapları (vadesiz hesap, nakit, kart, birikim), alt kategorili kategorileri (düzenlenebilir, varsayılan bir Rumence küme), etiket ve notlu işlemleri, hesaplar arası transferleri ve elle girilen döviz kurlarıyla birden çok para birimindeki tutarları tutar. CSV ekstrelerini sütun eşleme sihirbazıyla içe aktarır, kategorilendirme kurallarını uygular, yinelenen işlemleri ve aylık bütçeleri izler, raporlar (SVG grafikler) üretir ve şeffaf formüllere sahip altı hesap makinesi içerir. Veriler hassastır ve bu tarayıcıda kalır; kaydedilen veri kümesinin parolayla şifrelenmesi isteğe bağlıdır.

![screenshot](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Gospodar/

## Nasıl kullanılır

- **Başlarken:** "Load example" (gerçek olmayan örnek döviz kurlarıyla demo veriler) veya "Add account". Temel para birimi varsayılan olarak RON'dur (Accounts › Currencies and rates).
- **İşlemler:** tarih, tür (gider/gelir) ve tutar (`-50` veya `+50` de yazabilirsiniz), açıklama, kategori (veya "otomatik, kurallara göre"), hesap, etiketler, not. Filtreler (metin, hesap, kategori, tür, aralık, etiket), toplu seçim, CSV dışa aktarma. **Hızlı ekleme:** `n` tuşu (veya düğme), Enter'ın kaydettiği ve sonraki işlem için formda kalmanızı sağlayan bir form açar.
- **Transferler:** iki hesap arasında; para birimleri farklıysa gelen tutar girdiğiniz döviz kurundan önerilir ve düzeltebilirsiniz. Transfer gelir/giderlere sayılmaz.
- **CSV içe aktarma:** dosyayı (veya metni yapıştırarak) ve hedef hesabı seçersiniz. Uygulama ayırıcıyı (`,` `;` sekme), kodlamayı (`TextDecoder` aracılığıyla UTF-8 / Windows-1250; Windows-1252, ISO-8859-2, UTF-16'yı da zorlayabilirsiniz), başlık öncesi satırları, başlığı, sayı biçimini (`1.234,56` ile `1,234.56`) ve tarih biçimini (`dd.mm.yyyy`, `yyyy-mm-dd`, `mm/dd/yyyy`, `dd/mm/yyyy`, `dd-mm-yyyy`, `yyyy/mm/dd`, `dd.mm.yy`, `yyyymmdd`) algılar, ardından eşlemeyi tahmin eder. Siz şunları onaylarsınız: tarih, işaretli tutar **veya** ayrı borç/alacak, açıklama (en fazla iki sütun), bakiye (yalnızca tutarlılık kontrolü için). Önizleme her satırı durumuyla (OK / hata / yinelenen) ve kaç satırın otomatik kategorilendirileceğiyle gösterir. İçe aktarmalar toplu olarak geri alınabilir.
- **İçe aktarma profilleri:** ad + eşlemeniz (başlık adına veya konuma göre sütunlar, ayırıcı, kodlama, biçimler). Profil yalnızca kendi ayarınızdır; **herhangi bir bankanın resmî biçimi değildir** ve uygulama aksini iddia etmez.
- **Yinelenenler:** anahtar, tarih + tutar + normalleştirilmiş açıklamadır (aksansız ve büyük harfsiz, işaretsiz). Aynı gün içindeki meşru özdeş satırlar (örneğin iki eşit para çekme) sayılır: yeniden içe aktarmada bir satır, yalnızca o kadar kopya zaten varsa yinelenen sayılır.
- **Kategorilendirme kuralları:** "içerir" (`;` ile ayrılmış terimler, aksan duyarsız) veya bir düzenli ifade; ayrıca arasında tutar (mutlak değer), tür, hesap, atanan kategori ve eklenen etiketler. Eşleşen ilk kural kazanır; sıra ↑ ↓ ile değiştirilir. İçe aktarmada, hızlı eklemede ve isteğe bağlı olarak (kategorisizlere veya tümüne) uygulanırlar; etkinin önizlemesi ve geri alma vardır.
- **Tekrarlayan işlemler:** kira, maaş, abonelikler (günlük/haftalık/aylık/yıllık, aralık, bitiş, duraklatma). Vadesi gelenler **otomatik olarak kaydedilmez**: tek tıkla kaydedilirler. Gelecek ay projeksiyonu vadesi gelenleri ve öngörülen neti gösterir.
- **Bütçeler:** kategori başına aylık limit (ana kategorinin bütçesi alt kategorilerini içerir), ilerleme çubuğu, durum metni (limit dahilinde / limite yakın ≥ %80 / aşıldı) ve uyarı listesi.
- **Raporlar:** kategoriye göre giderler, aylık eğilim (12 ay), ay sonu toplam bakiyesiyle nakit akışı, en çok harcama yapılan yerler, aydan aya karşılaştırma, hesap başına bakiye; her grafiğin bir başlığı, açıklaması ve tablosu vardır. **Aylık raporu yazdır** (yazdırma CSS'i).
- **Hesap makineleri:** kredi taksiti (annüite ve eşit anapara taksitleri, grafik ve tam amortisman tablosu), aylık yatırımlı bileşik faiz, birikim hedefi, enflasyon düzeltmesi (oranı siz girersiniz), KDV (ekleme/çıkarma, oranı siz girersiniz), para birimi dönüştürme (kuru siz girersiniz). Her biri formülleri, değerlerinizle adımları, varsayımları ve sonuçların gösterge niteliğinde olduğu uyarısını gösterir.
- **Ayarlar:** dil, tema, `.fff.json` dışa/içe aktarma (şifresiz veya parolayla şifreli), CSV dışa aktarma, şifreleme, otomatik kilit, "Delete all".

## Yedekleme ve içe aktarma şablonları (2.1.0)

- **Hatırlatıcı.** Uygulama arka planda çalışmaz: hatırlatıcı yalnızca uygulamayı açtığınızda, o kadar gün geçmişse ve yeni değişiklikler varsa görünür. "Kaydedildi" yalnızca dosyayı bu tarayıcıdan indirdiğiniz anlamına gelir; uygulama onu nerede sakladığınızı denetleyemez.
- **Şifreli yedek parametreleri.** Şifreli yedek, 256 bit AES-GCM kullanır; anahtar, paroladan PBKDF2-SHA256 (600.000 yineleme) ile türetilir, rastgele 16 baytlık bir tuz ve her dışa aktarmada yeni bir 12 baytlık IV kullanılır; biçim fff-bundle-enc'dir. Tarayıcının Web Crypto'suna dayanır ve üçüncü taraflarca denetlenmemiştir. Parola saklanmaz ve kurtarılamaz.
- **CSV içe aktarma için başlangıç şablonları.** Şablonlar başlangıç noktalarıdır, resmî biçimler değildir. Revolut: sütunlar üçüncü taraflarca herkese açık belgelenenlerdir (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance); tarihler 2025-09-04 08:04:10 gibidir ve ondalık nokta kullanılır; bunları kendi dışa aktarımınızla karşılaştırın (başlıklar başka bir dildeyse sütun sırası kullanılır). Fee ve State sütunları eşlenir, ancak "durumu COMPLETED olmayan satırları atla" ve "ücreti tutardan çıkar" seçenekleri varsayılan olarak kapalıdır (eşlemenin altındaki nota bakın). BT, BCR, ING: doğrulanmış herkese açık bir belirtimimiz yok; şablon yalnızca olağan Rumen ayarlarını uygular (1.234,56 sayı biçimi ve başlık, tarih ve ayırıcı algılama); eşlemeyi siz onaylarsınız ve kendi profilinizi kaydedersiniz.
- **Ücret (isteğe bağlı) / Durum (isteğe bağlı) (2.2.0).** Her iki seçenek de varsayılan olarak kapalıdır ve kendiliğinden hiç uygulanmaz: dosyadaki tutarın ücreti zaten içerip içermediğini, ne de durumların dışa aktarımınızın dilinde nasıl adlandırıldığını doğrulayamayız. Önizlemedeki "bakiye kontrolü"nü kullanın: bir seçeneği işaretledikten sonra uyuşmazlık sayısı düşüyorsa, bu yorum dosyanıza uygundur.

## Ne YAPMAZ ve sınırları

- **Finansal, yatırım veya vergi tavsiyesi vermez.** Hesap makineleri gösterge niteliğindedir ve varsayımlarını gösterir; APR/APRC hesaplamaz ve ücretleri, sigortayı veya vergileri içermez.
- **Döviz kurlarını indirmez** ve hiçbir şeyi eşitlemez. Kurlar sizin girdiklerinizdir; raporlar ve toplamlar tarihsel kurlarla değil, tablodaki *güncel* kurlarla dönüştürür. Kuru girilmemiş para birimlerindeki işlemler bir uyarıyla toplamların dışında bırakılır.
- Gelir/gider, kategorinin niteliğine göre belirlenir (kategorisizlerde işarete göre); bir gider kategorisi içindeki iadeler o kategorinin giderini azaltır. Transferler hariç tutulur.
- Tutarlar alt birimlerde (kuruş) tamsayılardır; çarpımlar ve dönüşümler için `BigInt` kullanılır; yuvarlama "yarıdan yukarı"dır ve işlem başına yalnızca bir kez yapılır (krediler/faiz için, gösterildiği gibi her dönemde). 2 ondalıktan farklı hassasiyete sahip para birimleri yalnızca JPY, KRW (0) ve BHD, KWD (3) için bilinir.
- Ay adları harflerle yazılmış tarih biçimleri içe aktarmada tanınmaz. Tek dosyada birden çok hesap veya para birimi içeren bir CSV, seçilen tek bir hesaba içe aktarılır.
- Düzenli ifadeler süzülür: geri başvurular, lookahead/lookbehind, tekrar veya alternatif içeren yinelenen gruplar (örneğin `(a+)+`) ve 200 karakteri aşan ifadeler reddedilir; ardından her ifade 300 ms sınırıyla bir Worker içinde sınanır. Uygulanırken hesaplamanın 3 sn'lik bir bütçesi vardır ve bir uyarıyla durur. Sezgisel yöntem `(foo|bar)+` biçimindeki zararsız ifadeleri de reddedebilir; bunları tekrarsız `(?:…)` olarak veya birkaç kuralla yeniden yazabilirsiniz.
- En çok harcama yapılan yerler, açıklamanın ilk sözcüklerine göre sezgisel olarak gruplanır: yaklaşıktır.
- Depolama `localStorage`'dır (birkaç MB sınır; 20.000 işlem ≈ 1,6 MB yer kaplar). Alan biterse veya depolama engellenirse uygulama, son değişikliklerin kaydedilmediği konusunda görünür biçimde uyarır. Sitenin verilerini temizlemek veya kaybolan bir parola, kaybolan veri demektir: dışa aktarımları saklayın.
- Bir `.fff.json` içe aktarmak mevcut kümenin yerine geçer (birleştirmez).

## Gizlilik

Yerel çalışır ve hiçbir şey göndermez. Analitik, çerez veya ağ isteği yoktur (`connect-src 'none'`). Veriler `localStorage` içinde `fff.gospodar.` önekiyle tutulur: `data` (veri kümesi, düz metin olarak; şifreliyse yoktur), `enc` (şifreli küme), `lang`, `theme`, `backup`.

**İsteğe bağlı şifreleme:** kaydedilen küme 256 bit AES-GCM (Web Crypto) ile şifrelenir; anahtar paroladan 600.000 yinelemeli (≥ 310.000) PBKDF2-SHA256 ile, rastgele 16 baytlık bir tuzla ve her kayıtta yeni bir IV ile türetilir. Parola saklanmaz. Etkinleştirildiğinde düz metin kopya tarayıcıdan silinir. **Parolayı kaybederseniz şifreli veriler kalıcı olarak kaybolur; kurtarma yoktur.** Şifrelenmemiş veriler, uygulama kilitli değilken yine de sayfanın belleğinde olacaktır; kilitleme (elle veya otomatik) onları sayfadan kaldırır. Şifrelenmemiş `.fff.json` dışa aktarımları girdiğiniz her şeyi içerir; parolayla şifreli bir dışa aktarım da vardır.

## Biçimler

- **İçe aktarma:** CSV/TSV/metin, UTF-8 (BOM'lu veya BOM'suz), Windows-1250, Windows-1252, ISO-8859-2, UTF-16 LE; tırnaklı alanlar (`""` ve alan içindeki satır sonları dahil), CRLF veya LF sonlandırıcıları.
- **Dışa aktarma:** CSV (`date, amount, currency, description, category, account, tags, note, transfer`; standart stil `,` ve `.` veya bölgesel Excel `;` ve `,`; formül sanılabilecek değerlerin başına kesme işareti konur) ve `.fff.json`:
  `{"format":"fff-bundle","schema":1,"app":"gospodar","version":"1.0.0","updated":"2026-10-14","exported":"…","data":{"fff.gospodar.data":"<set de date JSON>","fff.gospodar.lang":"ro"}}`.
  Şifreli varyant: `{"format":"fff-bundle-enc","schema":1,"app":"gospodar",…,"kdf":"PBKDF2-SHA256","iter":600000,"salt":…,"iv":…,"ct":…}`; burada düz metin, yukarıdaki paketin tamamıdır.

## Teknik

- Tek bir `index.html` (satır içi HTML, CSS ve JS), kütüphanesiz, `eval` yok, satır içi işleyici yok. CSP: kataloğun standart formülü (`default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; … worker-src blob:; connect-src 'none'`), sapma yok. `worker-src blob:` düzenli ifade zamanlama testine (Blob'dan Worker) ve yerel olarak üretilen indirmelere hizmet eder; `style-src 'unsafe-inline'` ilerleme çubuklarının genişliklerine hizmet eder.
- Kredi/faiz hesaplamaları `BigInt` ile 40 basamaklı sabit noktalı aritmetik kullanır; annüite = P·r·(1+r)ⁿ/((1+r)ⁿ−1), aylık faiz her dönemde yuvarlanır ve son taksit düzeltilir.
- Kompakt depolama kuralları: işlemler dizi olarak kaydedilir, böylece 20.000 satır `localStorage` içine rahatça sığar.
- Testler: `node tests/test.mjs` (Playwright, Chromium, ağ engelli). Kapsam: kesin hesaplamalar (kredi taksitleri, bileşik faiz, hedef, enflasyon, KDV ve döviz; Python'da kesin rasyonellerle (`fractions`) yazılmış bağımsız bir kâhinle karşılaştırılır, `tests/gen_oracle.py` → `tests/oracle.json`), testte yazılmış gerçekçi CSV içe aktarmaları (aksanlar, başlık öncesi satırlar, borç/alacak, UTF-8/BOM, sekme, Windows-1250, farklı sayı ve tarih biçimleri, geçersiz satırlar), yinelenenler ve içe aktarmayı geri alma, profiller, kurallar (reddedilen tehlikeli ifadeler dahil), çoklu para birimi ve transferler, klavyeyle hızlı ekleme, bütçeler, yinelenen işlemler (kısa aylar, artık yıl), raporlar ve yazdırma, şifreleme/şifre çözme (`localStorage` içinde düz metin yok, yanlış parola, değiştirme, devre dışı bırakma), dışa/içe aktarma, 20.000 işlem, 8 dil, axe-core 0 ihlal (iletişim kutuları, açık ve koyu tema dahil), 360×740 ve 1280×800'de taşma yok, klavye, `prefers-reduced-motion`.

## Üçüncü taraflar

Üçüncü taraf kodu içermez. Testlerde Playwright ve axe-core kullanılır (axe-core yalnızca testlerde enjekte edilir).

## Çeviriler

Rumence referans dildir. İngilizce, Rumenceyle birlikte yazıldı, ancak anadili konuşan biri tarafından doğrulanmadı; **Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca makine çevirileridir, anadili konuşanlarca doğrulanmamıştır.** Düzeltmeler memnuniyetle karşılanır. Varsayılan kategoriler ve demo veriler Rumence kalır (bunlar veridir, düzenlenebilir).

## Lisans

MIT — depo kökündeki `LICENSE` dosyasına bakın.

## Geçmiş

- 2.2.0 — 2026-10-27: CSV içe aktarma: isteğe bağlı "Fee" (tutardan çıkar) ve "State" (filtre) sütunları, varsayılan olarak kapalı; Revolut şablonu bunları eşler ama etkinleştirmez.
- 2.1.0 — 2026-10-27: yedekleme hatırlatıcısı, belgelenmiş şifreli yedek parametreleri, içe aktarma için başlangıç şablonları (Revolut; BT, BCR, ING "format to be verified" olarak işaretlendi).
- 2.0.0 — 2026-10-26: geçmişten öğrenilen kategorilendirme kuralları ve ay ay bakiye tahmini.
- 1.0.0 — 2026-10-14: ilk sürüm.
