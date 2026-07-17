/* =========================================================================
   A SÖTÉT HÁLÓZAT — alkalmazáslogika
   Tiszta frontend: nincs szerver, semmilyen adat nem hagyja el a telefont.
   A haladás a böngésző localStorage-ában marad meg.
   ========================================================================= */

(() => {
  'use strict';

  const TAROLO_KULCS = 'sotet-halozat-haladas-v1';
  const screen = document.getElementById('screen');
  const flash = document.getElementById('flash');

  /* ---------- állapot --------------------------------------------------- */

  const alapAllapot = () => ({ megoldott: {}, blokkPozicio: [0, 0, 0], nev: '' });

  let allapot = betolt();

  function betolt() {
    try {
      const nyers = localStorage.getItem(TAROLO_KULCS);
      if (!nyers) return alapAllapot();
      const a = JSON.parse(nyers);
      return Object.assign(alapAllapot(), a);
    } catch (_) {
      return alapAllapot();
    }
  }

  function ment() {
    try {
      localStorage.setItem(TAROLO_KULCS, JSON.stringify(allapot));
    } catch (_) {
      /* privát böngészés: a játék működik, csak a haladás nem marad meg */
    }
  }

  /* ---------- segédfüggvények ------------------------------------------- */

  // A válaszokat elnézően hasonlítjuk: kis/nagybetű, szóköz, ékezet nem számít.
  function normalizal(s) {
    return String(s)
      .trim()
      .toUpperCase()
      .replace(/\s+/g, '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '');
  }

  function helyes(feladat, beirt) {
    const b = normalizal(beirt);
    if (!b) return false;
    const jok = [feladat.answer].concat(feladat.alt || []);
    return jok.some((j) => normalizal(j) === b);
  }

  function blokkKesz(i) {
    return allapot.blokkPozicio[i] >= BLOKKOK[i].feladatok.length;
  }

  function blokkNyitva(i) {
    return i === 0 || blokkKesz(i - 1);
  }

  function osszesFeladat() {
    return BLOKKOK.reduce((n, b) => n + b.feladatok.length, 0);
  }

  function osszesMegoldott() {
    return allapot.blokkPozicio.reduce((n, p) => n + p, 0);
  }

  // KaTeX-renderelés a $...$ részekre. Ha a KaTeX nem töltődött be
  // (pl. nincs internet), a nyers szöveg marad — a feladat így is megoldható.
  function matek(gyoker) {
    if (typeof katex === 'undefined') return;
    gyoker.querySelectorAll('[data-math]').forEach((el) => {
      const reszek = el.getAttribute('data-math');
      el.innerHTML = reszek.replace(/\$([^$]+)\$/g, (teljes, kepl) => {
        try {
          return katex.renderToString(kepl, { throwOnError: false });
        } catch (_) {
          return teljes;
        }
      });
    });
  }

  function villan(tipus, szoveg) {
    flash.className = 'show ' + tipus;
    flash.textContent = szoveg;
    setTimeout(() => { flash.className = ''; }, 900);
  }

  function rezeg(ms) {
    if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (_) {} }
  }

  /* ---------- BOOT képernyő --------------------------------------------- */

  const BOOT_SOROK = [
    '> kapcsolat_inicializálása...',
    '> proxy_lánc: 7 csomópont [OK]',
    '> nyomkövetés_blokkolva [OK]',
    '<span class="warn">> FIGYELEM: ismeretlen forgalom a hálózaton</span>',
    '> forrás_azonosítása... <span class="bad">SÖTÉT HÁLÓZAT</span>',
    '> hozzáférési_szint: <span class="warn">GYAKORNOK</span>',
    '> 3 misszió vár. Sok szerencsét, hacker.'
  ];

  function bootKepernyo() {
    screen.innerHTML = `
      <div class="panel">
        <div class="mono-label">// bejövő adás — 2077</div>
        <h1 class="glitch" data-text="A SÖTÉT HÁLÓZAT">A SÖTÉT HÁLÓZAT</h1>
        <div class="mono-label" style="color:var(--magenta)">HACKELD MEG A VALÓSÁGOT!</div>
        <div id="boot-log"></div>
        <button class="btn" id="belep" disabled>CSATLAKOZÁS...</button>
      </div>
      <p class="footer-note">Számelmélet · 12. osztály · A Főhacker akadémiája</p>
    `;
    const log = document.getElementById('boot-log');
    const gomb = document.getElementById('belep');
    let i = 0;

    (function kovetkezo() {
      if (i >= BOOT_SOROK.length) {
        gomb.disabled = false;
        gomb.textContent = 'BELÉPÉS A RENDSZERBE';
        gomb.onclick = () => menuKepernyo();
        return;
      }
      log.innerHTML += BOOT_SOROK[i] + '\n';
      i++;
      setTimeout(kovetkezo, 420);
    })();

    // Türelmetlen diákoknak: koppintás átugorja a boot-animációt.
    screen.addEventListener('click', function ugras(e) {
      if (e.target.id === 'belep') return;
      log.innerHTML = BOOT_SOROK.join('\n');
      i = BOOT_SOROK.length;
      gomb.disabled = false;
      gomb.textContent = 'BELÉPÉS A RENDSZERBE';
      gomb.onclick = () => menuKepernyo();
      screen.removeEventListener('click', ugras);
    });
  }

  /* ---------- MENÜ (misszióválasztó) ------------------------------------ */

  function menuKepernyo() {
    const kesz = osszesMegoldott();
    const ossz = osszesFeladat();
    const szazalek = Math.round((kesz / ossz) * 100);

    const kartyak = BLOKKOK.map((b, i) => {
      const nyitva = blokkNyitva(i);
      const teljes = blokkKesz(i);
      const pozicio = allapot.blokkPozicio[i];
      const osztaly = teljes ? 'done' : nyitva ? '' : 'locked';
      const statusz = teljes
        ? '<span class="status s-done">■ FELTÖRVE</span>'
        : nyitva
        ? '<span class="status s-open">▶ AKTÍV</span>'
        : '<span class="status s-lock">🔒 ZÁROLVA</span>';
      return `
        <div class="block-card ${osztaly}" data-blokk="${i}">
          ${statusz}
          <div class="mono-label"><span class="hex">${b.kod}</span> // ${pozicio}/${b.feladatok.length} FELADAT</div>
          <h3>${b.nev}</h3>
          <p>${b.temaj}</p>
        </div>`;
    }).join('');

    screen.innerHTML = `
      <div class="panel">
        <div class="mono-label">// misszióvezérlő</div>
        <h2 style="margin:6px 0 2px;color:#fff;letter-spacing:.05em">MISSZIÓK</h2>
        <div class="progress-wrap">
          <div class="progress-bar"><div class="progress-fill" style="width:${szazalek}%"></div></div>
          <div class="progress-meta"><span>RENDSZER FELTÖRVE</span><span>${kesz}/${ossz} · ${szazalek}%</span></div>
        </div>
      </div>
      <div style="margin-top:14px">${kartyak}</div>
      ${kesz === ossz ? '<button class="btn green" id="finale" style="margin-top:6px">A SÖTÉT HÁLÓZAT MAGJA →</button>' : ''}
      <div style="text-align:center"><button class="link-btn" id="reset">haladás törlése</button></div>
    `;

    screen.querySelectorAll('.block-card').forEach((kartya) => {
      kartya.addEventListener('click', () => {
        const i = Number(kartya.dataset.blokk);
        if (!blokkNyitva(i)) {
          villan('denied', 'ZÁROLVA\nELŐBB AZ ELŐZŐ MISSZIÓ');
          rezeg([60, 50, 60]);
          return;
        }
        blokkBriefing(i);
      });
    });

    const finale = document.getElementById('finale');
    if (finale) finale.onclick = () => zaroKepernyo();

    document.getElementById('reset').onclick = () => {
      if (confirm('Biztosan törlöd az összes haladást? Ez nem vonható vissza.')) {
        allapot = alapAllapot();
        ment();
        bootKepernyo();
      }
    };
  }

  /* ---------- MISSZIÓ-BRIEFING ------------------------------------------ */

  function blokkBriefing(i) {
    const b = BLOKKOK[i];
    const folytatas = allapot.blokkPozicio[i] > 0 && !blokkKesz(i);
    screen.innerHTML = `
      <div class="panel">
        <div class="mono-label">// misszióbriefing <span class="hex">${b.kod}</span></div>
        <h2 style="margin:6px 0 10px;color:#fff;font-size:1.2rem">${b.nev}</h2>
        <p style="font-size:.92rem;color:var(--text)">${b.brief}</p>
        <div class="mono-label" style="margin-top:14px">CÉLPONT: ${b.temaj}</div>
        <div class="mono-label">FELADATOK: ${b.feladatok.length} · NÖVEKVŐ NEHÉZSÉG</div>
        <div class="mono-label" style="color:var(--amber);margin-top:10px">
          FIGYELEM: a feladatok kötött sorrendben jönnek. Továbblépés csak helyes megoldással.
        </div>
        <button class="btn" id="indul" style="margin-top:18px">
          ${blokkKesz(i) ? 'ÁTNÉZÉS ELEJÉTŐL' : folytatas ? 'FOLYTATÁS' : 'MISSZIÓ INDÍTÁSA'}
        </button>
        <button class="btn ghost" id="vissza" style="margin-top:8px">← VISSZA</button>
      </div>
    `;
    document.getElementById('indul').onclick = () => {
      if (blokkKesz(i)) allapot.blokkPozicio[i] = 0; // újrajátszás
      feladatKepernyo(i, allapot.blokkPozicio[i]);
    };
    document.getElementById('vissza').onclick = () => menuKepernyo();
  }

  /* ---------- FELADAT ---------------------------------------------------- */

  let hibakSzama = 0;

  function feladatKepernyo(bi, fi) {
    const b = BLOKKOK[bi];
    if (fi >= b.feladatok.length) return blokkTeljesitve(bi);

    const f = b.feladatok[fi];
    hibakSzama = 0;
    const szazalek = Math.round((fi / b.feladatok.length) * 100);
    const szintNev = { konnyu: 'KÖNNYŰ', kozepes: 'KÖZEPES', nehez: 'NEHÉZ' }[f.level];

    screen.innerHTML = `
      <div class="panel">
        <div class="task-head">
          <div>
            <div class="mono-label"><span class="hex">${b.kod}</span> // ${fi + 1}. FELADAT / ${b.feladatok.length}</div>
            <div style="color:#fff;font-size:1rem;letter-spacing:.05em">${f.title}</div>
          </div>
          <span class="chip ${f.level}">${szintNev}</span>
        </div>

        <div class="progress-bar"><div class="progress-fill" style="width:${szazalek}%"></div></div>

        ${f.brief ? `<div class="task-brief" style="margin-top:14px">${f.brief}</div>` : '<div style="height:14px"></div>'}

        <div class="task-question" data-math="${f.question.replace(/"/g, '&quot;')}"></div>

        <form class="answer-row" id="urlap" autocomplete="off">
          <input class="answer" id="valasz" placeholder="VÁLASZ_"
                 inputmode="${f.mode === 'numeric' ? 'numeric' : 'text'}"
                 autocapitalize="characters" autocorrect="off" spellcheck="false">
          <button class="btn" type="submit">▶</button>
        </form>

        <div class="feedback" id="visszajelzes"></div>
        <div id="tipp-hely"></div>
      </div>
      <div style="text-align:center"><button class="link-btn" id="megse">← misszióvezérlő</button></div>
    `;

    matek(screen);

    const urlap = document.getElementById('urlap');
    const input = document.getElementById('valasz');
    const vissza = document.getElementById('visszajelzes');
    const tippHely = document.getElementById('tipp-hely');

    // A mobil billentyűzet ne ugorjon fel azonnal, de gyorsan elérhető legyen.
    setTimeout(() => input.focus({ preventScroll: true }), 150);

    urlap.addEventListener('submit', (e) => {
      e.preventDefault();
      const beirt = input.value;
      if (!beirt.trim()) return;

      if (helyes(f, beirt)) {
        allapot.blokkPozicio[bi] = Math.max(allapot.blokkPozicio[bi], fi + 1);
        allapot.megoldott[f.id] = true;
        ment();
        rezeg(40);
        villan('granted', 'ACCESS GRANTED');
        vissza.className = 'feedback ok';
        vissza.textContent = '> HOZZÁFÉRÉS MEGADVA. Következő réteg betöltése...';
        input.disabled = true;
        setTimeout(() => feladatKepernyo(bi, fi + 1), 1000);
      } else {
        hibakSzama++;
        rezeg([50, 40, 50]);
        villan('denied', 'ACCESS DENIED');
        vissza.className = 'feedback bad';
        vissza.textContent = `> HOZZÁFÉRÉS MEGTAGADVA. Próbáld újra. [hibás kísérlet: ${hibakSzama}]`;
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 400);
        input.select();

        if (hibakSzama >= 2 && f.hint && !tippHely.innerHTML) {
          tippHely.innerHTML = `<div class="hint" data-math="&gt;&gt; TIPP: ${f.hint.replace(/"/g, '&quot;')}"></div>`;
          matek(tippHely);
        }
      }
    });

    document.getElementById('megse').onclick = () => menuKepernyo();
  }

  /* ---------- MISSZIÓ TELJESÍTVE ---------------------------------------- */

  function blokkTeljesitve(bi) {
    const b = BLOKKOK[bi];
    const utolso = bi === BLOKKOK.length - 1;
    villan('granted', 'MISSZIÓ TELJESÍTVE');
    rezeg([60, 40, 60, 40, 120]);

    screen.innerHTML = `
      <div class="panel">
        <div class="mono-label" style="color:var(--green)">// <span class="hex">${b.kod}</span> — státusz: FELTÖRVE</div>
        <h2 class="glitch" data-text="MISSZIÓ TELJESÍTVE" style="font-size:1.7rem;margin-top:8px">MISSZIÓ TELJESÍTVE</h2>
        <p style="color:var(--text);font-size:.92rem">
          ${b.feladatok.length}/${b.feladatok.length} zár feltörve. A ${b.nev.split('—')[1].trim()}
          rétege a tiéd.
        </p>
        ${
          utolso
            ? '<p style="color:var(--magenta)">Minden réteg leomlott. A Sötét Hálózat magja szabaddá vált.</p>'
            : '<p style="color:var(--amber)">A következő misszió feloldva.</p>'
        }
        <button class="btn ${utolso ? 'magenta' : ''}" id="tovabb" style="margin-top:16px">
          ${utolso ? 'A MAG MEGNYITÁSA →' : 'VISSZA A MISSZIÓVEZÉRLŐHÖZ'}
        </button>
      </div>
    `;
    document.getElementById('tovabb').onclick = () => {
      if (utolso && osszesMegoldott() === osszesFeladat()) zaroKepernyo();
      else menuKepernyo();
    };
  }

  /* ---------- ZÁRÓ KÉPERNYŐ (plot twist) -------------------------------- */

  function zaroKepernyo() {
    screen.innerHTML = `
      <div class="panel">
        <div class="mono-label" style="color:var(--green)">// gyökérszintű hozzáférés</div>
        <h2 class="glitch" data-text="SYSTEM COMPROMISED" style="font-size:1.55rem">SYSTEM COMPROMISED</h2>
        <div class="final-code">ACCESS GRANTED</div>
        <p style="font-size:.95rem;color:var(--text)">
          Feltörted a Sötét Hálózatot. Mind a 24 zárat.
        </p>
        <div class="task-brief" style="border-color:var(--green)">
          És most a csavar: az a rendszer, amit az imént szétszedtél — a számrendszerek,
          a moduláris aritmetika és a nagy számok osztói — pontosan az <b>RSA-titkosítás</b>
          alapja. Ez fut minden WhatsApp-üzenetben, minden banki átutalásban,
          minden okostelefonban.
        </div>
        <p style="color:var(--magenta);font-size:1rem;text-align:center;margin-top:16px">
          A matematika nem elmélet.<br>A zsebedben van.
        </p>
        <button class="btn ghost" id="vissza" style="margin-top:18px">← MISSZIÓVEZÉRLŐ</button>
      </div>
      <p class="footer-note">// kapcsolat bontva — 2077</p>
    `;
    document.getElementById('vissza').onclick = () => menuKepernyo();
  }

  /* ---------- indítás ---------------------------------------------------- */

  if (osszesMegoldott() > 0) menuKepernyo(); // van mentett haladás → egyből a menübe
  else bootKepernyo();
})();
