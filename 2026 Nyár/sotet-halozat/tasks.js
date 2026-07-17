/* =========================================================================
   A SÖTÉT HÁLÓZAT — feladatbank
   3 blokk × 8 feladat (3 könnyű → 3 közepes → 2 nehéz)
   -------------------------------------------------------------------------
   Egy feladat mezői:
     id       – egyedi azonosító (a mentett haladáshoz)
     level    – 'konnyu' | 'kozepes' | 'nehez'
     title    – rövid cím a fejlécben
     brief    – sztori-felvezetés (opcionális)
     question – a feladat szövege; a $...$ közti rész KaTeX-szel rendereldik
     answer   – a helyes válasz (normalizálva hasonlítjuk össze)
     alt      – további elfogadott alakok (opcionális)
     mode     – 'numeric' (csak számbillentyűzet) | 'text'
     hint     – 2 hibás próbálkozás után jelenik meg
   ========================================================================= */

const BLOKKOK = [
  {
    id: 'b1',
    kod: '0x01',
    nev: '1. MISSZIÓ — ADATDEKÓDOLÁS',
    temaj: 'Számrendszerek · bináris · hexadecimális · ASCII',
    brief:
      'A Sötét Hálózat minden üzenetét bináris és hexadecimális kódban küldi. ' +
      'Amíg nem érted a gép nyelvét, minden elfogott csomag csak zaj. ' +
      'Ez az első lépés: megtanulni, hogyan gondolkodik az ellenség.',
    feladatok: [
      {
        id: 'b1f1',
        level: 'konnyu',
        title: 'Első átváltás',
        brief: 'Egy elfogott csomag fejlécében a 21-es azonosító áll. A rendszer csak binárisan fogadja el.',
        question: 'Váltsd át a $21$-et kettes számrendszerbe!',
        answer: '10101',
        mode: 'numeric',
        hint: 'Oszd 2-vel újra és újra, és a maradékokat olvasd vissza fordítva. Ellenőrzés: 16 + 4 + 1 = 21.'
      },
      {
        id: 'b1f2',
        level: 'konnyu',
        title: 'Visszafejtés',
        question: 'Mennyi az $1011_2$ érték a tízes számrendszerben?',
        answer: '11',
        mode: 'numeric',
        hint: 'A helyiértékek jobbról balra: 1, 2, 4, 8. Add össze azokat, ahol 1-es áll.'
      },
      {
        id: 'b1f3',
        level: 'konnyu',
        title: 'Hex belépő',
        brief: 'A memóriacímek hexadecimálisan érkeznek.',
        question: 'Mennyi a $\\mathtt{2F}_{16}$ tízes számrendszerben?',
        answer: '47',
        mode: 'numeric',
        hint: 'F = 15. Vagyis 2·16 + 15.'
      },
      {
        id: 'b1f4',
        level: 'kozepes',
        title: 'Nagyobb csomag',
        question: 'Váltsd át a $200$-at kettes számrendszerbe!',
        answer: '11001000',
        mode: 'numeric',
        hint: 'Keresd a 2-hatványok összegét: 128 + 64 + 8 = 200. Nyolc bites alakot írj!'
      },
      {
        id: 'b1f5',
        level: 'kozepes',
        title: 'Hex → bit',
        brief: 'Egy hex jegy pontosan négy bit. Ez a hexadecimális rendszer egész létezésének oka.',
        question: 'Írd le a $\\mathtt{B7}_{16}$ számot binárisan!',
        answer: '10110111',
        mode: 'numeric',
        hint: 'Bontsd jegyenként: B = 1011, 7 = 0111. Írd őket egymás után.'
      },
      {
        id: 'b1f6',
        level: 'kozepes',
        title: 'Számból betű',
        brief: 'Az ASCII-tábla a híd a számok és a szöveg között.',
        question:
          'Az elfogott bájt: $01001101_2$. Melyik betűt jelöli az ASCII-tábla szerint? ' +
          '(Segítség: $\\mathtt{A} = 65$)',
        answer: 'M',
        mode: 'text',
        hint: 'A bájt értéke 64 + 8 + 4 + 1 = 77. Az A a 65., számold tovább az ábécét.'
      },
      {
        id: 'b1f7',
        level: 'nehez',
        title: 'A teljes üzenet',
        brief: 'Négy bájt. Egy szó. Ez a Sötét Hálózat aláírása.',
        question:
          'Dekódold ASCII-ben a teljes üzenetet:<br>' +
          '$01001000\\;\\;01000001\\;\\;01000011\\;\\;01001011$',
        answer: 'HACK',
        mode: 'text',
        hint: 'Bájtonként dolgozz: 72, 65, 67, 75. Az A = 65, innen számolj.'
      },
      {
        id: 'b1f8',
        level: 'nehez',
        title: 'Memóriacím',
        brief: 'Az utolsó zár ezen a misszión: a rendszer csak hexadecimális címet fogad el.',
        question: 'Váltsd át az $1000$-et tizenhatos számrendszerbe!',
        answer: '3E8',
        alt: ['0X3E8'],
        mode: 'text',
        hint: '1000 = 3·256 + 224 + 8. A 224 = 14·16, és 14 = E.'
      }
    ]
  },

  {
    id: 'b2',
    kod: '0x02',
    nev: '2. MISSZIÓ — REJTJELFELTÖRÉS',
    temaj: 'Maradékos osztás · kongruencia · Caesar-kód',
    brief:
      'A Sötét Hálózat a parancsait Caesar-kóddal titkosítja. A Caesar-kód nem más, ' +
      'mint moduláris aritmetika: az ábécé egy körön fut, akár az óralap. ' +
      'Aki érti a mod-ot, az olvassa az ellenség parancsait.',
    feladatok: [
      {
        id: 'b2f1',
        level: 'konnyu',
        title: 'A maradék',
        question: 'Mennyi $17 \\bmod 5$ értéke?',
        answer: '2',
        mode: 'numeric',
        hint: '17 = 3·5 + 2. A mod mindig a maradékot adja.'
      },
      {
        id: 'b2f2',
        level: 'konnyu',
        title: 'Az óralap',
        brief: 'A modulo legjobb analógiája a hagyományos óra: 12 után visszaugrik.',
        question: 'Most $11$ óra van. Hány óra lesz $5$ óra múlva a $12$ órás óralapon?',
        answer: '4',
        mode: 'numeric',
        hint: '11 + 5 = 16, és 16 mod 12 = ?'
      },
      {
        id: 'b2f3',
        level: 'konnyu',
        title: 'Caesar, k = 3',
        brief: 'E(x) = (x + k) mod 26, ahol A = 0, B = 1, …',
        question: 'Titkosítsd a <b>MOD</b> szót Caesar-kóddal, $k = 3$ kulccsal!',
        answer: 'PRG',
        mode: 'text',
        hint: 'Minden betűt told el 3-mal az ábécében: M → P, O → R, D → ?'
      },
      {
        id: 'b2f4',
        level: 'kozepes',
        title: 'Naptárhack',
        brief: 'A hét napjai modulo 7 szerint ismétlődnek. Ez fejben is megy.',
        question: 'Ma hétfő van. Milyen nap lesz $100$ nap múlva? (Írd be a nap nevét!)',
        answer: 'SZERDA',
        mode: 'text',
        hint: '100 mod 7 = 2, tehát hétfőtől számolj 2 napot előre.'
      },
      {
        id: 'b2f5',
        level: 'kozepes',
        title: 'Visszafejtés',
        brief: 'D(y) = (y − k) mod 26',
        question: 'Fejtsd vissza a <b>HTIJ</b> üzenetet, ha a kulcs $k = 5$!',
        answer: 'CODE',
        mode: 'text',
        hint: 'Told vissza minden betűt 5-tel: H → C, T → O, I → ?, J → ?'
      },
      {
        id: 'b2f6',
        level: 'kozepes',
        title: 'Kongruencia',
        question:
          'Hány olyan <b>pozitív egész</b> $x$ létezik, amelyre $x \\equiv 3 \\pmod 7$ és $x < 25$? ' +
          '(A megoldások számát írd be!)',
        answer: '4',
        mode: 'numeric',
        hint: 'Sorold fel őket: 3, 10, 17, … meddig mehetsz 25 alatt?'
      },
      {
        id: 'b2f7',
        level: 'nehez',
        title: 'Inverz keresése',
        brief: 'Az RSA szíve pontosan ez a művelet: osztás helyett inverzet keresünk modulo m.',
        question:
          'Add meg a legkisebb pozitív egész $x$-et, amelyre $3x \\equiv 1 \\pmod 7$!',
        answer: '5',
        mode: 'numeric',
        hint: 'Próbálgass: 3·1, 3·2, 3·3 … melyik ad 1 maradékot 7-tel osztva?'
      },
      {
        id: 'b2f8',
        level: 'nehez',
        title: 'Hatvány a körön',
        brief: 'Kiszámolni lehetetlen. Modulóval triviális.',
        question: 'Mi a $7^{100}$ utolsó számjegye?',
        answer: '1',
        mode: 'numeric',
        hint: 'A 7 hatványainak utolsó jegyei ismétlődnek: 7, 9, 3, 1, 7, 9, 3, 1 … A ciklus 4 hosszú, és 100 mod 4 = 0.'
      }
    ]
  },

  {
    id: 'b3',
    kod: '0x03',
    nev: '3. MISSZIÓ — A VÉGSŐ BETÖRÉS',
    temaj: 'LNKO · LKKT · Euklideszi algoritmus',
    brief:
      'Az utolsó digitális zár csak akkor nyílik, ha ismered a legnagyobb közös osztót. ' +
      'A kulcs az Euklideszi algoritmus: 2300 éves, és a mai napig nincs nála jobb. ' +
      'A misszió végén egy PIN-kód vár. Ez nyitja a széfet.',
    feladatok: [
      {
        id: 'b3f1',
        level: 'konnyu',
        title: 'Közös osztó',
        question: 'Mennyi $\\text{LNKO}(20,\\;30)$?',
        answer: '10',
        mode: 'numeric',
        hint: '20 osztói: 1, 2, 4, 5, 10, 20. A 30 osztói közül melyik a legnagyobb közös?'
      },
      {
        id: 'b3f2',
        level: 'konnyu',
        title: 'Közös többszörös',
        question: 'Mennyi $\\text{LKKT}(6,\\;8)$?',
        answer: '24',
        mode: 'numeric',
        hint: 'A 6 többszörösei: 6, 12, 18, 24 … A 8 többszörösei: 8, 16, 24 … Hol találkoznak először?'
      },
      {
        id: 'b3f3',
        level: 'konnyu',
        title: 'Euklidész éles',
        brief: 'LNKO(a, b) = LNKO(b, a mod b) — addig ismételjük, amíg a maradék 0 nem lesz.',
        question: 'Számold ki Euklideszi algoritmussal: $\\text{LNKO}(56,\\;42)$',
        answer: '14',
        mode: 'numeric',
        hint: '56 = 1·42 + 14, majd 42 = 3·14 + 0. Az utolsó nem nulla maradék az LNKO.'
      },
      {
        id: 'b3f4',
        level: 'kozepes',
        title: 'Nagy számok',
        brief: 'Osztófelsorolással reménytelen. Euklidésszel négy sor.',
        question: 'Mennyi $\\text{LNKO}(1071,\\;462)$?',
        answer: '21',
        mode: 'numeric',
        hint: '1071 = 2·462 + 147 → 462 = 3·147 + 21 → 147 = 7·21 + 0.'
      },
      {
        id: 'b3f5',
        level: 'kozepes',
        title: 'A képlet',
        brief: 'LNKO(a,b) · LKKT(a,b) = a · b',
        question:
          'Két szám szorzata $360$, a legnagyobb közös osztójuk $6$. Mennyi a legkisebb közös többszörösük?',
        answer: '60',
        mode: 'numeric',
        hint: 'Rendezd át a képletet: LKKT = (a·b) / LNKO.'
      },
      {
        id: 'b3f6',
        level: 'kozepes',
        title: 'Első zár',
        brief: 'A digitális zárak PIN-kódot kérnek. A PIN a tört két száma egymás után írva.',
        question:
          'Egyszerűsítsd a legegyszerűbb alakra: $\\dfrac{84}{126}$<br>' +
          'A PIN a számláló és a nevező egymás után írva (pl. ha $\\frac{5}{9}$, akkor a PIN <b>59</b>).',
        answer: '23',
        mode: 'numeric',
        hint: 'LNKO(84, 126) = 42. Oszd el vele mindkettőt.'
      },
      {
        id: 'b3f7',
        level: 'nehez',
        title: 'Mélyfúrás',
        brief: 'Öt lépés Euklidésszel. Papír, ceruza, semmi más.',
        question: 'Mennyi $\\text{LNKO}(1155,\\;1274)$?',
        answer: '7',
        mode: 'numeric',
        hint: '1274 = 1·1155 + 119 → 1155 = 9·119 + 84 → 119 = 1·84 + 35 → 84 = 2·35 + 14 → 35 = 2·14 + 7 → 14 = 2·7 + 0.'
      },
      {
        id: 'b3f8',
        level: 'nehez',
        title: 'A SZÉF',
        brief:
          'Ez az utolsó zár. Mögötte a Sötét Hálózat magja. Három számjegy választ el tőle.',
        question:
          'Egyszerűsítsd a legegyszerűbb alakra: $\\dfrac{96}{156}$<br>' +
          'A széf PIN-kódja a számláló és a nevező egymás után írva.',
        answer: '813',
        mode: 'numeric',
        hint: 'Euklidésszel: LNKO(96, 156) = 12. A tört 8/13 alakú lesz.'
      }
    ]
  }
];
