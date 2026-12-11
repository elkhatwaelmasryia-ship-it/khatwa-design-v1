/* ============================================================
   الخطوة أكاديمي — لوحة التحكم
   ============================================================ */
'use strict';

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const DAYS = ['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];

const state = {
  theme: 'light',
  digits: 'ar',
  accent: 'cobalt',
  rail: false,
  route: 'home',
  studentsFilter: 'all',
  studentsStage: 'all',
  studentsQuery: '',
  studentsSort: 'recent',
  studentTab: 'overview',
  contentFilter: 'all',
  range: 30,
  settingsSection: 'look',
};

/* ---------------- formatting ---------------- */
function arDigits(s){
  return String(s).replace(/[0-9]/g, d => AR_DIGITS[+d]);
}
function num(n, {plain=false}={}){
  if (n === null || n === undefined || n === '') return '—';
  const v = typeof n === 'number' ? n : Number(n);
  const s = Number.isFinite(v) ? v.toLocaleString('en-US') : String(n);
  return (state.digits === 'ar' && !plain) ? arDigits(s) : s;
}
function pct(n){ return num(n) + '٪'; }
function egp(n){ return num(n) + ' ج.م'; }
function dt(iso){
  const d = new Date(iso + 'T00:00:00');
  return num(d.getDate()) + ' ' + MONTHS[d.getMonth()];
}
function ago(hours){
  if (hours < 1) return 'الآن';
  if (hours < 24) return 'قبل ' + num(hours) + ' ساعة';
  if (hours < 48) return 'أمس';
  return 'قبل ' + num(Math.round(hours/24)) + ' يوم';
}
function initials(name){
  const p = name.trim().split(/\s+/);
  return (p[0]?.[0] || '') + (p[1]?.[0] || '');
}
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

/* ---------------- data ---------------- */
const DATA = {
  stats: {
    revenue: 84320, revenuePrev: 74980,
    students: 1284, studentsPrev: 1245, newStudents: 96, renewed: 41,
    completion: 68, minutes: 12480, stuck: 3204,
    courses: 42, live: 3,
  },
  revenue: {
    7:[42,48,44,58,52,66,71],
    30:[38,42,40,47,45,52,49,58,55,62,59,64,61,68,66,72,70,76,73,79,77,82,80,86,83,88,85,90,88,93],
    365:[52,55,58,54,60,63,61,67,70,66,72,75,71,78,80,76,83,85,81,88],
  },
  weekly:[46,52,49,61,58,64,70,66,72,69,76,81],
  heat:[
    [0,0,1,1,2,3,2,1],[0,1,1,2,3,4,3,1],[0,0,1,2,3,4,4,2],
    [1,1,2,3,4,4,3,2],[0,1,2,3,4,5,3,1],[1,2,3,4,4,3,2,1],[0,0,1,2,2,1,0,0]
  ],
  attention:[
    {sev:'bad', icon:'wallet', t:'٦ مدفوعات بانتظار المراجعة', s:'فودافون كاش وإنستاباي · أقدمها من ٣ أيام', n:6, go:'sales'},
    {sev:'warn', icon:'book', t:'٣ كورسات من غير مدرس', s:'فيزياء أولى ثانوي · كيمياء تانية ثانوي · مراجعة عربي', n:3, go:'content'},
    {sev:'info', icon:'chat', t:'١٢ سؤال دعم مفتوح', s:'متوسط زمن الرد ٤ ساعات', n:12, go:'comms'},
    {sev:'warn', icon:'clock', t:'٩ اشتراكات تنتهي هذا الأسبوع', s:'٧ طلاب لم يجدّدوا بعد', n:9, go:'students'},
  ],
  students: [
    {id:'s1', name:'أحمد محمود الشناوي', phone:'01012345678', stage:'تالتة ثانوي', track:'علمي علوم', school:'مدرسة الجيزة الثانوية', courses:4, progress:82, status:'active', paid:'2027-01-20', active:2, avg:88},
    {id:'s2', name:'مريم خالد عبد الرحمن', phone:'01123456789', stage:'تالتة ثانوي', track:'لغات', school:'مدرسة النيل الدولية', courses:3, progress:64, status:'active', paid:'2026-12-28', active:6, avg:91},
    {id:'s3', name:'يوسف عمرو حسن', phone:'01234567890', stage:'تانية ثانوي', track:'علمي رياضة', school:'مدرسة الدقي الثانوية', courses:2, progress:37, status:'expiring', paid:'2026-12-14', active:26, avg:73},
    {id:'s4', name:'نورهان سامي فتحي', phone:'01555667788', stage:'تالتة ثانوي', track:'أدبي', school:'مدرسة العروبة', courses:5, progress:95, status:'active', paid:'2027-02-02', active:1, avg:94},
    {id:'s5', name:'كريم مصطفى عبد الله', phone:'01099887766', stage:'أولى ثانوي', track:'عام', school:'مدرسة الهرم الثانوية', courses:1, progress:12, status:'expired', paid:'2026-11-30', active:72, avg:61},
    {id:'s6', name:'سارة إبراهيم القاضي', phone:'01188776655', stage:'تانية ثانوي', track:'علمي علوم', school:'مدرسة الجيزة الثانوية', courses:3, progress:58, status:'active', paid:'2027-01-09', active:5, avg:85},
    {id:'s7', name:'عمر هشام الديب', phone:'01277889900', stage:'تالتة ثانوي', track:'علمي رياضة', school:'مدرسة الشيخ زايد', courses:4, progress:71, status:'active', paid:'2027-01-25', active:9, avg:79},
    {id:'s8', name:'حبيبة أشرف منصور', phone:'01066554433', stage:'أولى ثانوي', track:'لغات', school:'مدرسة النيل الدولية', courses:2, progress:44, status:'expiring', paid:'2026-12-16', active:14, avg:82},
    {id:'s9', name:'محمد عادل سليمان', phone:'01511223344', stage:'تالتة ثانوي', track:'أدبي', school:'مدرسة العروبة', courses:3, progress:29, status:'active', paid:'2026-12-31', active:31, avg:68},
    {id:'s10', name:'جنى وليد الشريف', phone:'01033445566', stage:'تانية ثانوي', track:'علمي علوم', school:'مدرسة الدقي الثانوية', courses:2, progress:88, status:'active', paid:'2027-01-11', active:3, avg:90},
    {id:'s11', name:'عبد الرحمن طارق', phone:'01299881122', stage:'أولى ثانوي', track:'عام', school:'مدرسة الهرم الثانوية', courses:1, progress:8, status:'expired', paid:'2026-11-20', active:120, avg:57},
    {id:'s12', name:'فاطمة ياسر النجار', phone:'01155443322', stage:'تالتة ثانوي', track:'علمي علوم', school:'مدرسة الجيزة الثانوية', courses:4, progress:76, status:'active', paid:'2027-01-18', active:7, avg:87},
  ],
  courses: [
    {id:'c1', title:'الفيزياء — تالتة ثانوي', stage:'تالتة ثانوي', teacher:'م. محمد عبد الغني', chapters:8, lessons:64, students:412, completion:74, status:'published', price:750, tint:'a', tag:'علمي'},
    {id:'c2', title:'الكيمياء — تالتة ثانوي', stage:'تالتة ثانوي', teacher:'د. منى السيد', chapters:5, lessons:48, students:356, completion:69, status:'published', price:750, tint:'b', tag:'علمي'},
    {id:'c3', title:'الأحياء — تالتة ثانوي', stage:'تالتة ثانوي', teacher:'د. هالة رشدي', chapters:6, lessons:52, students:281, completion:63, status:'published', price:700, tint:'c', tag:'علمي'},
    {id:'c4', title:'الرياضيات البحتة', stage:'تانية ثانوي', teacher:'م. كريم فؤاد', chapters:7, lessons:58, students:194, completion:58, status:'review', price:650, tint:'d', tag:'رياضة'},
    {id:'c5', title:'اللغة الإنجليزية — تأسيس', stage:'أولى ثانوي', teacher:'م. سارة فتحي', chapters:6, lessons:40, students:167, completion:81, status:'published', price:500, tint:'e', tag:'لغات'},
    {id:'c6', title:'مراجعة نهائية — فيزياء', stage:'تالتة ثانوي', teacher:'م. محمد عبد الغني', chapters:3, lessons:18, students:0, completion:0, status:'draft', price:400, tint:'f', tag:'مراجعة'},
    {id:'c7', title:'الكيمياء العضوية', stage:'تالتة ثانوي', teacher:'د. منى السيد', chapters:4, lessons:22, students:143, completion:47, status:'published', price:450, tint:'g', tag:'علمي'},
    {id:'c8', title:'اللغة العربية — نصوص', stage:'تانية ثانوي', teacher:'أ. حسام الدين', chapters:5, lessons:36, students:98, completion:52, status:'draft', price:400, tint:'h', tag:'عربي'},
  ],
  chapters: [
    {n:1, title:'الحركة الدورانية', lessons:8, quiz:2, done:100},
    {n:2, title:'الجاذبية والحركة المدارية', lessons:7, quiz:1, done:100},
    {n:3, title:'الزخم والتصادمات', lessons:9, quiz:2, done:86},
    {n:4, title:'الشغل والطاقة', lessons:8, quiz:2, done:54},
    {n:5, title:'المرونة والاهتزاز', lessons:9, quiz:1, done:12},
    {n:6, title:'الموجات الصوتية', lessons:8, quiz:2, done:0},
    {n:7, title:'الضوء والانعكاس', lessons:8, quiz:1, done:0},
    {n:8, title:'مراجعة شاملة', lessons:7, quiz:3, done:0},
  ],
  teachers: [
    {name:'م. محمد عبد الغني', subject:'فيزياء', courses:3, students:468, rating:4.9, load:86},
    {name:'د. منى السيد', subject:'كيمياء', courses:2, students:499, rating:4.8, load:74},
    {name:'د. هالة رشدي', subject:'أحياء', courses:2, students:281, rating:4.7, load:61},
    {name:'م. كريم فؤاد', subject:'رياضيات', courses:2, students:194, rating:4.6, load:58},
    {name:'م. سارة فتحي', subject:'إنجليزي', courses:2, students:167, rating:4.9, load:43},
    {name:'أ. حسام الدين', subject:'عربي', courses:1, students:98, rating:4.4, load:32},
  ],
  timetable: [
    {day:0, h:4, dur:1, title:'فيزياء · تالتة', teacher:'عبد الغني', tone:'a', live:true},
    {day:0, h:6, dur:2, title:'كيمياء · عضوية', teacher:'منى السيد', tone:'b'},
    {day:1, h:5, dur:1, title:'أحياء · تالتة', teacher:'هالة رشدي', tone:'c'},
    {day:1, h:7, dur:2, title:'رياضيات · تانية', teacher:'كريم فؤاد', tone:'d'},
    {day:2, h:4, dur:2, title:'فيزياء · مراجعة', teacher:'عبد الغني', tone:'a'},
    {day:2, h:8, dur:1, title:'إنجليزي · أولى', teacher:'سارة فتحي', tone:'e'},
    {day:3, h:6, dur:2, title:'كيمياء · تالتة', teacher:'منى السيد', tone:'b'},
    {day:4, h:5, dur:1, title:'عربي · نصوص', teacher:'حسام الدين', tone:'f'},
    {day:4, h:7, dur:2, title:'أحياء · مراجعة', teacher:'هالة رشدي', tone:'c'},
    {day:5, h:4, dur:1, title:'فيزياء · تالتة', teacher:'عبد الغني', tone:'a'},
  ],
  invoices: [
    {id:'INV-2481', student:'أحمد محمود الشناوي', pkg:'باقة الترم الثاني', amount:1500, method:'فودافون كاش', status:'paid', date:'2026-12-10'},
    {id:'INV-2480', student:'مريم خالد عبد الرحمن', pkg:'فيزياء تالتة ثانوي', amount:750, method:'إنستاباي', status:'pending', date:'2026-12-10'},
    {id:'INV-2479', student:'نورهان سامي فتحي', pkg:'باقة الترم الثاني', amount:1500, method:'فيزا', status:'paid', date:'2026-12-09'},
    {id:'INV-2478', student:'يوسف عمرو حسن', pkg:'كيمياء تالتة ثانوي', amount:750, method:'فوري', status:'pending', date:'2026-12-09'},
    {id:'INV-2477', student:'عمر هشام الديب', pkg:'مراجعة نهائية', amount:400, method:'محفظة الخطوة', status:'paid', date:'2026-12-08'},
    {id:'INV-2476', student:'سارة إبراهيم القاضي', pkg:'باقة الترم الثاني', amount:1500, method:'أبل باي', status:'refunded', date:'2026-12-08'},
    {id:'INV-2475', student:'فاطمة ياسر النجار', pkg:'أحياء تالتة ثانوي', amount:700, method:'فودافون كاش', status:'paid', date:'2026-12-07'},
  ],
  methods: [
    {name:'فودافون كاش', amount:28400, share:34, tone:'#B8382C'},
    {name:'إنستاباي', amount:21600, share:26, tone:'#6B4FA0'},
    {name:'فيزا / ماستركارد', amount:16800, share:20, tone:'#0F4C97'},
    {name:'فوري', amount:9100, share:11, tone:'#B0812C'},
    {name:'محفظة الخطوة', amount:5200, share:6, tone:'#12855A'},
    {name:'أبل باي', amount:3220, share:3, tone:'#45535F'},
  ],
  threads: [
    {name:'أحمد الشناوي', t:'الفيديو بيقف عند الدرس الرابع', s:'من ساعتين', unread:2, tone:'a1'},
    {name:'مريم عبد الرحمن', t:'عايزة أغير باقة الترم', s:'من ٤ ساعات', unread:1, tone:'a2'},
    {name:'ولي أمر — يوسف حسن', t:'استفسار عن غياب الحصة', s:'أمس', unread:0, tone:'a3'},
    {name:'كريم مصطفى', t:'الكود مش واصل على الموبايل', s:'أمس', unread:3, tone:'a4'},
    {name:'سارة القاضي', t:'شكراً على المراجعة، استفدت كتير', s:'قبل يومين', unread:0, tone:'a1'},
  ],
  activity: [
    {t:'أحمد الشناوي خلّص «الزخم والتصادمات»', s:'من ٦ دقايق', tone:'a1'},
    {t:'د. منى السيد رفعت درس جديد', s:'من ٢٥ دقيقة', tone:'a2'},
    {t:'٤ اشتراكات جديدة في باقة الترم', s:'من ساعة', tone:'a3'},
    {t:'مراجعة فيزياء بتبدأ ٤ العصر', s:'النهاردة', tone:'a4'},
  ],
};

/* ---------------- chart helpers ---------------- */
let uid = 0;

function smoothPath(pts){
  if (!pts.length) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++){
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

function areaChart(cur, prev, {h=190, xLabels=null, labelPrefix=''}={}){
  const id = 'g' + (++uid);
  const w = 760, padT = 12, padB = 22, padX = 2;
  const all = cur.concat(prev || []);
  const max = Math.max(...all) * 1.12, min = 0;
  const n = cur.length;
  const X = i => padX + (w - padX * 2) * (i / (n - 1));
  const Y = v => padT + (h - padT - padB) * (1 - (v - min) / (max - min));
  const pts = cur.map((v, i) => [X(i), Y(v)]);
  const ptsPrev = (prev || []).map((v, i) => [X(i), Y(v)]);
  const line = smoothPath(pts);
  const area = `${line} L${X(n - 1)},${h - padB} L${X(0)},${h - padB} Z`;
  const gridY = [0.25, 0.5, 0.75, 1].map(f => {
    const y = padT + (h - padT - padB) * f;
    return `<line class="grid-line" x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
  }).join('');
  const last = pts[pts.length - 1];
  const labels = (xLabels || []).map(l =>
    `<text x="${l.x}" y="${h - 5}" text-anchor="${l.anchor || 'middle'}">${esc(l.t)}</text>`).join('');
  return `
  <div class="chart-wrap" data-values='${JSON.stringify(cur)}' data-prefix="${esc(labelPrefix)}">
    <svg class="chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="height:${h}px">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity=".22"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${gridY}
      ${prev ? `<path class="line-2" d="${smoothPath(ptsPrev)}"/>` : ''}
      <path d="${area}" fill="url(#${id})"/>
      <path class="line" d="${line}"/>
      <circle class="pt" cx="${last[0]}" cy="${last[1]}" r="4"/>
      ${labels}
    </svg>
    <div class="chart-cursor" style="position:absolute;top:0;bottom:22px;width:1px;background:var(--accent-line);opacity:0;pointer-events:none"></div>
    <div class="chart-tip"></div>
  </div>`;
}

function bindCharts(root=document){
  root.querySelectorAll('.chart-wrap').forEach(wrap => {
    if (wrap.dataset.bound) return;
    wrap.dataset.bound = '1';
    const values = JSON.parse(wrap.dataset.values || '[]');
    const prefix = wrap.dataset.prefix || '';
    const cursor = wrap.querySelector('.chart-cursor');
    const tip = wrap.querySelector('.chart-tip');
    const svg = wrap.querySelector('svg');
    wrap.addEventListener('mousemove', e => {
      const r = svg.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const i = Math.round(ratio * (values.length - 1));
      cursor.style.opacity = 1;
      cursor.style.insetInlineStart = (ratio * r.width) + 'px';
      tip.classList.add('on');
      tip.textContent = prefix + num(values[i]) + (prefix === '' ? '' : '');
      tip.style.insetInlineStart = (ratio * r.width) + 'px';
      tip.style.top = '18px';
    });
    wrap.addEventListener('mouseleave', () => {
      cursor.style.opacity = 0;
      tip.classList.remove('on');
    });
  });
}

function gauge(value, size=104){
  const r = (size - 12) / 2, c = 2 * Math.PI * r;
  const dash = c * (value / 100);
  return `<div class="gauge" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle class="track" cx="${size/2}" cy="${size/2}" r="${r}"/>
      <circle class="val" cx="${size/2}" cy="${size/2}" r="${r}"
        stroke-dasharray="${dash.toFixed(1)} ${(c - dash).toFixed(1)}"/>
    </svg>
    <div class="gauge-txt"><b>${pct(value)}</b><span>إكمال</span></div>
  </div>`;
}

function miniBars(values, hiLast=true){
  const max = Math.max(...values);
  return `<div class="bars">${values.map((v, i) =>
    `<i class="${hiLast && i === values.length - 1 ? 'hi' : ''}" style="height:${Math.max(12, (v / max) * 100)}%" title="${num(v)}"></i>`).join('')}</div>`;
}

function heatmap(){
  const hours = ['٢م','٤م','٦م','٨م','١٠م','١٢ص','٢ص','٤ص'];
  let html = '<div class="heat">';
  html += '<div></div>' + hours.map(h => `<div class="heat-x">${h}</div>`).join('');
  DATA.heat.forEach((row, d) => {
    html += `<div class="heat-day">${DAYS[d].replace('ال','')}</div>`;
    row.forEach(v => {
      const a = v === 0 ? 0 : (state.theme === 'dark' ? 0.10 + (v / 5) * 0.62 : 0.12 + (v / 5) * 0.78);
      html += `<div class="heat-cell" style="${v ? `background:color-mix(in srgb, var(--accent) ${Math.round(a*100)}%, var(--surface-3))` : ''}" title="${num(v*11)} مشاهدة"></div>`;
    });
  });
  return html + '</div>';
}

/* ---------------- shared components ---------------- */
function pillFor(status){
  const map = {
    active:['ok','نشط'], expiring:['warn','ينتهي قريب'], expired:['bad','منتهي'],
    published:['ok','منشور'], draft:['neutral','مسودة'], review:['warn','بانتظار المراجعة'],
    paid:['ok','مدفوع'], pending:['warn','معلّق'], refunded:['bad','مرتجع'],
  };
  const [cls, label] = map[status] || ['neutral', status];
  return `<span class="pill ${cls}"><i class="dot"></i>${label}</span>`;
}

function card({title, sub, action, body, cls='', span='sp-4', pad=true}){
  return `<section class="card ${span} ${cls}">
    ${title ? `<div class="card-h"><div class="card-txt"><div class="card-t">${title}</div>${sub ? `<div class="card-s">${sub}</div>` : ''}</div>${action ? `<div class="card-a">${action}</div>` : ''}</div>` : ''}
    ${body}
  </section>`;
}

function pageHeader({title, sub, actions=''}){
  return `<div class="ph"><div class="ph-txt"><h1>${title}</h1><p>${sub}</p></div>
    ${actions ? `<div class="ph-actions">${actions}</div>` : ''}</div>`;
}

function toast(msg){
  const box = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<svg class="i"><use href="#i-check"/></svg><span>${esc(msg)}</span>`;
  box.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; }, 2400);
  setTimeout(() => el.remove(), 2800);
}

/* ============================================================
   screens
   ============================================================ */
function screenHome(){
  const s = DATA.stats;
  const rev = DATA.revenue[state.range];
  const prevMap = {
    7:[35,40,38,49,44,55,60], 30:[30,34,33,39,37,44,41,49,46,52,49,54,51,58,56,61,59,64,62,67,65,70,68,73,71,76,74,78,76,80],
    365:[44,47,49,45,51,54,52,57,60,56,62,65,61,67,69,65,71,73,69,75],
  };
  const xl = state.range === 7
    ? ['السبت','الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة'].map((t, i) => ({x: 2 + (756/6)*i, t, anchor: i === 0 ? 'start' : i === 6 ? 'end' : 'middle'}))
    : state.range === 30
      ? [0, 7, 14, 21, 29].map(i => ({x: 2 + (756/29)*i, t: num(i + 1), anchor: i === 0 ? 'start' : i === 29 ? 'end' : 'middle'}))
      : [0, 4, 9, 14, 19].map(i => ({x: 2 + (756/19)*i, t: MONTHS[7 + i], anchor: i === 0 ? 'start' : i === 19 ? 'end' : 'middle'}));

  const liveRow = (t, title, teacher, tone, live) => `
    <div class="row">
      <div class="sev ${live ? 'bad' : 'info'}" style="${live ? 'background:var(--bad-soft);color:var(--bad)' : ''}"><svg class="i"><use href="#i-${live ? 'live' : 'play'}"/></svg></div>
      <div class="row-main">
        <div class="row-t">${title}</div>
        <div class="row-s">${teacher} · ${t}</div>
      </div>
      <div class="row-end">${live ? '<span class="pill live"><i class="dot"></i>مباشر</span>' : '<span class="tiny muted">' + t + '</span>'}</div>
    </div>`;

  const attention = DATA.attention.map(a => `
    <a class="row" href="#/${a.go}">
      <div class="sev ${a.sev}"><svg class="i"><use href="#i-${a.icon}"/></svg></div>
      <div class="row-main"><div class="row-t">${a.t}</div><div class="row-s">${a.s}</div></div>
      <div class="row-end"><span class="count">${num(a.n)}</span><span class="row-go"><svg class="i"><use href="#i-back"/></svg></span></div>
    </a>`).join('');

  const topCourses = DATA.courses.filter(c => c.status === 'published').slice(0, 4).map(c => `
    <tr class="click" data-go="#/course/${c.id}">
      <td><span class="t-name">${c.title}</span><span class="t-sub">${c.teacher}</span></td>
      <td class="num">${num(c.students)}</td>
      <td><div class="bar-cell"><div class="bar"><i style="width:${c.completion}%"></i></div><span>${pct(c.completion)}</span></div></td>
      <td class="num muted">${num(c.lessons)} درس</td>
    </tr>`).join('');

  return `
  ${pageHeader({
    title: 'الرئيسية',
    sub: `الجمعة ${num(11)} ديسمبر ${num(2026)} · نظرة سريعة على الأكاديمية`,
    actions: `<button class="btn btn-ghost" data-toast="التقرير جاهز للتحميل"><svg class="i"><use href="#i-doc"/></svg>تقرير الأسبوع</button>
              <button class="btn btn-primary" data-toast="هيتفتح نموذج الإضافة"><svg class="i"><use href="#i-plus"/></svg>إضافة طالب</button>`
  })}

  <div class="grid">
    ${card({
      span: 'sp-8',
      title: 'الإيرادات',
      sub: 'مقارنة بالفترة اللي فاتت',
      action: `<div class="seg" data-seg="range">
        <button class="${state.range === 7 ? 'on' : ''}" data-range="7">٧ أيام</button>
        <button class="${state.range === 30 ? 'on' : ''}" data-range="30">٣٠ يوم</button>
        <button class="${state.range === 365 ? 'on' : ''}" data-range="365">سنة</button>
      </div>`,
      body: `
        <div style="display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:2px">
          <div class="big-num">${num(s.revenue)}<small>ج.م</small></div>
          <span class="delta up"><svg class="i"><use href="#i-up"/></svg>${pct(12.4)}</span>
          <span class="tiny muted" style="margin-inline-start:auto">الفترة السابقة ${num(s.revenuePrev)} ج.م</span>
        </div>
        ${areaChart(rev, prevMap[state.range], {xLabels: xl, labelPrefix: ''})}
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px">
          <div class="legend">
            <span><i style="background:var(--accent)"></i>هذه الفترة</span>
            <span><i style="background:var(--ink-4)"></i>الفترة السابقة</span>
          </div>
          <span class="tiny muted">آخر تحديث ${num('3:20')} م</span>
        </div>`
    })}

    ${card({
      span: 'sp-4',
      title: 'الطلاب',
      sub: `${num(s.students)} مسجل في المنصة`,
      action: `<a class="link" href="#/students">الكل<svg class="i"><use href="#i-back"/></svg></a>`,
      body: `
        <div class="big-num" style="margin-bottom:2px">${num(s.students)}</div>
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
          <span class="delta up"><svg class="i"><use href="#i-up"/></svg>${num(39)}</span>
          <span class="tiny muted">هذا الشهر</span>
        </div>
        ${miniBars(DATA.weekly)}
        <div class="hr"></div>
        <div class="kv"><span>طلاب جدد</span><b>${num(s.newStudents)}</b></div>
        <div class="kv"><span>اشتراكات متجددة</span><b>${num(s.renewed)}</b></div>`
    })}

    ${card({
      span: 'sp-4',
      title: 'إكمال الدروس',
      sub: 'متوسط آخر ٣٠ يوم',
      body: `
        <div style="display:flex;align-items:center;gap:16px">
          ${gauge(s.completion, 104)}
          <div style="flex:1;min-width:0">
            <div class="kv"><span>دقايق اتشافت</span><b>${num(s.minutes)}</b></div>
            <div class="kv"><span>طلاب وقفوا في النص</span><b>${num(s.stuck)}</b></div>
            <div class="kv"><span>متوسط الدرس</span><b>${num(18)} دقيقة</b></div>
          </div>
        </div>`
    })}

    ${card({
      span: 'sp-4',
      title: 'حصص النهاردة',
      sub: `${num(3)} حصص · واحدة مباشرة`,
      action: `<a class="link" href="#/teaching">الجدول<svg class="i"><use href="#i-back"/></svg></a>`,
      body: `<div class="rows">
        ${liveRow('٤:٠٠ م', 'فيزياء — الحركة الدورانية', 'م. محمد عبد الغني', 'a', true)}
        ${liveRow('٦:٣٠ م', 'كيمياء — المركبات العضوية', 'د. منى السيد', 'b', false)}
        ${liveRow('٨:٠٠ م', 'مراجعة رياضيات', 'م. كريم فؤاد', 'd', false)}
      </div>`
    })}

    ${card({
      span: 'sp-4',
      title: 'محتاج انتباهك',
      sub: `${num(4)} حاجات مفتوحة`,
      body: `<div class="rows" style="margin:0 -6px">${attention}</div>`
    })}

    ${card({
      span: 'sp-8',
      title: 'أفضل الكورسات',
      sub: 'بعدد الطلاب المشتركين',
      action: `<a class="link" href="#/content">كل الكورسات<svg class="i"><use href="#i-back"/></svg></a>`,
      body: `<div class="tbl-wrap"><table>
        <thead><tr><th>الكورس</th><th>طلاب</th><th style="width:170px">نسبة الإكمال</th><th>المحتوى</th></tr></thead>
        <tbody>${topCourses}</tbody>
      </table></div>`
    })}

    ${card({
      span: 'sp-4',
      title: 'أوقات المشاهدة',
      sub: 'متوسط الأسبوع',
      action: `<span class="tiny muted">أعلى وقت ٨ م</span>`,
      body: heatmap() + `<div class="legend" style="margin-top:10px;justify-content:flex-end">
        <span class="tiny muted">أقل</span>
        <span style="display:flex;gap:3px">
          ${[0.12,0.3,0.5,0.7,0.9].map(a => `<i style="width:10px;height:10px;border-radius:3px;background:color-mix(in srgb,var(--accent) ${Math.round(a*100)}%,var(--surface-3))"></i>`).join('')}
        </span>
        <span class="tiny muted">أكتر</span>
      </div>`
    })}
  </div>`;
}

/* ---------------- students ---------------- */
function studentRows(){
  let rows = DATA.students.slice();
  const q = state.studentsQuery.trim();
  if (q) rows = rows.filter(s => s.name.includes(q) || s.phone.includes(q));
  if (state.studentsFilter !== 'all') rows = rows.filter(s => s.status === state.studentsFilter);
  if (state.studentsStage !== 'all') rows = rows.filter(s => s.stage === state.studentsStage);
  if (state.studentsSort === 'name') rows.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  if (state.studentsSort === 'progress') rows.sort((a, b) => b.progress - a.progress);
  if (state.studentsSort === 'recent') rows.sort((a, b) => a.active - b.active);
  return rows;
}

function screenStudents(){
  const counts = {all: DATA.students.length, active: 0, expiring: 0, expired: 0};
  DATA.students.forEach(s => counts[s.status]++);
  const rows = studentRows();
  const tones = ['a1','a2','a3','a4'];

  const chips = [
    ['all', 'الكل', 1284], ['active', 'نشط', 1042], ['expiring', 'ينتهي قريب', 9], ['expired', 'منتهي', 233],
  ].map(([k, label, n]) =>
    `<button class="chip ${state.studentsFilter === k ? 'on' : ''}" data-filter="${k}">${label} <b>${num(n)}</b></button>`).join('');

  const body = rows.map((s, i) => `
    <tr class="click" data-go="#/student/${s.id}">
      <td>
        <div class="cell-person">
          <span class="mini-av ${tones[i % 4]}">${initials(s.name)}</span>
          <span><span class="t-name">${s.name}</span><span class="t-sub">${s.phone}</span></span>
        </div>
      </td>
      <td class="col-stage"><span class="t-name">${s.stage}</span><span class="t-sub">${s.track}</span></td>
      <td class="num col-courses">${num(s.courses)} كورس</td>
      <td><div class="bar-cell"><div class="bar"><i style="width:${s.progress}%"></i></div><span>${pct(s.progress)}</span></div></td>
      <td>${pillFor(s.status)}</td>
      <td class="col-sub"><span class="t-name">${dt(s.paid)}</span><span class="t-sub">${ago(s.active)}</span></td>
      <td style="width:36px"><button class="icon-btn" style="width:28px;height:28px" data-toast="خيارات ${esc(s.name)}"><svg class="i"><use href="#i-dots"/></svg></button></td>
    </tr>`).join('');

  return `
  ${pageHeader({
    title: 'الطلاب',
    sub: `${num(1284)} طالب مسجل · ${num(1042)} نشط هذا الشهر`,
    actions: `<button class="btn btn-ghost" data-toast="هيتم تصدير الملف كـ Excel"><svg class="i"><use href="#i-doc"/></svg>تصدير</button>
              <button class="btn btn-primary" data-toast="هيتفتح نموذج إضافة طالب"><svg class="i"><use href="#i-plus"/></svg>إضافة طالب</button>`
  })}
  <section class="card">
    <div class="toolbar">
      <div class="chips">${chips}</div>
      <div class="top-gap" style="flex:1"></div>
      <label class="search-inline"><svg class="i"><use href="#i-search"/></svg>
        <input class="input" id="stSearch" placeholder="اسم الطالب أو الموبايل" value="${esc(state.studentsQuery)}">
      </label>
      <select class="select" id="stStage">
        ${['all','أولى ثانوي','تانية ثانوي','تالتة ثانوي'].map(v =>
          `<option value="${v}" ${state.studentsStage === v ? 'selected' : ''}>${v === 'all' ? 'كل الصفوف' : v}</option>`).join('')}
      </select>
      <select class="select" id="stSort">
        <option value="recent" ${state.studentsSort === 'recent' ? 'selected' : ''}>الأحدث نشاطًا</option>
        <option value="name" ${state.studentsSort === 'name' ? 'selected' : ''}>الاسم</option>
        <option value="progress" ${state.studentsSort === 'progress' ? 'selected' : ''}>نسبة الإكمال</option>
      </select>
    </div>
    <div class="tbl-wrap"><table>
      <thead><tr>
        <th>الطالب</th><th class="col-stage">الصف</th><th class="col-courses">الكورسات</th><th style="width:150px">التقدم</th>
        <th>الحالة</th><th class="col-sub">الاشتراك</th><th></th>
      </tr></thead>
      <tbody>${body || `<tr><td colspan="7"><div class="empty">مفيش طالب مطابق للفلتر ده</div></td></tr>`}</tbody>
    </table></div>
    <div class="tbl-foot">
      <span>عرض ${num(rows.length)} من ${num(1284)} طالب</span>
      <div class="pager">
        <button aria-label="السابق"><svg class="i" style="transform:scaleX(-1)"><use href="#i-back"/></svg></button>
        <button class="on">١</button><button>٢</button><button>٣</button><span style="padding:0 4px">…</span><button>١٠٧</button>
        <button aria-label="التالي"><svg class="i"><use href="#i-back"/></svg></button>
      </div>
    </div>
  </section>`;
}

function screenStudent(id){
  const s = DATA.students.find(x => x.id === id) || DATA.students[0];
  const tabs = [['overview','نظرة عامة'],['courses','الكورسات'],['payments','المدفوعات'],['attendance','الحضور']];
  const enrolled = DATA.courses.slice(0, s.courses);

  const tabsHtml = `<div class="tabs">${tabs.map(([k, l]) =>
    `<button class="tab ${state.studentTab === k ? 'on' : ''}" data-stab="${k}">${l}</button>`).join('')}</div>`;

  let content = '';
  if (state.studentTab === 'overview'){
    content = `<div class="grid">
      ${card({span:'sp-8', title:'الكورسات المشترك فيها', sub:`${num(enrolled.length)} كورسات · متوسط الإكمال ${pct(s.progress)}`, body:
        `<div class="rows">${enrolled.map(c => `
          <div class="row" data-go="#/course/${c.id}" style="cursor:pointer">
            <div class="sev info"><svg class="i"><use href="#i-book"/></svg></div>
            <div class="row-main"><div class="row-t">${c.title}</div><div class="row-s">${c.teacher} · ${num(c.lessons)} درس</div></div>
            <div class="row-end"><div class="bar" style="width:80px"><i style="width:${Math.min(100, c.completion + 8)}%"></i></div><span class="tiny num">${pct(Math.min(100, c.completion + 8))}</span></div>
          </div>`).join('')}</div>`})}
      ${card({span:'sp-4', title:'بيانات الطالب', body:`
        <div class="kv"><span>الموبايل</span><b dir="ltr">${s.phone}</b></div>
        <div class="kv"><span>الصف</span><b>${s.stage}</b></div>
        <div class="kv"><span>الشعبة</span><b>${s.track}</b></div>
        <div class="kv"><span>المدرسة</span><b>${s.school}</b></div>
        <div class="kv"><span>تاريخ التسجيل</span><b>${num(12)} سبتمبر ${num(2026)}</b></div>
        <div class="hr"></div>
        <div class="note"><svg class="i"><use href="#i-${s.status === 'active' ? 'check' : 'alert'}"/></svg>
          <div><b>${s.status === 'active' ? 'الاشتراك ساري' : 'الاشتراك محتاج متابعة'}</b><br>مدفوع لحد ${dt(s.paid)} · متجدد ${num(3)} مرات · ${num(9)} كورسات خلصها</div>
        </div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button class="btn btn-primary" style="flex:1" data-toast="هيتم إرسال رسالة للطالب"><svg class="i"><use href="#i-chat"/></svg>رسالة</button>
          <button class="btn" data-toast="هيتفتح ملف الطالب"><svg class="i"><use href="#i-doc"/></svg></button>
        </div>`})}
      ${card({span:'sp-12', title:'آخر النشاط', sub:'آخر ٤ أحداث على حساب الطالب', body:`
        <div class="timeline">
          ${[['خلّص درس «الزخم والتصادمات» في الفيزياء','من ٦ دقايق'],
             ['دفع فاتورة باقة الترم الثاني — ١,٥٠٠ ج.م','من ٣ ساعات'],
             ['حضر حصة الكيمياء المباشرة','أمس'],
             ['بدأ كورس الأحياء — الفصل الأول','قبل ٣ أيام']].map(([t, w]) => `
            <div class="tl-item"><span class="tl-dot"></span>
              <div class="tl-txt">${t}</div><span class="tl-time">${w}</span></div>`).join('')}
        </div>`})}
    </div>`;
  } else if (state.studentTab === 'courses'){
    content = card({span:'sp-12', title:'سجل الكورسات', sub:`${num(enrolled.length)} كورسات مشترك فيها`, body:`
      <div class="tbl-wrap"><table>
        <thead><tr><th>الكورس</th><th>المدرس</th><th>الفصول</th><th style="width:170px">التقدم</th><th>آخر مشاهدة</th><th>الحالة</th></tr></thead>
        <tbody>${enrolled.map(c => `<tr>
          <td><span class="t-name">${c.title}</span><span class="t-sub">${c.stage}</span></td>
          <td>${c.teacher}</td>
          <td class="num">${num(c.chapters)} / ${num(c.chapters)}</td>
          <td><div class="bar-cell"><div class="bar"><i style="width:${c.completion}%"></i></div><span>${pct(c.completion)}</span></div></td>
          <td class="num muted">${ago(2 + c.chapters)}</td>
          <td>${pillFor('active')}</td>
        </tr>`).join('')}</tbody>
      </table></div>`});
  } else if (state.studentTab === 'payments'){
    const inv = DATA.invoices.slice(0, 4);
    content = card({span:'sp-12', title:'المدفوعات', sub:`إجمالي ${egp(4450)} · آخر دفعة ${dt('2026-12-10')}`, body:`
      <div class="tbl-wrap"><table>
        <thead><tr><th>الفاتورة</th><th>الباقة</th><th>المبلغ</th><th>طريقة الدفع</th><th>التاريخ</th><th>الحالة</th></tr></thead>
        <tbody>${inv.map(v => `<tr>
          <td class="num" style="font-weight:600">${v.id}</td><td>${v.pkg}</td>
          <td class="num">${egp(v.amount)}</td><td class="muted">${v.method}</td>
          <td class="num muted">${dt(v.date)}</td><td>${pillFor(v.status)}</td>
        </tr>`).join('')}</tbody>
      </table></div>`});
  } else {
    const weeks = 5;
    let cells = '';
    for (let i = 0; i < 35; i++){
      const v = [0,1,1,2,0,2,1,1,2,2,0,1,2,1,1,2,0,1,2,2,1,0,1,2,1,2,2,0,1,1,2,2,1,0,1][i];
      const a = v === 0 ? 0 : 0.18 + v * 0.28;
      cells += `<div class="heat-cell" style="aspect-ratio:1/1;${v ? `background:color-mix(in srgb,var(--accent) ${Math.round(a*100)}%,var(--surface-3))` : ''}"></div>`;
    }
    content = `<div class="grid">
      ${card({span:'sp-8', title:'سجل الحضور', sub:'آخر ٥ أسابيع', body:
        `<div class="legend" style="margin-bottom:10px"><span><i style="background:var(--accent)"></i>حضر</span><span><i style="background:var(--surface-3)"></i>غاب</span></div>
        <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">${cells}</div>
        <div class="hr"></div>
        <div style="display:flex;gap:24px">
          <div class="stat"><b>${num(24)}</b><span>حصة حضرها</span></div>
          <div class="stat"><b>${num(2)}</b><span>غياب</span></div>
          <div class="stat"><b>${pct(92)}</b><span>نسبة الحضور</span></div>
        </div>`})}
      ${card({span:'sp-4', title:'آخر الحصص', body:`<div class="rows">
        ${['فيزياء · الحركة الدورانية','كيمياء · العضوية','أحياء · الوراثة','رياضيات · التفاضل'].map((t,i) => `
          <div class="row"><div class="sev ok"><svg class="i"><use href="#i-check"/></svg></div>
          <div class="row-main"><div class="row-t">${t}</div><div class="row-s">${ago(i*26+3)}</div></div></div>`).join('')}
      </div>`})}
    </div>`;
  }

  return `
  <a class="btn btn-quiet btn-sm" href="#/students" style="margin-bottom:12px"><svg class="i"><use href="#i-back"/></svg>كل الطلاب</a>
  <section class="card" style="margin-bottom:14px">
    <div class="profile">
      <div class="pf-av">${initials(s.name)}</div>
      <div style="flex:1;min-width:200px">
        <div class="pf-name">${s.name} ${pillFor(s.status)}</div>
        <div class="pf-meta">
          <span><svg class="i"><use href="#i-users"/></svg>${s.stage} · ${s.track}</span>
          <span dir="ltr">${s.phone}</span>
          <span><svg class="i"><use href="#i-pin"/></svg>${s.school}</span>
        </div>
      </div>
      <div style="display:flex;gap:26px;flex-wrap:wrap">
        <div class="stat"><b>${num(s.courses)}</b><span>كورسات</span></div>
        <div class="stat"><b>${pct(s.progress)}</b><span>إكمال</span></div>
        <div class="stat"><b>${pct(s.avg)}</b><span>متوسط الاختبارات</span></div>
        <div class="stat"><b>${num(24)}</b><span>حصة حضرها</span></div>
      </div>
    </div>
  </section>
  ${tabsHtml}
  ${content}`;
}

/* ---------------- content ---------------- */
function screenContent(){
  const filters = [['all','كل الكورسات'],['published','منشور'],['review','بانتظار المراجعة'],['draft','مسودة']];
  const list = DATA.courses.filter(c => state.contentFilter === 'all' || c.status === state.contentFilter);

  const cards = list.map(c => `
    <article class="ccard" data-go="#/course/${c.id}">
      <div class="cover">
        <div class="cover-art t-${c.tint}"></div>
        <span class="pill ${c.status === 'published' ? 'ok' : c.status === 'review' ? 'warn' : 'neutral'}">${c.status === 'published' ? 'منشور' : c.status === 'review' ? 'مراجعة' : 'مسودة'}</span>
        <span class="cover-label">${c.tag}</span>
      </div>
      <div class="ccard-b">
        <div class="ccard-t">${c.title}</div>
        <div class="ccard-m"><span class="mini-av a1" style="width:22px;height:22px;font-size:9px">${initials(c.teacher)}</span>${c.teacher}</div>
        <div class="ccard-m" style="gap:12px">
          <span>${num(c.chapters)} فصول · ${num(c.lessons)} درس</span>
        </div>
        <div class="bar-cell" style="margin-top:2px"><div class="bar" style="flex:1"><i style="width:${c.completion}%"></i></div><span>${pct(c.completion)}</span></div>
        <div class="ccard-f">
          <span class="price">${num(c.price)}<small>ج.م</small></span>
          <span class="tiny muted">${num(c.students)} طالب</span>
        </div>
      </div>
    </article>`).join('');

  return `
  ${pageHeader({
    title: 'الكورسات',
    sub: `${num(42)} كورس · ${num(31)} منشور · ${num(2)} بانتظار المراجعة`,
    actions: `<button class="btn btn-ghost" data-toast="هيتفتح ترتيب الفصول"><svg class="i"><use href="#i-filter"/></svg>ترتيب</button>
              <button class="btn btn-primary" data-toast="هيتفتح نموذج كورس جديد"><svg class="i"><use href="#i-plus"/></svg>كورس جديد</button>`
  })}
  <div class="toolbar">
    <div class="chips">${filters.map(([k,l]) => `<button class="chip ${state.contentFilter === k ? 'on' : ''}" data-cfilter="${k}">${l}</button>`).join('')}</div>
    <div style="flex:1"></div>
    <div class="seg"><button class="on">شبكة</button><button data-toast="عرض الجدول">جدول</button></div>
  </div>
  <div class="courses">${cards}</div>`;
}

function screenCourse(id){
  const c = DATA.courses.find(x => x.id === id) || DATA.courses[0];
  const totalLessons = DATA.chapters.reduce((a, ch) => a + ch.lessons, 0);
  const chapters = DATA.chapters.map(ch => `
    <div class="row" style="padding:11px 6px">
      <div class="sev ${ch.done === 100 ? 'ok' : ch.done > 0 ? 'info' : 'warn'}">${ch.done === 100 ? '<svg class="i"><use href="#i-check"/></svg>' : num(ch.n)}</div>
      <div class="row-main">
        <div class="row-t">${ch.title}</div>
        <div class="row-s">${num(ch.lessons)} دروس · ${num(ch.quiz)} اختبار</div>
      </div>
      <div class="row-end">
        <div class="bar" style="width:90px"><i style="width:${ch.done}%"></i></div>
        <span class="tiny num muted" style="min-width:34px;text-align:end">${pct(ch.done)}</span>
        <button class="icon-btn" style="width:26px;height:26px" data-toast="خيارات الفصل"><svg class="i"><use href="#i-dots"/></svg></button>
      </div>
    </div>`).join('');

  return `
  <a class="btn btn-quiet btn-sm" href="#/content" style="margin-bottom:12px"><svg class="i"><use href="#i-back"/></svg>كل الكورسات</a>
  <section class="card" style="margin-bottom:14px;overflow:hidden;padding:0">
    <div style="display:flex;gap:18px;flex-wrap:wrap;padding:18px">
      <div class="cover" style="width:190px;height:118px;border-radius:14px;flex:none">
        <div class="cover-art t-${c.tint}"></div>
        <span class="cover-label">${c.tag}</span>
      </div>
      <div style="flex:1;min-width:220px">
        <div class="pf-name" style="font-size:19px">${c.title} ${pillFor(c.status)}</div>
        <div class="pf-meta">
          <span>${c.teacher}</span><span>${c.stage}</span><span>${num(c.chapters)} فصول · ${num(totalLessons)} درس</span>
        </div>
        <div style="display:flex;gap:26px;margin-top:14px;flex-wrap:wrap">
          <div class="stat"><b>${num(c.students)}</b><span>طالب مشترك</span></div>
          <div class="stat"><b>${pct(c.completion)}</b><span>متوسط الإكمال</span></div>
          <div class="stat"><b>${num(c.price)}</b><span>سعر الكورس ج.م</span></div>
          <div class="stat"><b>${num(4.8)}</b><span>تقييم الطلاب</span></div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button class="btn btn-primary" data-toast="هيتفتح محرر الكورس"><svg class="i"><use href="#i-plus"/></svg>إضافة درس</button>
        <button class="btn" data-toast="هيتفتح إعدادات الكورس"><svg class="i"><use href="#i-sliders"/></svg>إعدادات</button>
      </div>
    </div>
  </section>
  <div class="grid">
    ${card({span:'sp-8', title:'محتوى الكورس', sub:`${num(DATA.chapters.length)} فصول · ${num(totalLessons)} درس`, body:`<div class="rows">${chapters}</div>`})}
    ${card({span:'sp-4', title:'توزيع الطلاب', sub:'حسب الصف', body:`
      ${[['تالتة ثانوي', 268, 65],['تانية ثانوي', 96, 23],['أولى ثانوي', 48, 12]].map(([n, v, p]) => `
        <div style="margin-bottom:10px">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px"><span>${n}</span><b class="num">${num(v)}</b></div>
          <div class="bar"><i style="width:${p}%"></i></div>
        </div>`).join('')}
      <div class="hr"></div>
      <div class="kv"><span>متوسط مدة الدرس</span><b>${num(18)} دقيقة</b></div>
      <div class="kv"><span>نسبة إكمال الاختبارات</span><b>${pct(71)}</b></div>
      <div class="kv"><span>آخر تحديث للمحتوى</span><b>${dt('2026-12-08')}</b></div>
      <div class="note" style="margin-top:12px"><svg class="i"><use href="#i-alert"/></svg>
        <div><b>${num(38)} طالب</b> وقفوا عند الفصل الرابع — ممكن نبعتلهم تذكير.</div>
      </div>`})}
  </div>`;
}

/* ---------------- teaching ---------------- */
function screenTeaching(){
  const hours = [3,4,5,6,7,8,9];
  const hourLabel = h => h < 12 ? `${num(h)} م` : `${num(h-12)} م`;
  let tt = '<div class="timetable">';
  tt += '<div class="tt-head" style="background:var(--surface-2)"></div>';
  DAYS.slice(0, 6).forEach((d, i) => { tt += `<div class="tt-head ${i === 5 ? 'today' : ''}">${d}</div>`; });
  hours.forEach(h => {
    tt += `<div class="tt-hour">${hourLabel(h)}</div>`;
    for (let d = 0; d < 6; d++){
      const b = DATA.timetable.find(x => x.day === d && x.h === h);
      tt += `<div class="tt-cell">${b ? `<div class="tt-block tone-${b.tone} ${b.live ? 'live' : ''}" data-toast="${b.title} — ${b.teacher}">
        <b>${b.title}</b><span>${b.teacher}</span></div>` : ''}</div>`;
    }
  });
  tt += '</div>';

  const teachers = DATA.teachers.map((t, i) => `
    <tr class="click" data-toast="ملف ${t.name}">
      <td><div class="cell-person"><span class="mini-av ${['a1','a2','a3','a4','a1','a2'][i]}">${initials(t.name)}</span>
        <span><span class="t-name">${t.name}</span><span class="t-sub">${t.subject}</span></span></div></td>
      <td class="num">${num(t.courses)}</td>
      <td class="num">${num(t.students)}</td>
      <td class="num">${num(t.rating)} ★</td>
      <td><div class="bar-cell"><div class="bar"><i style="width:${t.load}%"></i></div><span>${pct(t.load)}</span></div></td>
    </tr>`).join('');

  return `
  ${pageHeader({
    title: 'المدرسون والحصص',
    sub: `${num(18)} مدرس · ${num(3)} حصص مباشرة هذا الأسبوع`,
    actions: `<button class="btn btn-ghost" data-toast="هيتم فتح جدول الحصص"><svg class="i"><use href="#i-calendar"/></svg>الأسبوع الجاي</button>
              <button class="btn btn-primary" data-toast="هيتفتح نموذج حصة جديدة"><svg class="i"><use href="#i-plus"/></svg>حصة جديدة</button>`
  })}
  <div class="grid">
    ${card({span:'sp-12', title:'جدول الأسبوع', sub:'اضغط على أي حصة لتفاصيلها', action:`
      <div class="legend"><span><i style="background:var(--accent)"></i>محاضرة</span><span><i style="background:var(--bad)"></i>مباشر</span></div>`, body: tt})}
    ${card({span:'sp-7', title:'المدرسون', sub:'مرتبين حسب عدد الطلاب', body:`
      <div class="tbl-wrap"><table>
        <thead><tr><th>المدرس</th><th>كورسات</th><th>طلاب</th><th>تقييم</th><th style="width:150px">التحميل</th></tr></thead>
        <tbody>${teachers}</tbody>
      </table></div>`})}
    ${card({span:'sp-5', title:'حصص مباشرة قادمة', body:`<div class="rows">
      ${[['فيزياء · تالتة ثانوي','م. محمد عبد الغني','٤:٠٠ م','live'],
         ['كيمياء · عضوية','د. منى السيد','٦:٣٠ م',''],
         ['أحياء · الوراثة','د. هالة رشدي','٧:٠٠ م','']].map(([t,te,time,live]) => `
        <div class="row">
          <div class="sev ${live ? 'bad' : 'info'}"><svg class="i"><use href="#i-${live ? 'live' : 'clock'}"/></svg></div>
          <div class="row-main"><div class="row-t">${t}</div><div class="row-s">${te}</div></div>
          <div class="row-end">${live ? '<span class="pill live"><i class="dot"></i>مباشر</span>' : `<span class="tiny muted">${time}</span>`}</div>
        </div>`).join('')}
      <div class="hr"></div>
      <div class="kv"><span>متوسط حضور الحصص</span><b>${pct(87)}</b></div>
      <div class="kv"><span>أعلى حضور</span><b>فيزياء تالتة · ${pct(94)}</b></div>
    </div>`})}
  </div>`;
}

/* ---------------- sales ---------------- */
function screenSales(){
  const kpi = (label, value, sub, delta, dir) => `
    <div class="card sp-3">
      <div class="card-s">${label}</div>
      <div class="big-num" style="font-size:24px;margin:6px 0 4px">${value}</div>
      <div style="display:flex;align-items:center;gap:6px">
        ${delta ? `<span class="delta ${dir}"><svg class="i"><use href="#i-${dir === 'up' ? 'up' : 'down'}"/></svg>${delta}</span>` : ''}
        <span class="tiny muted">${sub}</span>
      </div>
    </div>`;

  const methods = DATA.methods.map(m => `
    <div style="margin-bottom:11px">
      <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:4px">
        <span><i style="display:inline-block;width:7px;height:7px;border-radius:2px;background:${m.tone};margin-inline-end:6px"></i>${m.name}</span>
        <b class="num">${num(m.amount)}</b>
      </div>
      <div class="bar"><i style="width:${m.share * 2.6}%;background:${m.tone}"></i></div>
    </div>`).join('');

  const invoices = DATA.invoices.map(v => `
    <tr class="click" data-toast="فاتورة ${v.id}">
      <td class="num" style="font-weight:600">${v.id}</td>
      <td><span class="t-name">${v.student}</span><span class="t-sub">${v.pkg}</span></td>
      <td class="num">${egp(v.amount)}</td>
      <td class="muted">${v.method}</td>
      <td class="num muted">${dt(v.date)}</td>
      <td>${pillFor(v.status)}</td>
    </tr>`).join('');

  const pkgs = [
    ['باقة الترم الثاني','كل المواد · حصص مباشرة · بنك أسئلة',1500,'الأكثر مبيعًا'],
    ['باقة مادة واحدة','كورس كامل + اختبارات + مذكرات',750,''],
    ['باقة المراجعة النهائية','٦ مراجعات + امتحانات محاكية',400,''],
  ].map(([t, s, p, tag]) => `
    <div class="card sp-4">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
        <div><div class="card-t">${t}</div><div class="card-s" style="margin-top:3px">${s}</div></div>
        ${tag ? `<span class="pill info">${tag}</span>` : ''}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px">
        <span class="price" style="font-size:18px">${num(p)}<small>ج.م</small></span>
        <button class="btn btn-sm" data-toast="هيتفتح تعديل الباقة">تعديل</button>
      </div>
    </div>`).join('');

  return `
  ${pageHeader({
    title: 'المبيعات',
    sub: `${egp(84320)} محصّل هذا الشهر · ${num(6)} مدفوعات بانتظار المراجعة`,
    actions: `<button class="btn btn-ghost" data-toast="هيتم تصدير كشف الحساب"><svg class="i"><use href="#i-doc"/></svg>كشف حساب</button>
              <button class="btn btn-primary" data-toast="هيتفتح تسجيل دفعة"><svg class="i"><use href="#i-plus"/></svg>تسجيل دفعة</button>`
  })}
  <div class="grid" style="margin-bottom:14px">
    ${kpi('إجمالي التحصيل', num(84320) + ' <small>ج.م</small>', 'هذا الشهر', pct(12.4), 'up')}
    ${kpi('مستحق غير محصّل', num(11550) + ' <small>ج.م</small>', '٦ فواتير', pct(3.1), 'down')}
    ${kpi('متوسط الفاتورة', num(890) + ' <small>ج.م</small>', 'آخر ٣٠ يوم', pct(4.8), 'up')}
    ${kpi('مرتجعات', num(1500) + ' <small>ج.م</small>', 'فاتورة واحدة', '', '')}
  </div>
  <div class="grid">
    ${card({span:'sp-8', title:'آخر الفواتير', sub:'اضغط على الفاتورة للتفاصيل',
      action:`<a class="link" href="#" data-toast="كل الفواتير">الكل<svg class="i"><use href="#i-back"/></svg></a>`,
      body:`<div class="tbl-wrap"><table>
        <thead><tr><th>رقم الفاتورة</th><th>الطالب</th><th>المبلغ</th><th>الطريقة</th><th>التاريخ</th><th>الحالة</th></tr></thead>
        <tbody>${invoices}</tbody></table></div>`})}
    ${card({span:'sp-4', title:'طرق الدفع', sub:'توزيع تحصيل الشهر', body:`
      ${methods}
      <div class="hr"></div>
      <div class="note"><svg class="i"><use href="#i-alert"/></svg>
        <div><b>${num(6)} مدفوعات</b> محتاجة تأكيد يدوي — أقدمها من ${num(3)} أيام.</div>
      </div>
      <button class="btn btn-sm" style="width:100%;margin-top:10px" data-toast="هيتفتح مراجعة المدفوعات">مراجعة المدفوعات</button>`})}
    ${pkgs}
  </div>`;
}

/* ---------------- comms ---------------- */
function screenComms(){
  const threads = DATA.threads.map(t => `
    <div class="row" style="padding:11px 6px;cursor:pointer" data-toast="فتح محادثة ${t.name}">
      <span class="mini-av ${t.tone}">${initials(t.name)}</span>
      <div class="row-main"><div class="row-t">${t.name}</div><div class="row-s">${t.t}</div></div>
      <div class="row-end">
        <span class="tiny muted">${t.s}</span>
        ${t.unread ? `<span class="pill bad">${num(t.unread)}</span>` : ''}
      </div>
    </div>`).join('');

  const channels = [
    ['واتساب','متصل · رقم الأكاديمية', 'ok', 'آخر إرسال اليوم ٢:٤٠ م'],
    ['إشعارات التطبيق','١,١٠٢ جهاز مفعّل', 'ok', 'معدل الفتح ٦٤٪'],
    ['رسائل SMS','غير مفعّل', 'warn', 'يحتاج رصيد عند المزوّد'],
    ['البريد الإلكتروني','متصل · info@alkhatwa', 'ok', ''],
  ].map(([n, s, st, note]) => `
    <div class="row">
      <div class="sev ${st === 'ok' ? 'ok' : 'warn'}"><svg class="i"><use href="#i-${st === 'ok' ? 'check' : 'alert'}"/></svg></div>
      <div class="row-main"><div class="row-t">${n}</div><div class="row-s">${s}</div></div>
      <div class="row-end">${note ? `<span class="tiny muted">${note}</span>` : ''}</div>
    </div>`).join('');

  return `
  ${pageHeader({
    title: 'التواصل',
    sub: `${num(12)} محادثة مفتوحة · ${num(3)} رسائل جماعية مجدولة`,
    actions: `<button class="btn btn-ghost" data-toast="هيتفتح قوالب الرسائل"><svg class="i"><use href="#i-doc"/></svg>القوالب</button>
              <button class="btn btn-primary" data-toast="هيتفتح إنشاء حملة"><svg class="i"><use href="#i-plus"/></svg>حملة جديدة</button>`
  })}
  <div class="grid">
    ${card({span:'sp-7', title:'رسالة جماعية', sub:'بتوصل في نفس اللحظة للتطبيق وواتساب', body:`
      <div class="toolbar" style="margin-bottom:10px">
        <div class="chips">
          <button class="chip on">كل الطلاب <b>${num(1284)}</b></button>
          <button class="chip">تالتة ثانوي <b>${num(468)}</b></button>
          <button class="chip">مشتركين كورس <b>${num(94)}</b></button>
        </div>
      </div>
      <input class="input" style="width:100%;margin-bottom:8px" placeholder="عنوان الرسالة — مثال: مراجعة الفيزياء النهاردة ٤ العصر">
      <textarea class="input" style="width:100%;height:96px;padding:10px;resize:vertical" placeholder="اكتب الرسالة… خليها قصيرة وواضحة، الطالب بيقرأ أول سطرين بس."></textarea>
      <div style="display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="btn btn-sm"><svg class="i"><use href="#i-clock"/></svg>جدولة</button>
        <button class="btn btn-sm"><svg class="i"><use href="#i-doc"/></svg>قالب</button>
        <span class="tiny muted" style="margin-inline-start:auto">هتتبعت لـ ${num(1284)} طالب</span>
        <button class="btn btn-primary btn-sm" data-toast="تم جدولة الرسالة"><svg class="i"><use href="#i-chat"/></svg>إرسال</button>
      </div>`})}
    ${card({span:'sp-5', title:'القنوات', sub:'حالة التوصيل', body:`<div class="rows">${channels}</div>`})}
    ${card({span:'sp-8', title:'صندوق الدعم', sub:`${num(12)} محادثة مفتوحة`, action:`<span class="pill warn"><i class="dot"></i>متوسط الرد ${num(4)} ساعات</span>`, body:`<div class="rows">${threads}</div>`})}
    ${card({span:'sp-4', title:'حملات مجدولة', body:`<div class="rows">
      ${[['تذكير مراجعة الفيزياء','النهاردة ٣:٣٠ م','تالتة ثانوي'],
         ['خصم آخر ٣ أيام على باقة الترم','السبت ١٠ ص','كل الطلاب'],
         ['رسالة ترحيب للطلاب الجدد','تلقائي','عند التسجيل']].map(([t, s, a]) => `
        <div class="row"><div class="sev info"><svg class="i"><use href="#i-clock"/></svg></div>
        <div class="row-main"><div class="row-t">${t}</div><div class="row-s">${a}</div></div>
        <div class="row-end"><span class="tiny muted">${s}</span></div></div>`).join('')}
    </div>`})}
  </div>`;
}

/* ---------------- settings ---------------- */
const ACCENTS = {
  cobalt:  { name:'كوبالت', hex:'#0F4C97' },
  navy:    { name:'كحلي',   hex:'#1B3358' },
  teal:    { name:'أزرق مخضر', hex:'#0E5F63' },
  green:   { name:'أخضر',   hex:'#17663F' },
  plum:    { name:'عنابي',  hex:'#6E2A3C' },
  slate:   { name:'رمادي',  hex:'#2C3A46' },
};

function screenSettings(){
  const secs = [['look','المظهر'],['identity','الهوية'],['notify','الإشعارات'],['roles','الصلاحيات'],['integrations','التكاملات']];
  const nav = secs.map(([k, l]) => `<a href="#/settings" data-sset="${k}" class="${state.settingsSection === k ? 'on' : ''}">${l}</a>`).join('');

  const row = (title, sub, control) => `
    <div class="set-row"><div class="set-txt"><b>${title}</b><span>${sub}</span></div>${control}</div>`;

  const swatches = Object.entries(ACCENTS).map(([k, a]) =>
    `<button class="sw ${state.accent === k ? 'on' : ''}" data-accent="${k}" style="background:${a.hex};color:${a.hex}" title="${a.name}"></button>`).join('');

  const look = card({span:'sp-12', title:'المظهر', sub:'بيتطبق على كل شاشات اللوحة', body:`
    ${row('وضع الواجهة','فاتح، داكن، أو حسب إعداد الموبايل', `
      <div class="seg" data-seg="theme">
        <button class="${state.theme === 'light' ? 'on' : ''}" data-theme-set="light">فاتح</button>
        <button class="${state.theme === 'dark' ? 'on' : ''}" data-theme-set="dark">داكن</button>
      </div>`)}
    ${row('لون الأكاديمية','نفس لون الطاء في اللوجو — بيتغير في كل حتة', `<div class="swatches">${swatches}</div>`)}
    ${row('استدارة الحواف','أقل استدارة = شكل أكثر حدة', `
      <input class="range" type="range" min="0.5" max="1.4" step="0.1" value="${window.__radScale || 1}" id="radRange">
      <span class="tiny muted" style="min-width:36px" id="radVal">${num(Math.round((window.__radScale || 1) * 100))}٪</span>`)}
    ${row('الأرقام','عربي (١٢٣) أو إنجليزي (123)', `
      <div class="seg" data-seg="digits">
        <button class="${state.digits === 'ar' ? 'on' : ''}" data-digits-set="ar">١٢٣</button>
        <button class="${state.digits === 'en' ? 'on' : ''}" data-digits-set="en">123</button>
      </div>`)}
    ${row('شريط التنقل','مصغّر دايمًا بيسيب مساحة أكبر للمحتوى', `
      <button class="switch ${state.rail ? 'on' : ''}" data-rail-toggle aria-label="تصغير القائمة"></button>`)}`});

  const identity = card({span:'sp-12', title:'هوية الأكاديمية', sub:'الاسم والشعار اللي بيظهروا في التطبيق واللوحة', body:`
    <div style="display:flex;gap:14px;align-items:center;margin:4px 0 14px">
      <span class="brand-mark" style="width:52px;height:52px;font-size:26px;border-radius:14px">ط</span>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:600">الخطوة أكاديمي</div>
        <div class="tiny muted">الشعار بيلوّن نفسه بلون الأكاديمية المختار</div>
      </div>
      <button class="btn btn-sm" data-toast="هيتم رفع شعار جديد">تغيير الشعار</button>
    </div>
    ${row('اسم الأكاديمية','بيظهر في التطبيق، الفواتير، والرسائل', `<input class="input" value="الخطوة أكاديمي" style="width:220px">`)}
    ${row('الشعار النصي','السطر اللي تحت الاسم', `<input class="input" value="كل خطوة بتبني مستقبلك" style="width:220px">`)}
    ${row('الفرع','بيتحدد في الفواتير والتقارير', `<select class="select"><option>الجيزة — الفرع الرئيسي</option><option>الدقي</option></select>`)}`});

  const notify = card({span:'sp-12', title:'الإشعارات', sub:'اختار اللي يوصلك على الموبايل', body:
    [['دفعة جديدة','لما طالب يدفع أو يبعت إيصال',true],
     ['طالب جديد سجّل','إشعار فوري عند التسجيل',true],
     ['سؤال دعم جديد','رسالة من صندوق الدعم',true],
     ['اشتراك قرب يخلص','قبل الانتهاء بـ ٥ أيام',true],
     ['تقرير أسبوعي','كل يوم جمعة ٩ الصبح',false],
     ['تنبيه غياب مدرس','لو مدرس ما فتحش الحصة',true]].map(([t, s, on]) =>
      row(t, s, `<button class="switch ${on ? 'on' : ''}" data-toggle aria-label="${t}"></button>`)).join('')});

  const roles = card({span:'sp-12', title:'الصلاحيات', sub:'مين يقدر يعمل إيه', body:`
    <div class="tbl-wrap"><table>
      <thead><tr><th>الدور</th><th>الطلاب</th><th>المحتوى</th><th>المبيعات</th><th>الإعدادات</th></tr></thead>
      <tbody>
        ${[['مدير',1,1,1,1],['مشرف تعليمي',1,1,0,0],['محاسب',0,0,1,0],['مدرس',0,1,0,0]].map(([r,a,b,c,d]) => `
          <tr><td style="font-weight:600">${r}</td>
          ${[a,b,c,d].map(v => `<td>${v ? '<span class="pill ok"><i class="dot"></i>مسموح</span>' : '<span class="pill neutral">ممنوع</span>'}</td>`).join('')}
          </tr>`).join('')}
      </tbody></table></div>`});

  const integrations = card({span:'sp-12', title:'التكاملات', sub:'الخدمات المتصلة بالمنصة', body:
    [['واتساب الأعمال','رقم الأكاديمية متصل','ok'],
     ['بوابة الدفع','فوري · إنستاباي · فيزا','ok'],
     ['يوتيوب','قناة الأكاديمية — الدروس المقفولة','ok'],
     ['جوجل أناليتكس','مش متصل','warn']].map(([n, s, st]) =>
      `<div class="set-row">
        <div class="sev ${st === 'ok' ? 'ok' : 'warn'}"><svg class="i"><use href="#i-${st === 'ok' ? 'check' : 'alert'}"/></svg></div>
        <div class="set-txt"><b>${n}</b><span>${s}</span></div>
        <button class="btn btn-sm ${st === 'ok' ? '' : 'btn-primary'}" data-toast="${st === 'ok' ? 'هيتفتح إعدادات ' + n : 'هيبدأ الربط'}">${st === 'ok' ? 'إدارة' : 'ربط'}</button>
      </div>`).join('')});

  const map = { look, identity, notify, roles, integrations };
  const body = state.settingsSection === 'all'
    ? look + identity + notify + roles + integrations
    : map[state.settingsSection];

  return `
  ${pageHeader({title:'الإعدادات', sub:'شكل اللوحة، الهوية، والصلاحيات', actions:`<button class="btn btn-primary" data-toast="تم حفظ الإعدادات"><svg class="i"><use href="#i-check"/></svg>حفظ</button>`})}
  <div class="set-grid">
    <nav class="set-nav">${nav}</nav>
    <div>${body}</div>
  </div>`;
}

/* ============================================================
   router + interactions
   ============================================================ */
const SCREENS = {
  home: {title:'الرئيسية', render: screenHome},
  students: {title:'الطلاب', render: screenStudents},
  student: {title:'ملف الطالب', render: screenStudent},
  content: {title:'الكورسات', render: screenContent},
  course: {title:'الكورس', render: screenCourse},
  teaching: {title:'المدرسون والحصص', render: screenTeaching},
  sales: {title:'المبيعات', render: screenSales},
  comms: {title:'التواصل', render: screenComms},
  settings: {title:'الإعدادات', render: screenSettings},
};

function parseHash(){
  const raw = (location.hash || '#/home').replace(/^#\/?/, '');
  const [name, ...rest] = raw.split('/');
  return {name: SCREENS[name] ? name : 'home', param: rest.join('/')};
}

function render(){
  const {name, param} = parseHash();
  state.route = name;
  const view = document.getElementById('view');
  view.innerHTML = SCREENS[name].render(param);
  document.querySelectorAll('.nav-item').forEach(a => { const sp = a.querySelector('span'); if (sp) a.title = sp.textContent; });
  document.querySelectorAll('.nav-item').forEach(a =>
    a.classList.toggle('active', a.dataset.route === name ||
      (name === 'student' && a.dataset.route === 'students') ||
      (name === 'course' && a.dataset.route === 'content')));
  document.title = SCREENS[name].title + ' — الخطوة أكاديمي';
  bindCharts(view);
  bindViewControls(view);
  view.scrollTop = 0;
  window.scrollTo({top: 0, behavior: 'instant'});
  closeSide();
}

/* ---------------- theming ---------------- */
function hexToRgb(h){
  const n = parseInt(h.replace('#', ''), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function lighten(hex, amt){
  const [r, g, b] = hexToRgb(hex);
  const f = v => Math.min(255, Math.round(v + (255 - v) * amt));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
function applyAccent(key){
  const a = ACCENTS[key] || ACCENTS.cobalt;
  const root = document.documentElement;
  root.style.setProperty('--accent', a.hex);
  root.style.setProperty('--accent-2', lighten(a.hex, .12));
  const [r, g, b] = hexToRgb(a.hex);
  const dark = state.theme === 'dark';
  root.style.setProperty('--accent-soft', `rgba(${r},${g},${b},${dark ? .16 : .09})`);
  root.style.setProperty('--accent-line', `rgba(${r},${g},${b},${dark ? .32 : .22})`);
}
function applyTheme(){
  document.documentElement.dataset.theme = state.theme;
  applyAccent(state.accent);
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#070C12' : '#0F4C97');
}
function applyDigits(){
  document.documentElement.dataset.digits = state.digits;
}
function applyRadius(v){
  const root = document.documentElement;
  root.style.setProperty('--r-xs', (8 * v).toFixed(1) + 'px');
  root.style.setProperty('--r-sm', (10 * v).toFixed(1) + 'px');
  root.style.setProperty('--r', (14 * v).toFixed(1) + 'px');
  root.style.setProperty('--r-lg', (18 * v).toFixed(1) + 'px');
  root.style.setProperty('--r-xl', (24 * v).toFixed(1) + 'px');
  window.__radScale = v;
}
function save(){
  try{
    localStorage.setItem('khatwa-admin', JSON.stringify({
      theme: state.theme, digits: state.digits, accent: state.accent, rail: state.rail, radius: window.__radScale || 1,
    }));
  }catch(e){}
}
function load(){
  try{
    const raw = localStorage.getItem('khatwa-admin');
    if (!raw) return;
    const s = JSON.parse(raw);
    Object.assign(state, {theme: s.theme || 'light', digits: s.digits || 'ar', accent: s.accent || 'cobalt', rail: !!s.rail});
    if (s.radius) applyRadius(s.radius);
  }catch(e){}
}

/* ---------------- sidebar / mobile ---------------- */
function openSide(){
  document.getElementById('side').classList.add('open');
  document.getElementById('scrim').hidden = false;
}
function closeSide(){
  document.getElementById('side').classList.remove('open');
  document.getElementById('scrim').hidden = true;
}

/* ---------------- view controls ---------------- */
function bindViewControls(view){
  view.querySelectorAll('[data-range]').forEach(b => b.addEventListener('click', () => {
    state.range = +b.dataset.range; render();
  }));
  view.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => {
    state.studentsFilter = b.dataset.filter; render();
  }));
  view.querySelectorAll('[data-cfilter]').forEach(b => b.addEventListener('click', () => {
    state.contentFilter = b.dataset.cfilter; render();
  }));
  view.querySelectorAll('[data-stab]').forEach(b => b.addEventListener('click', () => {
    state.studentTab = b.dataset.stab; render();
  }));
  view.querySelectorAll('[data-sset]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); state.settingsSection = b.dataset.sset; render();
  }));
  view.querySelectorAll('[data-accent]').forEach(b => b.addEventListener('click', () => {
    state.accent = b.dataset.accent; applyAccent(state.accent); save(); render();
  }));
  view.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => {
    state.theme = b.dataset.themeSet; applyTheme(); save(); render();
  }));
  view.querySelectorAll('[data-digits-set]').forEach(b => b.addEventListener('click', () => {
    state.digits = b.dataset.digitsSet; applyDigits(); save(); render();
  }));
  view.querySelectorAll('[data-toggle]').forEach(b => b.addEventListener('click', () => {
    b.classList.toggle('on'); save();
  }));
  view.querySelectorAll('[data-rail-toggle]').forEach(b => b.addEventListener('click', () => {
    state.rail = !state.rail; document.body.classList.toggle('rail', state.rail);
    b.classList.toggle('on', state.rail); save();
  }));
  const rad = view.querySelector('#radRange');
  if (rad){
    rad.addEventListener('input', () => {
      applyRadius(+rad.value);
      const v = view.querySelector('#radVal');
      if (v) v.textContent = num(Math.round(rad.value * 100)) + '٪';
      save();
    });
  }
  const stSearch = view.querySelector('#stSearch');
  if (stSearch){
    let t;
    stSearch.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.studentsQuery = stSearch.value;
        render();
        const again = document.getElementById('stSearch');
        if (again){ again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      }, 220);
    });
  }
  const stStage = view.querySelector('#stStage');
  if (stStage) stStage.addEventListener('change', () => { state.studentsStage = stStage.value; render(); });
  const stSort = view.querySelector('#stSort');
  if (stSort) stSort.addEventListener('change', () => { state.studentsSort = stSort.value; render(); });
}

