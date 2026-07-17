# A SÖTÉT HÁLÓZAT — Hackeld meg a valóságot!

Telefonra tervezett, magyar nyelvű feladatmegoldó felület a *Számelmélet Cyberpunk-köntösben*
előadáshoz. 3 misszió × 8 feladat, szigorú sorrendben — továbblépés csak helyes megoldással.

## Mit tartalmaz?

| Fájl | Mire való |
|---|---|
| `index.html` | maga a játék (ez megy a diákok telefonjára) |
| `qr.html` | **kivetítőre**: nagy QR-kód, ami a játékra mutat |
| `tasks.js` | a feladatbank — itt szerkeszd a feladatokat |
| `styles.css` | a cyberpunk kinézet |
| `app.js` | a logika (sorrend, ellenőrzés, haladásmentés) |
| `vendor/qrcode.js` | QR-generátor (MIT, helyben tárolva) |

## A három misszió

1. **0x01 — Adatdekódolás**: bináris, hexadecimális, ASCII
2. **0x02 — Rejtjelfeltörés**: maradékos osztás, kongruencia, Caesar-kód
3. **0x03 — A Végső Betörés**: LNKO, LKKT, Euklideszi algoritmus, törtegyszerűsítés → PIN

Blokkonként 3 könnyű → 3 közepes → 2 nehéz feladat. A 2. hibás próbálkozás után
automatikusan megjelenik egy tipp, hogy senki ne ragadjon be véglegesen.

## Közzététel GitHub Pages-en

1. Hozz létre egy **publikus** repót a GitHubon (pl. `sotet-halozat`).
2. Töltsd fel ennek a mappának a tartalmát (a repó gyökerébe, nem almappába).
3. A repóban: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. 1-2 perc múlva él a cím: `https://<felhasznalonev>.github.io/sotet-halozat/`

Ha a mappa már git repó (az `init` le lett futtatva), parancssorból:

```bash
git remote add origin https://github.com/<felhasznalonev>/sotet-halozat.git
git branch -M main
git push -u origin main
```

## A QR-kód

Nyisd meg a `qr.html`-t **ugyanonnan, ahova feltöltötted**
(pl. `https://<felhasznalonev>.github.io/sotet-halozat/qr.html`).
A QR magától a játék címére mutat — nem kell semmit átírni.

A **KIVETÍTŐ MÓD** gombbal minden más eltűnik, csak a nagy QR marad. Vissza: `ESC`
vagy koppintás a kódra.

> A QR-t az előadás előtt egyszer olvasd be a saját telefonoddal is. Ha a terem
> kivetítője halvány, a fehér háttér és a nagy méret miatt így is olvasható marad.

## Feladat módosítása

A `tasks.js`-ben minden feladat egy objektum:

```js
{
  id: 'b1f1',              // egyedi — a mentett haladás ehhez kötődik
  level: 'konnyu',         // konnyu | kozepes | nehez  (ez színezi a címkét)
  title: 'Első átváltás',
  brief: 'sztori-felvezetés (elhagyható)',
  question: 'Váltsd át a $21$-et kettes számrendszerbe!',  // $...$ = KaTeX képlet
  answer: '10101',
  alt: ['0X3E8'],          // további elfogadott alakok (elhagyható)
  mode: 'numeric',         // numeric = számbillentyűzet mobilon; text = teljes
  hint: '2 hibázás után jelenik meg'
}
```

Az ellenőrzés elnéző: a kis/nagybetű, a szóközök és az ékezetek nem számítanak
(`szerda` = `SZERDA`). Ha új feladatot szúrsz be, adj neki **új `id`-t**, különben
a diákok korábbi haladása összekeveredhet.

## Jó tudni

- **Nincs szerver.** Semmilyen adat nem hagyja el a telefont, nem látod (és nem is
  láthatod), ki mit válaszolt — ez így volt kérve.
- A haladás a böngésző `localStorage`-ában marad meg: ha a diák véletlenül bezárja
  a lapot, ott folytatja, ahol abbahagyta. Privát/inkognitó ablakban a játék működik,
  csak a haladás nem marad meg.
- **Internet nélkül** is működik minden, egyetlen kivétellel: a képletek nyers
  formában (`$21$`) jelennek meg, mert a KaTeX CDN-ről töltődik. A feladatok így is
  megoldhatók. Ha teljesen offline kell, töltsd le a KaTeX-et a `vendor/` mappába,
  és írd át rá a hivatkozást az `index.html`-ben.
- A „haladás törlése" gomb a menü alján van — két előadás között ezzel nullázható.
