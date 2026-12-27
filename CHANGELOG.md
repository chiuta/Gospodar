# Changelog — Gospodar

Format: SemVer MAJOR.MINOR.PATCH. Date: AAAA-LL-ZZ.

## 2.5.2 — 2026-12-27

- Repară: scadențe dublate, pierderea datelor la criptare cu stocarea plină, suprascrierea între file, istoricul în clar
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.5.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.5.0 — 2026-12-26

- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.
- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- fff-kit 1.8.3 (sursa din hub, reinjectată): modulul bundle — copiile de siguranță salvate sub un slug cu majuscule (18–23 decembrie 2026) sunt recunoscute și aduse la slugul curent, fără suprascriere; modulul history — istoricul (instantaneele) salvat sub un slug cu majuscule (18–23 decembrie 2026) e copiat în baza curentă, fără suprascriere.
- Teste: scriptul JSON-LD (`application/ld+json`) nu se execută, deci nu mai cere hash CSP în verificarea independentă.
- Teste: cazul „fără localStorage (blocat)” ignoră doar avertismentul intenționat al kit-ului („[fff] localStorage indisponibil…”); orice altă eroare sau avertisment îl pică în continuare.

## 2.4.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.4.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.4.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.4.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.3.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.3.1 — 2026-11-03

x

## 2.3.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.3.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.2.0 — 2026-10-27

Import CSV: opțiuni pentru coloanele „Comision” și „Stare” (rămase neimplementate în 2.1.0).

- **Două roluri noi în maparea coloanelor, opționale:** „Comision” și „Stare”. Când sunt mapate apar două opțiuni, **oprite implicit**: (1) „Scade comisionul din sumă” (net = sumă − valoarea absolută a comisionului; comision gol = 0, comision nevalid = rând cu eroare) și (2) „Ignoră rândurile a căror stare diferă de: [valoare]” (comparare fără deosebire de majuscule; valoare goală = fără filtru). Rândurile ignorate nu sunt erori: previzualizarea afișează câte au fost ignorate. Ambele opțiuni intră în profilurile salvate.
- **Șablonul Revolut** mapează acum și Fee (coloana 7) și State (coloana 9), cu valoarea de stare „COMPLETED” precompletată, dar **nu activează** niciuna dintre opțiuni.
- **De ce oprite implicit (limită onestă):** sursele publice găsite (documentația unor conectori terți) arată coloanele, dar nu spun dacă `Amount` include deja `Fee`, iar singura valoare de stare menționată este `COMPLETED` (alt exemplu are valori localizate). Nu am putut verifica aceste semnificații pe un export real, deci nu le aplicăm în mod automat. Aplicația oferă în schimb o cale de verificare: „verificarea soldurilor” din previzualizare arată câte rânduri consecutive au soldul coerent cu suma; dacă numărul de nepotriviri scade după bifare, interpretarea se potrivește fișierului tău.
- **BT, BCR, ING:** neschimbat, „format de verificat”. Am căutat din nou specificații publice ale exporturilor CSV și nu am găsit nicio sursă verificabilă; nu s-a inventat nicio mapare. Maparea manuală și profilurile salvate (deja existente) rămân modalitatea de lucru.
- Teste noi: `tests/import-opts.test.mjs`; `tests/backup-tpl.test.mjs` actualizat pentru noua formă a mapării Revolut. Remediere: la pierderea focusului câmpului de lipire CSV (`change`) detectarea nu mai este reluată dacă textul nu s-a schimbat (altfel ștergea șablonul, profilul sau opțiunile alese).
- Texte noi în 8 limbi (traducerile fr, it, es, pt, hu, de sunt automate, neverificate de vorbitori nativi).

## 2.1.0 — 2026-10-27

Funcții noi, locale, fără rețea și fără dependențe.

- **Reamintire pentru copia de siguranță.** Apare un baner când, după un interval ales (implicit 30 de zile; opțiuni: oprit, 7, 14, 30, 60, 90), nu există nicio copie descărcată sau ultima copie este mai veche decât ultimele modificări. Butoane: copie criptată, copie necriptată, amână 7 zile, nu mai reaminti. Reglaj în Setări › Date și copii de siguranță. Starea (ultima copie, ultima modificare, amânare, interval) stă în `localStorage`, cheia `fff.gospodar.backup`; nu face parte din setul de date și nu intră în exporturi. Aplicația nu rulează în fundal: reamintirea apare doar la deschidere. „Înregistrată” înseamnă doar că fișierul a fost descărcat din acest browser; aplicația nu poate verifica unde a fost păstrat.
- **Parametrii copiei criptate documentați** (în aplicație și în README, 8 limbi): AES-GCM pe 256 de biți, PBKDF2-SHA256 cu 600.000 de iterații, sare de 16 octeți, IV de 12 octeți nou la fiecare export, format `fff-bundle-enc`, Web Crypto. Implementarea nu a fost auditată de terți. Exportul criptat existent nu s-a schimbat.
- **Șabloane de pornire pentru import CSV** (Revolut; BT, BCR, ING). Revolut: coloanele documentate public de terți (Type, Product, Started Date, Completed Date, Description, Amount, Fee, Currency, State, Balance), cu mapare după nume de antet și, ca rezervă, după poziție; verificate doar pe exemple sintetice, nu pe un export real. BT, BCR, ING: nu există o specificație publică verificată, deci șablonul aplică doar setări românești uzuale (număr 1.234,56, detectare automată) și este marcat „format de verificat”; utilizatorul confirmă maparea și își salvează propriul profil. Rândurile Revolut cu State diferit de COMPLETED nu sunt filtrate; Fee nu se adaugă la sumă.
- Teste noi: `tests/backup-tpl.test.mjs` (10 verificări: reamintire, rotunjire criptare/decriptare, parolă greșită, text cifrat modificat, șabloane, 8 limbi). Testele existente citesc versiunea din `app.json`.
- README (8 limbi): secțiune nouă, „Stare: stabil”, „Offline: complet”.

## 2.0.0 — 2026-10-26

Reguli de categorizare învățate din istoric și prognoza soldului pe luni.