/* ---------------- quick palette ---------------- */
const INDEX = () => {
  const items = [];
  DATA.students.forEach(s => items.push({t: s.name, s: s.stage + ' · ' + s.phone, href: '#/student/' + s.id, icon: 'users'}));
  DATA.courses.forEach(c => items.push({t: c.title, s: c.teacher + ' · ' + num(c.students) + ' طالب', href: '#/course/' + c.id, icon: 'book'}));
  DATA.invoices.forEach(v => items.push({t: v.id, s: v.student + ' · ' + egp(v.amount), href: '#/sales', icon: 'wallet'}));
  [['الرئيسية','#/home','home'],['الطلاب','#/students','users'],['الكورسات','#/content','book'],
   ['المدرسون والحصص','#/teaching','cap'],['المبيعات','#/sales','wallet'],['التواصل','#/comms','chat'],
   ['الإعدادات','#/settings','sliders']].forEach(([t, href, icon]) => items.push({t, s: 'انتقل للشاشة', href, icon}));
  return items;
};

function renderPalette(q=''){
  const body = document.getElementById('paletteBody');
  const all = INDEX();
  const res = (q ? all.filter(i => i.t.includes(q) || i.s.includes(q)) : all).slice(0, 8);
  body.innerHTML = res.length ? res.map((i, idx) => `
    <div class="p-item ${idx === 0 ? 'on' : ''}" data-href="${i.href}">
      <svg class="i"><use href="#i-${i.icon}"/></svg>
      <div><b>${esc(i.t)}</b><span>${esc(i.s)}</span></div>
    </div>`).join('') : `<div class="p-empty">مفيش نتائج — جرّب اسم تاني</div>`;
  body.querySelectorAll('.p-item').forEach(el => el.addEventListener('click', () => {
    location.hash = el.dataset.href; closePalette();
  }));
}
function openPalette(){
  const p = document.getElementById('palette');
  p.hidden = false;
  const input = document.getElementById('paletteInput');
  input.value = ''; renderPalette();
  setTimeout(() => input.focus(), 30);
}
function closePalette(){
  document.getElementById('palette').hidden = true;
}

