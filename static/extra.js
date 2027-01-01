window.addEventListener('DOMContentLoaded', function() {
  var tb = document.createElement('div'); tb.className = 'toast-box'; document.body.appendChild(tb);
  window.toast = function(txt) {
    var m = document.createElement('div'); m.className = 'toast-msg'; m.innerText = txt; tb.appendChild(m);
    setTimeout(function() { m.style.opacity = '0'; m.style.transition = 'opacity .3s'; setTimeout(function() { m.remove(); }, 300); }, 2500);
  };
  ['ep-mars', 'ep-neptune', 'ep-saturn'].forEach(function(c) { var d = document.createElement('div'); d.className = 'extra-planet ' + c; document.body.appendChild(d); });
  var s1 = document.getElementById('s1'); if (s1) { var orb = document.createElement('div'); orb.className = 'moon-orbit'; orb.innerHTML = '<div class="moon"></div>'; s1.appendChild(orb); }
  for (var k = 0; k < 3; k++) { var cm = document.createElement('div'); cm.className = 'shooting-star'; cm.style.top = (5+k*18)+'%'; cm.style.left = (70+k*12)+'%'; cm.style.animationDelay = (k*2.3)+'s'; document.body.appendChild(cm); }
  var hb = document.createElement('button'); hb.className = 'home-btn'; hb.innerText = '🪐 ORBIT';
  hb.onclick = function() { document.getElementById('s2').style.display = 'none'; document.getElementById('s1').style.display = 'flex'; }; document.body.appendChild(hb);
  var bar = document.createElement('div'); bar.className = 'theme-bar';
  [['','linear-gradient(135deg,#3b82f6,#8b5cf6)'],['th-mars','linear-gradient(135deg,#ef4444,#f97316)'],['th-emerald','linear-gradient(135deg,#059669,#06b6d4)']].forEach(function(t) {
    var b = document.createElement('button'); b.className = 't-dot'; b.style.background = t[1];
    b.onclick = function() { document.body.className = t[0]; localStorage.setItem('orbit_th', t[0]); window.toast(window.currentLang === 'en' ? '🎨 Theme changed!' : '🎨 Téma zmenená!'); }; bar.appendChild(b);
  });
  var gb = document.createElement('button'); gb.id = 'gold-th-btn'; gb.className = 't-dot t-gold'; bar.appendChild(gb); document.body.appendChild(bar);
  var savedTh = localStorage.getItem('orbit_th'); if (savedTh) document.body.className = savedTh;
  var cv = document.createElement('canvas'); cv.id = 'orbit-canvas'; document.body.insertBefore(cv, document.body.firstChild);
  var ctx = cv.getContext('2d'), pts = [], mx = -999, my = -999;
  function res() { cv.width = window.innerWidth; cv.height = window.innerHeight; } res(); window.addEventListener('resize', res);
  document.addEventListener('mousemove', function(e) { mx = e.clientX; my = e.clientY; });
  for (var p = 0; p < 36; p++) pts.push({x: Math.random()*cv.width, y: Math.random()*cv.height, vx: (Math.random()-.5)*.45, vy: (Math.random()-.5)*.45});
  (function anim() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i]; a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > cv.width) a.vx *= -1; if (a.y < 0 || a.y > cv.height) a.vy *= -1;
      ctx.fillStyle = 'rgba(165,180,252,0.5)'; ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.28); ctx.fill();
      for (var j = i + 1; j < pts.length; j++) { var b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 110) { ctx.strokeStyle = 'rgba(129,140,248,' + (0.16 * (1 - d/110)) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
      var dm = Math.hypot(a.x - mx, a.y - my); if (dm < 130) { ctx.strokeStyle = 'rgba(56,189,248,' + (0.3 * (1 - dm/130)) + ')'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke(); }
    }
    requestAnimationFrame(anim);
  })();
  document.querySelectorAll('.card').forEach(function(card) {
    card.addEventListener('mousemove', function(e) { var r = card.getBoundingClientRect(); card.style.transform = 'perspective(600px) rotateX(' + (((e.clientY - r.top)/r.height - .5)*-14) + 'deg) rotateY(' + (((e.clientX - r.left)/r.width - .5)*14) + 'deg) translateY(-6px)'; });
    card.addEventListener('mouseleave', function() { card.style.transform = ''; });
  });
  var COURSES = [
    { name: '1. Základy Pythonu', nameEn: '1. Python Basics', lvls: [
      {id:'t1_0', lbl:'Prvý výpis', lblEn:'First Output', t:'1.1 Prvý výpis', tEn:'1.1 First Output', th:'📖 VYSVETLENIE:\nPríkaz print() vypíše text na obrazovku.\nPríklad: print("Ahoj")', thEn:'📖 EXPLANATION:\nprint() displays text on screen.\nExample: print("Hello")', tk:'🎯 ÚLOHA: Vypíš slovo Orbit', tkEn:'🎯 TASK: Print the word Orbit', ph:'print("...")', ok:function(c){return /print\s*\(\s*['"]Orbit['"]\s*\)/i.test(c)}},
      {id:'t1_1', lbl:'Premenné', lblEn:'Variables', t:'1.2 Premenné', tEn:'1.2 Variables', th:'📖 VYSVETLENIE:\nPremenná ukladá hodnotu.\nPríklad: vek = 15', thEn:'📖 EXPLANATION:\nVariables store values.\nExample: age = 15', tk:'🎯 ÚLOHA: Vytvor premennú x = 10', tkEn:'🎯 TASK: Create variable x = 10', ph:'x = ...', ok:function(c){return /x\s*=\s*10/.test(c)}},
      {id:'t1_2', lbl:'Podmienka if', lblEn:'If Condition', t:'1.3 Podmienka if', tEn:'1.3 If Condition', th:'📖 VYSVETLENIE:\nPodmienka if rozhoduje.\nPríklad: if x > 5:', thEn:'📖 EXPLANATION:\nif makes decisions.\nExample: if x > 5:', tk:'🎯 ÚLOHA: Over či je a > 3:', tkEn:'🎯 TASK: Check if a > 3:', ph:'if ... :', ok:function(c){return /if\s+a\s*>\s*3\s*:/.test(c)}},
      {id:'t1_3', lbl:'Cyklus for', lblEn:'For Loop', t:'1.4 Cyklus for', tEn:'1.4 For Loop', th:'📖 VYSVETLENIE:\nCyklus opakuje kód.\nPríklad: for i in range(5):', thEn:'📖 EXPLANATION:\nfor repeats code.\nExample: for i in range(5):', tk:'🎯 ÚLOHA: Cyklus na 3 opakovania', tkEn:'🎯 TASK: Loop 3 times', ph:'for i in range(...):', ok:function(c){return /for\s+\w+\s+in\s+range\s*\(\s*3\s*\)\s*:/.test(c)}},
      {id:'t1_4', lbl:'Funkcie def', lblEn:'Functions', t:'1.5 Funkcie def', tEn:'1.5 Functions', th:'📖 VYSVETLENIE:\nFunkcia zabalí príkazy.\nPríklad: def test():', thEn:'📖 EXPLANATION:\ndef creates a function.\nExample: def test():', tk:'🎯 ÚLOHA: Vytvor funkciu start():', tkEn:'🎯 TASK: Create function start():', ph:'def ...():', ok:function(c){return /def\s+start\s*\(\s*\)\s*:/.test(c)}}
    ]},
    { name: '2. Pokročilý Python', nameEn: '2. Advanced Python', lvls: [
      {id:'t2_0', lbl:'Zoznamy', lblEn:'Lists', t:'2.1 Zoznamy', tEn:'2.1 Lists', th:'📖 VYSVETLENIE:\nZoznam drží viac hodnôt.\nPríklad: a = [1, 2]', thEn:'📖 EXPLANATION:\nLists hold multiple items.\nExample: a = [1, 2]', tk:'🎯 ÚLOHA: Vytvor cisla = [1, 2, 3]', tkEn:'🎯 TASK: Create cisla = [1, 2, 3]', ph:'cisla = [...]', ok:function(c){return /cisla\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\]/.test(c)}},
      {id:'t2_1', lbl:'Vstup input()', lblEn:'User Input', t:'2.2 Vstup input()', tEn:'2.2 User Input', th:'📖 VYSVETLENIE:\nFunkcia input() načíta text.\nPríklad: m = input()', thEn:'📖 EXPLANATION:\ninput() reads user text.\nExample: m = input()', tk:'🎯 ÚLOHA: Ulož input() do odpoved', tkEn:'🎯 TASK: Save input() to odpoved', ph:'odpoved = ...', ok:function(c){return /odpoved\s*=\s*input\s*\(/.test(c)}},
      {id:'t2_2', lbl:'Cyklus while', lblEn:'While Loop', t:'2.3 Cyklus while', tEn:'2.3 While Loop', th:'📖 VYSVETLENIE:\nBeží kým platí podmienka.\nPríklad: while x > 0:', thEn:'📖 EXPLANATION:\nRuns while condition is true.\nExample: while x > 0:', tk:'🎯 ÚLOHA: Cyklus kým je x < 5:', tkEn:'🎯 TASK: Loop while x < 5:', ph:'while ... :', ok:function(c){return /while\s+x\s*<\s*5\s*:/.test(c)}},
      {id:'t2_3', lbl:'Dĺžka len()', lblEn:'Length len()', t:'2.4 Dĺžka len()', tEn:'2.4 Length len()', th:'📖 VYSVETLENIE:\nZistí počet znakov.\nPríklad: len("Orbit")', thEn:'📖 EXPLANATION:\nCounts items or chars.\nExample: len("Orbit")', tk:'🎯 ÚLOHA: Zisti dĺžku text cez len()', tkEn:'🎯 TASK: Get length of text via len()', ph:'len(...)', ok:function(c){return /len\s*\(\s*text\s*\)/.test(c)}},
      {id:'t2_4', lbl:'Return', lblEn:'Return', t:'2.5 Return', tEn:'2.5 Return', th:'📖 VYSVETLENIE:\nVráti výsledok z funkcie.\nPríklad: return a', thEn:'📖 EXPLANATION:\nReturns value from function.\nExample: return a', tk:'🎯 ÚLOHA: Vráť hodnotu x', tkEn:'🎯 TASK: Return value x', ph:'return ...', ok:function(c){return /return\s+x/.test(c)}}
    ]},
    { name: '3. Python v praxi', nameEn: '3. Practical Python', lvls: [
      {id:'t3p_0', lbl:'Slovníky dict', lblEn:'Dictionaries', t:'3.1 Slovníky (dict)', tEn:'3.1 Dictionaries', th:'📖 VYSVETLENIE:\nSlovník ukladá dvojice kľúč: hodnota.\nPríklad: hrac = {"hp": 100}', thEn:'📖 EXPLANATION:\nStores key: value pairs.\nExample: player = {"hp": 100}', tk:'🎯 ÚLOHA: Vytvor auto = {"znacka": "BMW"}', tkEn:'🎯 TASK: Create auto = {"znacka": "BMW"}', ph:'auto = {...}', ok:function(c){return /auto\s*=\s*\{\s*['"]znacka['"]\s*:\s*['"]BMW['"]\s*\}/.test(c)}},
      {id:'t3p_1', lbl:'Modul random', lblEn:'Random Module', t:'3.2 Modul random', tEn:'3.2 Random Module', th:'📖 VYSVETLENIE:\nNa náhodu načítame modul random.\nPríklad: import random', thEn:'📖 EXPLANATION:\nImport random for luck.\nExample: import random', tk:'🎯 ÚLOHA: Načítaj modul random', tkEn:'🎯 TASK: Import random module', ph:'import ...', ok:function(c){return /import\s+random/.test(c)}},
      {id:'t3p_2', lbl:'Metóda .upper()', lblEn:'Method .upper()', t:'3.3 Veľké písmená', tEn:'3.3 Uppercase', th:'📖 VYSVETLENIE:\nMetóda .upper() zmení text na VEĽKÉ PÍSMENÁ.\nPríklad: meno.upper()', thEn:'📖 EXPLANATION:\n.upper() converts to UPPERCASE.\nExample: name.upper()', tk:'🎯 ÚLOHA: Zmeň premennú slovo cez .upper()', tkEn:'🎯 TASK: Convert slovo via .upper()', ph:'slovo....', ok:function(c){return /slovo\.upper\s*\(\s*\)/.test(c)}},
      {id:'t3p_3', lbl:'Zoznam .append()', lblEn:'List .append()', t:'3.4 Pridanie .append()', tEn:'3.4 List .append()', th:'📖 VYSVETLENIE:\nPridá prvok na koniec zoznamu.\nPríklad: bag.append("mec")', thEn:'📖 EXPLANATION:\nAdds item to end of list.\nExample: bag.append("sword")', tk:'🎯 ÚLOHA: Pridaj 5 do zoznamu cisla', tkEn:'🎯 TASK: Append 5 to cisla', ph:'cisla....', ok:function(c){return /cisla\.append\s*\(\s*5\s*\)/.test(c)}},
      {id:'t3p_4', lbl:'Blok try:', lblEn:'Try / Except', t:'3.5 Ošetrenie chýb', tEn:'3.5 Error Handling', th:'📖 VYSVETLENIE:\nBlok try: zachytí chybu proti pádu.\nPríklad: try:', thEn:'📖 EXPLANATION:\ntry: catches errors safely.\nExample: try:', tk:'🎯 ÚLOHA: Napíš začiatok bloku try:', tkEn:'🎯 TASK: Write start of try: block', ph:'try...', ok:function(c){return /try\s*:/.test(c)}}
    ]}
  ];
  var done = JSON.parse(localStorage.getItem('orbit_done') || '[]');
  var xp = done.length * 20, tIdx = 0, lIdx = 0, selTopic = 0;
  var clr = document.getElementById('clr-btn'), oEl = document.getElementById('o'), mainBox = document.querySelector('.box');
  var ab = document.createElement('button'); ab.className = 'ac-btn';
  var box = document.createElement('div'); box.className = 'ac-box';
  if (clr && oEl) { clr.parentNode.insertBefore(ab, clr); oEl.parentNode.insertBefore(box, oEl); }
  var ov = document.createElement('div'); ov.className = 'fs-map-overlay'; document.body.appendChild(ov);

  function setAcMode(act) {
    oEl.style.setProperty('display', act ? 'none' : 'flex', 'important');
    var r = document.querySelector('.row'); if (r) r.style.setProperty('display', act ? 'none' : 'flex', 'important');
    var ch = document.getElementById('chips'); if (ch) ch.style.setProperty('display', act ? 'none' : 'flex', 'important');
    box.style.setProperty('display', act ? 'flex' : 'none', 'important');
    if (act) mainBox.classList.add('big-academy'); else mainBox.classList.remove('big-academy');
  }

  window.renderAc = function() {
    var isEn = (window.currentLang === 'en'), L = COURSES[tIdx].lvls[lIdx]; box.innerHTML = '';
    var topBar = document.createElement('div'); topBar.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
    var titleEl = document.createElement('b'); titleEl.style.cssText = 'color:#38bdf8;font-size:16px'; titleEl.innerText = isEn ? L.tEn : L.t;
    var mapBtn = document.createElement('button'); mapBtn.className = 'ac-btn'; mapBtn.style.margin = '0';
    mapBtn.innerText = isEn ? '🗺️ 3D Map & Stats (' + xp + ' XP)' : '🗺️ 3D Mapa & Stats (' + xp + ' XP)';
    mapBtn.onclick = function() { selTopic = tIdx; window.open3DMap(); };
    topBar.appendChild(titleEl); topBar.appendChild(mapBtn); box.appendChild(topBar);
    var th = document.createElement('div'); th.style.cssText = 'font-size:14px;color:#e2e8f0;background:#0f172a;padding:14px;border-radius:10px;border-left:4px solid #38bdf8;white-space:pre-wrap;line-height:1.55';
    th.innerText = isEn ? L.thEn : L.th; box.appendChild(th);
    var tk = document.createElement('div'); tk.style.cssText = 'font-size:14px;color:#fbbf24;font-weight:700'; tk.innerText = isEn ? L.tkEn : L.tk; box.appendChild(tk);
    var ta = document.createElement('textarea'); ta.className = 'ac-code'; ta.placeholder = L.ph; box.appendChild(ta);
    var btns = document.createElement('div'); btns.style.cssText = 'display:flex;gap:10px';
    var chk = document.createElement('button'); chk.className = 'btn'; chk.style.padding = '9px 18px'; chk.innerText = isEn ? '✅ Check Code' : '✅ Skontrolovať';
    var hlp = document.createElement('button'); hlp.className = 'mbtn'; hlp.style.margin = '0'; hlp.innerText = isEn ? '🤖 Help me (AI)' : '🤖 Pomôž mi (AI)';
    btns.appendChild(chk); btns.appendChild(hlp); box.appendChild(btns);
    var msg = document.createElement('div'); msg.style.cssText = 'font-size:13.5px;font-weight:700'; box.appendChild(msg);
    chk.onclick = function() {
      if (L.ok(ta.value.trim())) {
        if (done.indexOf(L.id) === -1) { done.push(L.id); localStorage.setItem('orbit_done', JSON.stringify(done)); xp = done.length * 20; localStorage.setItem('orbit_xp', xp); if (window.toast) window.toast('⭐ +20 XP!'); msg.style.color = '#34d399'; msg.innerText = isEn ? '🎉 Correct! +20 XP!' : '🎉 Správne! +20 XP!'; }
        else { msg.style.color = '#38bdf8'; msg.innerText = isEn ? '✅ Correct! (XP claimed)' : '✅ Správne! (XP už máš)'; }
        setTimeout(function() { if (lIdx + 1 < COURSES[tIdx].lvls.length) { lIdx++; window.renderAc(); } else if (tIdx + 1 < COURSES.length) { tIdx++; lIdx = 0; window.renderAc(); } else window.renderAc(); }, 950);
      } else { msg.style.color = '#f87171'; msg.innerText = isEn ? '❌ Try again!' : '❌ Skús to ešte raz!'; }
    };
    hlp.onclick = function() { setAcMode(false); document.getElementById('i').value = (isEn ? 'Explain simply: ' : 'Vysvetli mi jednoducho: ') + (isEn ? L.tEn : L.t) + '\n' + (isEn ? L.thEn : L.th); window.send(); };
  };
  window.open3DMap = function() {
    var isEn = (window.currentLang === 'en'); ov.innerHTML = ''; ov.style.display = 'flex';
    var stage = document.createElement('div'); stage.className = 'fs-map-stage';
    ov.onmousemove = function(e) { stage.style.transform = 'rotateX(' + (((e.clientY/window.innerHeight)-.5)*-10) + 'deg) rotateY(' + (((e.clientX/window.innerWidth)-.5)*10) + 'deg)'; };
    var head = document.createElement('div'); head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;transform:translateZ(35px)';
    var hT = document.createElement('h2'); hT.style.cssText = 'color:#38bdf8;letter-spacing:2px;font-size:22px'; hT.innerText = isEn ? '🌌 ORBIT ACADEMY 3D MAP' : '🌌 ORBIT ACADEMY 3D MAPA';
    var cls = document.createElement('button'); cls.className = 'btn'; cls.style.padding = '8px 18px'; cls.innerText = isEn ? '✖ Close Map' : '✖ Zavrieť Mapu'; cls.onclick = function() { ov.style.display = 'none'; };
    head.appendChild(hT); head.appendChild(cls); stage.appendChild(head);
    var grid = document.createElement('div'); grid.className = 'fs-stats-grid';
    var rank = xp >= 300 ? '👑 Orbit Legend' : (xp >= 100 ? '🏆 Python Master' : (xp >= 40 ? '⚡ Code Hacker' : (isEn ? '🚀 Space Cadet' : '🚀 Kadet')));
    new Array(new Array(isEn?'CURRENT RANK':'AKTUÁLNY RANK', rank, '#a855f7'), new Array(isEn?'TOTAL XP':'CELKOVÉ XP', '⭐ ' + xp + ' / 300 XP', '#fbbf24'), new Array(isEn?'COMPLETED':'SPLNENÉ LEKCIE', '✅ ' + done.length + ' / 15 (' + Math.round(done.length*100/15) + '%)', '#34d399')).forEach(function(s) {
      var c = document.createElement('div'); c.className = 'fs-stat-card'; c.innerHTML = '<div style="font-size:11px;color:#94a3b8;margin-bottom:6px">' + s[0] + '</div><div style="font-size:18px;font-weight:800;color:' + s[2] + '">' + s[1] + '</div>'; grid.appendChild(c);
    });
    stage.appendChild(grid);
    var tBar = document.createElement('div'); tBar.style.cssText = 'display:flex;gap:12px;justify-content:center;transform:translateZ(30px)';
    COURSES.forEach(function(tp, idx) {
      var tLock = (done.length < idx * 5);
      var b = document.createElement('button'); b.className = 'top-pill' + (idx === selTopic ? ' act' : '') + (tLock ? ' lock' : ''); b.style.cssText = 'padding:8px 18px;font-size:13px';
      b.innerText = (tLock ? '🔒 ' : '') + (isEn ? tp.nameEn : tp.name);
      b.onclick = function() { if (!tLock) { selTopic = idx; window.open3DMap(); } }; tBar.appendChild(b);
    });
    stage.appendChild(tBar);
    var path = document.createElement('div'); path.style.cssText = 'display:flex;align-items:center;justify-content:center;padding:24px 0;transform-style:preserve-3d';
    var curT = COURSES[selTopic];
    curT.lvls.forEach(function(lv, k) {
      if (k > 0) { var ln = document.createElement('div'); ln.className = 'fs-line-3d' + (done.indexOf(curT.lvls[k-1].id) > -1 ? ' done' : ''); path.appendChild(ln); }
      var isD = done.indexOf(lv.id) > -1, pD = (k === 0) || (done.indexOf(curT.lvls[k-1].id) > -1), isL = !isD && !pD;
      var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:10px;transform-style:preserve-3d';
      var nd = document.createElement('div'); nd.className = 'fs-node-3d' + (isD ? ' done' : (!isL ? ' cur' : ' lock')); nd.innerText = isD ? '✓' : (isL ? '🔒' : (k + 1));
      var lbl = document.createElement('div'); lbl.style.cssText = 'font-size:12px;color:#cbd5e1;font-weight:600;transform:translateZ(30px)'; lbl.innerText = isEn ? lv.lblEn : lv.lbl;
      nd.onclick = function() {
        if (isL) { if (window.toast) window.toast(isEn ? '🔒 Complete previous level first!' : '🔒 Najprv splň predchádzajúcu lekciu!'); return; }
        ov.style.display = 'none'; tIdx = selTopic; lIdx = k; setAcMode(true); window.renderAc();
      };
      wrap.appendChild(nd); wrap.appendChild(lbl); path.appendChild(wrap);
    });
    stage.appendChild(path);
    var bossRow = document.createElement('div'); bossRow.style.cssText = 'display:flex;justify-content:center;transform:translateZ(40px)';
    var bBtn = document.createElement('button'); bBtn.className = 'btn'; bBtn.style.cssText = 'padding:12px 24px;font-size:14px';
    var unl = done.length >= 15; bBtn.innerText = unl ? (isEn ? '🏆 FINAL BOSS CERTIFICATE' : '🏆 FINÁLNY CERTIFIKÁT') : (isEn ? '🔒 Boss Exam (Complete 15/15 lessons)' : '🔒 Boss Skúška (Dokonči 15/15 lekcií)');
    if (!unl) bBtn.style.opacity = '0.5';
    bBtn.onclick = function() {
      if (!unl) { if (window.toast) window.toast(isEn ? '🔒 Finish all 15 lessons first!' : '🔒 Najprv dokonči všetkých 15 lekcií!'); return; }
      stage.innerHTML = ''; var cert = document.createElement('div'); cert.className = 'cert-card';
      cert.innerHTML = '<div style="font-size:36px">🏆</div><h2 style="color:#facc15">ORBIT PYTHON MASTER CERTIFICATE</h2>';
      var nm = document.createElement('input'); nm.placeholder = isEn ? 'Enter your name...' : 'Zadaj svoje meno...'; nm.style.cssText = 'padding:10px;border-radius:8px;border:1px solid #facc15;background:#020617;color:#fff;text-align:center;font-weight:700;width:260px';
      var dl = document.createElement('button'); dl.className = 'btn'; dl.innerText = isEn ? '⬇ Download PNG' : '⬇ Stiahnuť PNG';
      dl.onclick = function() { var c = document.createElement('canvas'); c.width = 800; c.height = 450; var x = c.getContext('2d'); x.fillStyle = '#090d16'; x.fillRect(0,0,800,450); x.strokeStyle = '#facc15'; x.lineWidth = 8; x.strokeRect(20,20,760,410); x.fillStyle = '#facc15'; x.font = 'bold 30px Segoe UI'; x.textAlign = 'center'; x.fillText('ORBIT AI ACADEMY - CERTIFICATE', 400, 100); x.fillStyle = '#fff'; x.font = 'bold 42px Segoe UI'; x.fillText(nm.value.trim() || 'ORBIT MASTER', 400, 220); x.fillStyle = '#38bdf8'; x.font = '20px Segoe UI'; x.fillText('Python Master • 300 XP • 2027', 400, 300); var a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'Orbit-Certificate.png'; a.click(); };
      var bk = document.createElement('button'); bk.className = 'mbtn'; bk.innerText = isEn ? '← Back to Map' : '← Späť na Mapu'; bk.onclick = window.open3DMap;
      cert.appendChild(nm); cert.appendChild(dl); cert.appendChild(bk); stage.appendChild(cert);
    };
    bossRow.appendChild(bBtn); stage.appendChild(bossRow); ov.appendChild(stage);
  };
  ab.onclick = function() { var open = box.style.display !== 'flex'; setAcMode(open); if (open) window.renderAc(); };
  var rowEl = document.querySelector('.row');
  if (rowEl && !document.getElementById('chips')) { var ch = document.createElement('div'); ch.id = 'chips'; ch.className = 'chips'; rowEl.parentNode.insertBefore(ch, rowEl); }
  var CH_SK = { chat: new Array('Povedz mi vtip 😂', 'Čo je nové vo svete? 🌍'), code: new Array('Vysvetli cykly v Pythone 🐍', 'Precvič matiku ➗'), image: new Array('Futuristické mesto v noci 🌃', 'Astronaut na skateboarde 🛹') };
  var CH_EN = { chat: new Array('Tell me a joke 😂', 'What is new in the world? 🌍'), code: new Array('Explain Python loops 🐍', 'Practice math ➗'), image: new Array('Futuristic city at night 🌃', 'Astronaut on a skateboard 🛹') };
  var STYLES = new Array(new Array('🌃 Cyberpunk', ', cyberpunk style, neon lights, 8k'), new Array('🧊 3D Render', ', 3d render, unreal engine 5, Pixar style'), new Array('⛩️ Anime', ', anime art style, Studio Ghibli aesthetic'));

  var origOp = window.op;
  window.op = function(x) {
    window.md = x; if (origOp) origOp(x);
    ab.style.display = (x === 'code') ? 'inline-block' : 'none'; setAcMode(false);
    var isEn = (window.currentLang === 'en'), el = document.getElementById('chips');
    if (el) {
      el.innerHTML = '';
      var arr = (isEn ? CH_EN : CH_SK)[x] || new Array();
      arr.forEach(function(q) { var s = document.createElement('span'); s.className = 'chip'; s.innerText = q; s.onclick = function() { document.getElementById('i').value = q; window.send(); }; el.appendChild(s); });
      if (x === 'image') { STYLES.forEach(function(st) { var b = document.createElement('span'); b.className = 'chip'; b.style.borderColor = '#38bdf8'; b.innerText = st[0]; b.onclick = function() { var inp = document.getElementById('i'); if (inp && inp.value.trim()) { inp.value += st[1]; window.send(); } else if (inp) { window.toast('🎨 ' + st[0]); inp.focus(); } }; el.appendChild(b); }); }
    }
  };

  var origSetLang = window.setLang;
  window.setLang = function(l) {
    window.currentLang = l; localStorage.setItem('orbit_lang', l); if (origSetLang) origSetLang(l);
    var mEl = document.getElementById('m');
    if (mEl && mEl.style.display === 'flex') { if (box.style.display === 'flex') window.renderAc(); else if (typeof window.op === 'function') window.op(window.md || 'chat'); }
  };

  setInterval(function() {
    var isEn = (window.currentLang === 'en');
    document.querySelectorAll('#btn-sk').forEach(function(b) { b.style.setProperty('background', !isEn ? '#4f46e5' : 'transparent', 'important'); b.style.setProperty('color', !isEn ? '#fff' : '#94a3b8', 'important'); });
    document.querySelectorAll('#btn-en').forEach(function(b) { b.style.setProperty('background', isEn ? '#4f46e5' : 'transparent', 'important'); b.style.setProperty('color', isEn ? '#fff' : '#94a3b8', 'important'); });
    if (xp >= 100) { gb.innerText = '👑'; gb.onclick = function() { document.body.className = 'th-gold'; localStorage.setItem('orbit_th', 'th-gold'); }; }
    else { gb.innerText = '🔒'; gb.onclick = function() { window.toast(isEn ? '🔒 Unlocks at 100 XP!' : '🔒 Odomkne sa pri 100 XP!'); }; }
    var open = box.style.display === 'flex';
    ab.innerText = open ? (isEn ? '💬 Back to chat' : '💬 Späť do chatu') : (isEn ? '🎓 Courses (' + xp + ' XP)' : '🎓 Kurzy (' + xp + ' XP)');
    if (clr) clr.innerText = isEn ? 'Clear memory' : 'Vymazať pamäť';
    var snd = document.getElementById('send-btn'); if (snd) snd.innerText = isEn ? 'Send' : 'Odoslať';
    var inp = document.getElementById('i'); if (inp) inp.placeholder = isEn ? 'Write a message...' : 'Napíš správu...';
    document.querySelectorAll('.msg-row.user .msg-sender').forEach(function(s) { s.innerText = isEn ? 'You' : 'Ty'; });
    document.querySelectorAll('.msg-row.bot').forEach(function(row) {
      var bub = row.querySelector('.bubble'); if (!bub) return;
      var txt = bub.innerText.trim(); if (!txt || txt === 'Orbit premýšľa...' || txt === 'Orbit is thinking...') return;
      var cp = row.querySelector('.mbtn'); if (cp && (cp.innerText.indexOf('Kop') > -1 || cp.innerText.indexOf('Copy') > -1)) cp.innerText = isEn ? '📋 Copy' : '📋 Kopírovať';
      if (!row.querySelector('.spk-btn')) {
        var sb = document.createElement('button'); sb.className = 'cbtn spk-btn'; sb.style.marginLeft = '6px';
        sb.onclick = function() { if (window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); return; } var u = new SpeechSynthesisUtterance(bub.innerText); u.lang = (window.currentLang === 'en') ? 'en-US' : 'sk-SK'; window.speechSynthesis.speak(u); };
        row.appendChild(sb);
      }
      var sBtn = row.querySelector('.spk-btn'); if (sBtn && !window.speechSynthesis.speaking) sBtn.innerText = isEn ? '🔊 Read aloud' : '🔊 Prečítať';
    });
  }, 500);
  setTimeout(function() { window.toast('🚀 ORBIT AI v3.0 Clean Edition'); }, 500);
});