/* ---------------- boot ---------------- */
function boot(){
  load();
  const q = new URLSearchParams(location.search);
  if (q.get('theme')) state.theme = q.get('theme');
  if (q.get('digits')) state.digits = q.get('digits');
  if (q.get('accent') && ACCENTS[q.get('accent')]) state.accent = q.get('accent');
  if (q.get('rail') === '1') state.rail = true;
  applyTheme(); applyDigits();
  document.body.classList.toggle('rail', state.rail);

  document.getElementById('themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(); save();
    if (state.route === 'settings') render();
  });
  document.getElementById('railBtn').addEventListener('click', () => {
    state.rail = !state.rail;
    document.body.classList.toggle('rail', state.rail);
    save();
  });
  document.getElementById('menuBtn').addEventListener('click', openSide);
  document.getElementById('scrim').addEventListener('click', closeSide);
  document.getElementById('searchBtn').addEventListener('click', openPalette);
  document.getElementById('paletteInput').addEventListener('input', e => renderPalette(e.target.value));
  document.querySelector('[data-close-palette]').addEventListener('click', closePalette);

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); openPalette(); }
    if (e.key === 'Escape') closePalette();
  });

  document.addEventListener('click', e => {
    const go = e.target.closest('[data-go]');
    if (go && !e.target.closest('[data-toast]')){ location.hash = go.dataset.go; return; }
    const t = e.target.closest('[data-toast]');
    if (t){ toast(t.dataset.toast); }
  });

  window.addEventListener('hashchange', render);
  render();
}

document.addEventListener('DOMContentLoaded', boot);
