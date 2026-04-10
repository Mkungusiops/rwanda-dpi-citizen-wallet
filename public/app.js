// ── DATA ─────────────────────────────────────────
const PERSONAS={
  amelia:{n:'Uwimana Amelia',fn:'Amelia',role:'Civil Servant',prov:'Kigali City',av:'UA',col:'#2563EB',lvl:'Gold Citizen',grade:'B+',rank:'Top 23% Kigali',
    sc:{credit:742,bdi:821,cfi:788,rms:705,fbti:863,ccs:784},trend:19,yr:106,
    bal:847500,sav:250000,inv:125000,usd:127.5,
    tip:'Pay BK Visa before Dec 31 → <strong>+8 BISE pts</strong>',
    nid:'RW-1991-047821-G',dob:'14 Aug 1991'},
  jean:{n:'Habimana Jean',fn:'Jean',role:'Farmer',prov:'Eastern Province',av:'HJ',col:'#059669',lvl:'Silver Citizen',grade:'B-',rank:'Top 41% Eastern',
    sc:{credit:580,bdi:671,cfi:648,rms:523,fbti:690,ccs:623},trend:12,yr:67,
    bal:124000,sav:45000,inv:0,usd:0,
    tip:'Harvest ends Dec — apply <strong>input loan</strong> before price rise',
    nid:'RW-1987-031245-M',dob:'22 Mar 1987'},
  marie:{n:'Mukamana Marie',fn:'Marie',role:'SME Owner',prov:'Northern Province',av:'MM',col:'#D97706',lvl:'Silver+ Citizen',grade:'B',rank:'Top 32% Northern',
    sc:{credit:662,bdi:714,cfi:698,rms:631,fbti:742,ccs:695},trend:15,yr:84,
    bal:389000,sav:120000,inv:45000,usd:50,
    tip:'Your SME score qualifies for <strong>BDF Working Capital</strong> at 11.5%',
    nid:'RW-1985-028441-F',dob:'08 Jun 1985'},
  patrick:{n:'Nzeyimana Patrick',fn:'Patrick',role:'Student',prov:'Southern Province',av:'NP',col:'#7C3AED',lvl:'Bronze Citizen',grade:'C+',rank:'Top 58% Southern',
    sc:{credit:421,bdi:534,cfi:498,rms:412,fbti:621,ccs:541},trend:24,yr:89,
    bal:24500,sav:8000,inv:0,usd:0,
    tip:'Complete Digital Commerce → unlock <strong>+15 BISE pts</strong>',
    nid:'RW-2001-047991-M',dob:'12 Jan 2001'}
};
const BISE6=[
  {id:'credit',l:'Progressive Credit',s:'PCS',c:'#2563EB'},
  {id:'bdi',l:'Behavioral Index',s:'BDI',c:'#00C896'},
  {id:'cfi',l:'Commitment Fidelity',s:'CFI',c:'#059669'},
  {id:'rms',l:'Risk Management',s:'RMS',c:'#F59E0B'},
  {id:'fbti',l:'Future Trajectory',s:'FBTI',c:'#8B5CF6'},
  {id:'ccs',l:'Composite BISE',s:'CCS',c:'#EF4444'},
];
const TXNS=[
  {ic:'💼',l:'Salary — RRA',a:320000,d:'Dec 28',c:'Income'},
  {ic:'🏠',l:'Rent — Gasabo',a:-80000,d:'Dec 27',c:'Housing'},
  {ic:'💳',l:'BK Visa',a:-45000,d:'Dec 25',c:'Bills'},
  {ic:'🤝',l:'Umwalimu Dividend',a:18500,d:'Dec 22',c:'Savings'},
  {ic:'❤️',l:'RSSB Health',a:-12500,d:'Dec 20',c:'Health'},
  {ic:'📡',l:'MTN Data',a:-5000,d:'Dec 19',c:'Telecoms'},
];
const HIST=[{m:'Jul',b:752,c:680},{m:'Aug',b:769,c:695},{m:'Sep',b:782,c:708},{m:'Oct',b:798,c:718},{m:'Nov',b:811,c:724},{m:'Dec',b:821,c:742}];
const DIST=[{r:'300',p:3,c:'#94A3B8'},{r:'400',p:7,c:'#64748B'},{r:'500',p:15,c:'#2563EB'},{r:'600',p:28,c:'#00C896'},{r:'700',p:30,c:'#059669'},{r:'800',p:17,c:'#F59E0B'}];
const LAYERS=[
  {l:'L1',n:'Progressive Identity Core',c:'#0891B2',s:'Online'},
  {l:'L2',n:'Integration Fabric',c:'#1565D8',s:'Online'},
  {l:'L3',n:'API & Interoperability',c:'#059669',s:'Online'},
  {l:'L4',n:'BISE Score Engine',c:'#F59E0B',s:'Online'},
  {l:'L5',n:'Citizen Wallet UI',c:'#8B5CF6',s:'Online'},
  {l:'L6',n:'Unified Data Hub',c:'#0891B2',s:'Online'},
  {l:'L7',n:'AI Personalization',c:'#1565D8',s:'Online'},
  {l:'L8',n:'Blockchain Trust Layer',c:'#059669',s:'Online'},
  {l:'L9',n:'AI Safety & Ethics',c:'#059669',s:'Online'},
  {l:'L10',n:'Stablecoin (RWUSD)',c:'#F59E0B',s:'Beta'},
];
const REGIONS=[
  {n:'Kigali City',avg:741,pop:'1.7M',c:'#00C896'},
  {n:'Eastern Province',avg:651,pop:'2.8M',c:'#2563EB'},
  {n:'Northern Province',avg:638,pop:'2.1M',c:'#059669'},
  {n:'Southern Province',avg:645,pop:'2.6M',c:'#F59E0B'},
  {n:'Western Province',avg:629,pop:'3.0M',c:'#8B5CF6'},
];
const GOV_SVCS=[
  {ic:'🪪',n:'National ID',s:'Renew/Update',t:'tg'},
  {ic:'🧾',n:'Tax Returns',s:'RRA e-Tax',t:'tgold'},
  {ic:'✈️',n:'Passport',s:'Apply/Renew',t:'tb'},
  {ic:'🏞️',n:'Land Title',s:'RLMUA',t:'tg'},
  {ic:'🏢',n:'Business Reg',s:'RDB Portal',t:'tg'},
  {ic:'🏥',n:'RSSB Health',s:'Medical Cover',t:'tg'},
  {ic:'👴',n:'RSSB Pension',s:'Contributions',t:'tb'},
  {ic:'🚗',n:'Vehicle Reg',s:'RURA',t:'tg'},
  {ic:'💧',n:'WASAC Water',s:'Utility Bills',t:'tg'},
  {ic:'🎓',n:'NESA Records',s:'Education',t:'tpur'},
  {ic:'👶',n:'Birth Certificate',s:'CRVS',t:'tg'},
  {ic:'🛡️',n:'Social Support',s:'VUP Programme',t:'tb'},
];
const NOTIFS=[
  {ic:'📈',t:'Score Update',m:'BISE +19 pts → now 784/900',tm:'2h ago',c:'#00C896'},
  {ic:'💰',t:'Pre-Approved',m:'BK: 5M RWF at 12.5%',tm:'4h ago',c:'#F59E0B'},
  {ic:'🏛️',t:'Service Ready',m:'Tax Return window open — RRA',tm:'1d ago',c:'#2563EB'},
];
const CREDS=[
  {ic:'🎓',t:'Bachelor of Finance',p:'University of Rwanda · 2014',c:'#1565D8',h:'0x7a3b...f92c'},
  {ic:'📜',t:'Financial Literacy',p:'RDB Academy · 2024',c:'#00C896',h:'0x1e4d...a31f'},
  {ic:'🏆',t:'Digital Commerce',p:'RwandaICT · 2024',c:'#8B5CF6',h:'0x9f2a...c84e'},
  {ic:'🌱',t:'Green Finance Cert',p:'FONERWA · 2023',c:'#059669',h:'0x3d7c...e19a'},
];
const LIVE_F=[
  {t:'BISE score computed',d:'Jean Habimana · Eastern · +8 pts',c:'#00C896'},
  {t:'Loan approved',d:'Equity Bank · RWF 3M · Agri-Credit',c:'#F59E0B'},
  {t:'Service submitted',d:'NID renewal · Kigali · 2 min',c:'#2563EB'},
  {t:'rSWITCH settled',d:'BNR→BK→MTN · RWF 4.2M · T+0',c:'#8B5CF6'},
  {t:'Credential verified',d:'Patrick Nzeyimana · NESA · L8',c:'#EF4444'},
];
const RSW_TXS=['BK → MTN · RWF 45K · P2P','Equity → Irembo · 12.5K · Passport fee','BISE score · Jean Habimana · +8pts','rSWITCH settle · RWF 2.1M · BNR','NID verified · Kigali · Level 3 Advanced'];
const SW_STEPS=[
  {ic:'📱',t:'Switch Phone Number',d:'Wallet anchored to BISE identity, not SIM. Zero data loss.',btn:'Continue',bc:'btn-g'},
  {ic:'🔢',t:'Enter New Number',d:'Number to link to your wallet.',btn:'Send OTP',bc:'btn-g',inp:true},
  {ic:'🔐',t:'Verify OTP Code',d:'6-digit code sent to new number.',btn:'Verify',bc:'btn-g',otp:true},
  {ic:'👆',t:'Biometric Confirm',d:'Scan to complete identity verification.',btn:'Scan & Confirm',bc:'btn-g',bio:true},
  {ic:'✅',t:'Switch Complete!',d:'Wallet linked to new number. All data preserved.',btn:'Done ✓',bc:'btn-gold',fin:true},
];

// ── STATE ─────────────────────────────────────────
let curP='amelia',navStack=[],curSw=0,chatHist=[],pin='',govSimI=null;

// ── BOOT ──────────────────────────────────────────
// Runs immediately or on DOMContentLoaded — whichever comes first.
// When loaded dynamically by React the DOM is already ready, so we must
// not rely solely on DOMContentLoaded (it will have already fired).
function _boot(){
  renderAll();
  const splf=document.getElementById('splf');
  setTimeout(()=>{splf.style.width='100%'},50);
  setTimeout(()=>showScreen('login'),2500);
  // Parallax
  document.getElementById('s-home').addEventListener('scroll',function(){
    const sy=this.scrollTop;
    document.getElementById('hhb1').style.transform=`translateY(${sy*.4}px)`;
    document.getElementById('hhb2').style.transform=`translateY(${sy*-.25}px)`;
  });
  // Live feed
  let fi=0;
  setInterval(()=>{
    const f=document.getElementById('h-feed');if(!f)return;
    const item=LIVE_F[fi%LIVE_F.length];fi++;
    f.innerHTML=`<div class="feed-row" style="animation:sf .3s ease"><div class="feed-dot" style="background:${item.c}"></div><div><div class="feed-t" style="color:var(--t1)">${item.t}</div><div class="feed-d" style="color:var(--sub)">${item.d}</div></div></div>`+f.innerHTML.slice(0,500);
  },3000);
  // RSW counter
  let rc=47821;
  setInterval(()=>{
    rc+=Math.floor(Math.random()*6+1);
    const el=document.getElementById('rsw-count');if(el)el.textContent=rc.toLocaleString()+' txns';
  },1800);
  renderRswitch();renderGovDash();renderAI();renderNotifs();renderQR();renderReceive();
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',_boot)}else{_boot()}

function renderAll(){
  buildPersonaChips();renderHome();renderScores();renderWallet();renderMarkets();renderIdentity();renderCredentials();
}

// ── NAVIGATION ─────────────────────────────────────
const SCREEN_META={
  home:{t:'Citizen Wallet',dark:true,back:false,tab:'home'},
  login:{t:'',dark:false,back:false,tab:null},
  identity:{t:'Digital Identity',dark:false,back:true,tab:null},
  scores:{t:'BISE Scores',dark:true,back:false,tab:'scores'},
  wallet:{t:'My Wallet',dark:true,back:false,tab:'wallet'},
  marketplace:{t:'Marketplace',dark:true,back:false,tab:'marketplace'},
  credentials:{t:'Learn Credentials',dark:false,back:true,tab:null},
  ai:{t:'AI Advisor',dark:true,back:false,tab:'ai'},
  govdash:{t:'Gov Intelligence',dark:true,back:true,tab:null},
  rswitch:{t:'rSWITCH',dark:true,back:true,tab:null},
};
function showScreen(id){
  document.querySelectorAll('.scr').forEach(s=>s.classList.remove('on'));
  document.getElementById('s-'+id).classList.add('on');
  const isApp=!['splash','login'].includes(id);
  document.getElementById('hdr').classList.toggle('vis',isApp);
  document.getElementById('bnav').classList.toggle('vis',isApp&&!['govdash','rswitch','identity','credentials'].includes(id));
  const m=SCREEN_META[id]||{t:id,dark:false,back:false};
  document.getElementById('htitle').textContent=m.t;
  document.getElementById('sb').className=m.dark?'wh':'dk';
  document.getElementById('hdr').className=`${isApp?'vis':''} ${m.dark?'on-dark':'on-light'}`;
  document.getElementById('hback').className=`hdr-back${m.back?' vis':''}`;
  // Update bottom nav
  document.querySelectorAll('.bt').forEach(b=>b.classList.remove('on'));
  if(m.tab){const el=document.getElementById('bn-'+m.tab);if(el)el.classList.add('on')}
  if(id==='govdash'&&!govSimI)startGovSim();
  if(id!=='govdash'&&govSimI){clearInterval(govSimI);govSimI=null}
}
function nav(id){
  if(id!=='login'&&id!=='splash')navStack.push(id);
  showScreen(id);
}
function goBack(){if(navStack.length>1){navStack.pop();showScreen(navStack[navStack.length-1]||'home')}else showScreen('home')}
function navWithSub(id,sub){nav(id);if(sub){setTimeout(()=>mktTab(sub,null),50)}}

// ── LOGIN ──────────────────────────────────────────
function doBio(){
  const b=document.getElementById('biob'),e=document.getElementById('bioem'),t=document.getElementById('biotxt');
  b.classList.add('scanning');e.textContent='🔄';t.textContent='Scanning...';
  setTimeout(()=>{b.classList.remove('scanning');b.classList.add('done');e.textContent='✅';t.textContent='Verified!';setTimeout(()=>nav('home'),500)},1500);
}
function kp(k){if(pin.length>=6)return;pin+=k;document.getElementById('pd'+(pin.length-1)).classList.add('lit');if(pin.length===6)setTimeout(()=>nav('home'),300)}
function kpdel(){if(!pin.length)return;document.getElementById('pd'+(pin.length-1)).classList.remove('lit');pin=pin.slice(0,-1)}

// ── PERSONA ──────────────────────────────────────────
function buildPersonaChips(){
  document.getElementById('persona-chips').innerHTML=Object.entries(PERSONAS).map(([id,p])=>`
    <div class="pc-chip ${id===curP?'on':''}" onclick="selectP('${id}')">
      <div class="pca" style="background:${p.col}">${p.av}</div>
      <span class="pcn">${p.fn}</span>
    </div>`).join('');
}
function selectP(id){
  curP=id;
  document.querySelectorAll('.pc-chip').forEach((c,i)=>c.classList.toggle('on',Object.keys(PERSONAS)[i]===id));
  renderHome();renderScores();renderWallet();renderMarkets();updateNID();
}

// ── GAUGE HELPER ──────────────────────────────────────
function gauge(svgId,v,mx,W,H){
  const svg=document.getElementById(svgId);if(!svg)return;
  const cx=W/2,cy=H*.82,r=Math.min(W,H)*.52,sw=10;
  const circ=2*Math.PI*r,arc=.75*circ,fill=(v/mx)*arc;
  svg.innerHTML=`<defs><linearGradient id="gg${svgId}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#00C896"/><stop offset="100%" stop-color="#2563EB"/></linearGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(0,0,0,.07)" stroke-width="${sw}" stroke-dasharray="${arc} ${circ}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#gg${svgId})" stroke-width="${sw}" stroke-dasharray="${fill} ${circ}" stroke-linecap="round" transform="rotate(135 ${cx} ${cy})"/>`;
}
function ring(v,mx,sz,sw,col){
  const r=(sz-sw)/2,c=2*Math.PI*r,f=(v/mx)*c,cx=sz/2,cy=sz/2;
  return `<svg width="${sz}" height="${sz}" style="transform:rotate(-90deg)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E2E8F2" stroke-width="${sw}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-dasharray="${f} ${c}" stroke-linecap="round"/></svg>`;
}

// ── HOME ──────────────────────────────────────────
function renderHome(){
  const p=PERSONAS[curP];
  gauge('hgauge',p.sc.ccs,900,110,88);
  document.getElementById('hg-num').textContent=p.sc.ccs;
  document.getElementById('hh-greet').textContent=`Muraho, ${p.fn} 👋`;
  document.getElementById('hh-sub').textContent=p.lvl+' · '+p.prov;
  document.getElementById('hh-av').textContent=p.av;document.getElementById('hh-av').style.background=p.col;
  document.getElementById('hav').textContent=p.av;document.getElementById('hav').style.background=p.col;
  document.getElementById('hg-badge').textContent='✦ '+p.lvl;
  document.getElementById('hg-rank').textContent=p.rank;
  document.getElementById('hg-trend').textContent='+'+p.trend;
  document.getElementById('hg-year').textContent='+'+p.yr;
  document.getElementById('h-bal').textContent=`RWF ${p.bal.toLocaleString()}`;
  document.getElementById('h-sav').innerHTML=`<div class="bc-ml">Savings</div><div class="bc-mv">${p.sav>0?Math.round(p.sav/1000)+'K':'—'}</div>`;
  document.getElementById('h-inv').innerHTML=`<div class="bc-ml">Invested</div><div class="bc-mv">${p.inv>0?Math.round(p.inv/1000)+'K':'—'}</div>`;
  document.getElementById('h-usd').innerHTML=`<div class="bc-ml">USD</div><div class="bc-mv">${p.usd>0?'$'+p.usd:'—'}</div>`;
  document.getElementById('h-aitip').innerHTML=p.tip;
  document.getElementById('h-subscores').innerHTML=BISE6.slice(0,5).map(b=>`
    <div class="score-pill"><div class="sp-val" style="color:${b.c}">${p.sc[b.id]}</div><div class="sp-lbl">${b.s}</div><div class="sp-tr" style="color:${b.c}">+${Math.floor(p.trend*.8)+2}</div></div>`).join('');
  renderTxns('h-txns',3);
  document.getElementById('h-feed').innerHTML=LIVE_F.slice(0,3).map(f=>`<div class="feed-row"><div class="feed-dot" style="background:${f.c}"></div><div><div class="feed-t" style="color:var(--t1)">${f.t}</div><div class="feed-d" style="color:var(--sub)">${f.d}</div></div></div>`).join('');
}

// ── IDENTITY ──────────────────────────────────────────
function updateNID(){
  const p=PERSONAS[curP];
  document.getElementById('nid-name').textContent=p.n;
  document.getElementById('nid-id').textContent=p.nid;
  document.getElementById('nid-dob').textContent=p.dob;
  document.getElementById('nid-prov').textContent=p.prov;
  document.getElementById('nid-lvl').textContent=p.lvl+' ✦';
  document.getElementById('nid-em').textContent={amelia:'👩',jean:'👨‍🌾',marie:'👩‍💼',patrick:'👨‍🎓'}[curP]||'👤';
}
function renderIdentity(){
  updateNID();
  document.getElementById('id-tiers').innerHTML=[
    {b:'L1 Basic',c:'#64748B',ic:'🪪',d:'NID verified · Phone linked · Basic access',tags:['Wallet','P2P transfers']},
    {b:'L2 Enhanced',c:'#2563EB',ic:'🔐',d:'Biometric confirmed · NIDA cross-checked',tags:['Full wallet','Loans','Banking']},
    {b:'L3 Advanced ✦',c:'#00C896',ic:'⭐',d:'Employer/RSSB linked · 6mo behavioral history',tags:['Premium rates','All gov services','AI personalization']},
  ].map((t,i)=>`
    <div class="id-tier" style="border-color:${i===2?t.c:'var(--brd)'}">
      <div class="id-badge" style="background:${t.c}">${t.b}</div>
      <div style="display:flex;gap:9px;margin-top:6px">
        <div style="font-size:20px;margin-top:1px">${t.ic}</div>
        <div style="flex:1"><div style="font-size:11px;font-weight:700;color:var(--t2);line-height:1.4">${t.d}</div><div class="id-checks">${t.tags.map(tg=>`<span class="tag tg">${tg}</span>`).join('')}</div></div>
      </div>
    </div>`).join('');
  document.getElementById('id-conn').innerHTML=[
    {ic:'🏛️',n:'NIDA',s:'ID anchor',c:'#2563EB'},
    {ic:'📡',n:'RSSB',s:'Health+Pension',c:'#059669'},
    {ic:'🧾',n:'RRA',s:'Tax',c:'#F59E0B'},
    {ic:'🎓',n:'NESA',s:'Education',c:'#8B5CF6'},
    {ic:'⚡',n:'rSWITCH',s:'Payments',c:'#00C896'},
    {ic:'🏦',n:'BNR',s:'Central Bank',c:'#1565D8'},
    {ic:'🌍',n:'Immigration',s:'Passport',c:'#0891B2'},
    {ic:'🏥',n:'SHA',s:'Health Auth',c:'#EF4444'},
  ].map(c=>`
    <div style="flex-shrink:0;background:var(--w);border:1.5px solid var(--brd);border-radius:var(--rs);padding:9px 10px;text-align:center;min-width:72px;box-shadow:var(--sh)">
      <div style="font-size:19px;margin-bottom:3px">${c.ic}</div>
      <div style="font-size:10px;font-weight:800;color:var(--t1)">${c.n}</div>
      <div style="font-size:8px;color:var(--sub);margin:1px 0">${c.s}</div>
      <span class="tag tg" style="font-size:9px;margin-top:3px">Linked</span>
    </div>`).join('');
  document.getElementById('trust-bk').innerHTML=[
    {l:'NID Verification',v:100,c:'#059669'},{l:'Biometric Match',v:97,c:'#2563EB'},
    {l:'Phone Ownership',v:100,c:'#00C896'},{l:'Employer Link',v:90,c:'#F59E0B'},
    {l:'Behavioral History',v:85,c:'#8B5CF6'},{l:'Community Refs',v:72,c:'#0891B2'},
  ].map(t=>`<div style="margin-bottom:7px"><div style="display:flex;justify-content:space-between;margin-bottom:3px"><div style="font-size:11px;font-weight:600;color:var(--t2)">${t.l}</div><div style="font-size:11px;font-weight:800;color:${t.c}">${t.v}%</div></div><div class="pb pb3"><div class="pbf" style="width:${t.v}%;background:${t.c}"></div></div></div>`).join('');
}

// ── SCORES ──────────────────────────────────────────
function renderScores(){
  const p=PERSONAS[curP];
  document.getElementById('sh-score').textContent=p.sc.ccs;
  document.getElementById('sh-grade').textContent=p.grade+' Grade';
  document.getElementById('sh-rank').textContent=p.rank;
  document.getElementById('sh-level').textContent=p.lvl+' ✦';
  document.getElementById('sh-trend').textContent=`↑ +${p.trend} this month`;
  document.getElementById('sc6-grid').innerHTML=BISE6.map(b=>`
    <div class="sc6-card" style="border-top:3px solid ${b.c}">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <div><div style="font-size:9px;font-weight:700;color:${b.c}">${b.s}</div><div style="font-size:11px;font-weight:800;color:var(--t1);line-height:1.2">${b.l}</div></div>
        <div style="position:relative;display:flex;align-items:center;justify-content:center">
          ${ring(p.sc[b.id],900,38,4,b.c)}
          <div style="position:absolute;font-size:8px;font-weight:800;color:var(--t1)">${Math.round(p.sc[b.id]/10)}</div>
        </div>
      </div>
      <div class="pb pb3"><div class="pbf" style="width:${(p.sc[b.id]/900)*100}%;background:${b.c}"></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:5px">
        <span style="font-family:'Syne',sans-serif;font-size:15px;font-weight:800;color:${b.c}">${p.sc[b.id]}</span>
        <span class="tag tg" style="font-size:9px">+${Math.floor(p.trend*.7+2)}</span>
      </div>
    </div>`).join('');
  renderRadar();renderHist();
}
function renderRadar(){
  const p=PERSONAS[curP];
  const svg=document.getElementById('radar-svg');if(!svg)return;
  const cx=110,cy=100,R=70,n=5;
  const ang=BISE6.slice(0,n).map((_,i)=>(i*2*Math.PI/n)-Math.PI/2);
  let h='';
  [.25,.5,.75,1].forEach(f=>{const pts=ang.map(a=>`${cx+R*f*Math.cos(a)},${cy+R*f*Math.sin(a)}`).join(' ');h+=`<polygon points="${pts}" fill="none" stroke="#E2E8F2" stroke-width="1"/>`;});
  ang.forEach(a=>{h+=`<line x1="${cx}" y1="${cy}" x2="${cx+R*Math.cos(a)}" y2="${cy+R*Math.sin(a)}" stroke="#E2E8F2" stroke-width="1"/>`;});
  const dp=BISE6.slice(0,n).map((b,i)=>{const f=p.sc[b.id]/900;return`${cx+R*f*Math.cos(ang[i])},${cy+R*f*Math.sin(ang[i])}`}).join(' ');
  h+=`<polygon points="${dp}" fill="${p.col}20" stroke="${p.col}" stroke-width="2"/>`;
  BISE6.slice(0,n).forEach((b,i)=>{h+=`<text x="${cx+(R+14)*Math.cos(ang[i])}" y="${cy+(R+14)*Math.sin(ang[i])}" text-anchor="middle" dominant-baseline="middle" font-size="9" font-weight="700" fill="#64748B">${b.s}</text>`;});
  BISE6.slice(0,n).forEach((b,i)=>{const f=p.sc[b.id]/900,px=cx+R*f*Math.cos(ang[i]),py=cy+R*f*Math.sin(ang[i]);h+=`<circle cx="${px}" cy="${py}" r="3.5" fill="${b.c}" stroke="white" stroke-width="1.5"/>`;});
  svg.innerHTML=h;
}
function renderHist(){
  const p=PERSONAS[curP];
  const svg=document.getElementById('hist-svg');if(!svg)return;
  const W=340,H=120,pl=26,pr=6,pt=10,pb=22,w=W-pl-pr,h=H-pt-pb,n=HIST.length;
  const mn=610,mx=880,scale=p.sc.ccs/784;
  const x=i=>pl+(i/(n-1))*w,y=v=>pt+h-((v-mn)/(mx-mn))*h;
  let ht='';
  [650,700,750,800].forEach(v=>{ht+=`<line x1="${pl}" y1="${y(v)}" x2="${W-pr}" y2="${y(v)}" stroke="#E2E8F2" stroke-width="1"/><text x="${pl-3}" y="${y(v)+1}" text-anchor="end" font-size="8" fill="#94A3B8">${v}</text>`;});
  HIST.forEach((d,i)=>{ht+=`<text x="${x(i)}" y="${H-3}" text-anchor="middle" font-size="8" fill="#94A3B8">${d.m}</text>`;});
  [{k:'b',c:'#00C896'},{k:'c',c:p.col}].forEach(s=>{
    const pts=HIST.map((d,i)=>`${x(i)},${y(Math.round(d[s.k]*scale))}`);
    ht+=`<polygon points="${x(0)},${y(mn)} ${pts.join(' ')} ${x(n-1)},${y(mn)}" fill="${s.c}" opacity=".08"/>`;
    ht+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${s.c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
    HIST.forEach((d,i)=>{ht+=`<circle cx="${x(i)}" cy="${y(Math.round(d[s.k]*scale))}" r="3" fill="${s.c}" stroke="white" stroke-width="1.5"/>`;});
  });
  svg.innerHTML=ht;
}

// ── WALLET ──────────────────────────────────────────
function renderWallet(){
  const p=PERSONAS[curP];
  document.getElementById('w-bal').textContent=`RWF ${p.bal.toLocaleString()}`;
  document.getElementById('w-accs').innerHTML=[
    {ic:'💳',n:'Main Wallet',v:`RWF ${p.bal.toLocaleString()}`,c:'#2563EB'},
    {ic:'🏦',n:'Savings',v:`RWF ${p.sav.toLocaleString()}`,c:'#059669'},
    {ic:'📈',n:'Invested',v:p.inv>0?`RWF ${p.inv.toLocaleString()}`:'—',c:'#8B5CF6'},
    {ic:'💵',n:'USD Stable',v:p.usd>0?`$${p.usd}`:'—',c:'#F59E0B'},
  ].map(a=>`<div style="flex-shrink:0;background:var(--w);border:1.5px solid var(--brd);border-radius:var(--r);padding:10px 12px;min-width:120px;box-shadow:var(--sh);border-top:3px solid ${a.c}"><div style="font-size:17px;margin-bottom:4px">${a.ic}</div><div style="font-size:9px;font-weight:700;color:var(--sub)">${a.n}</div><div style="font-family:'Syne',sans-serif;font-size:14px;font-weight:800;color:${a.c};margin-top:2px">${a.v}</div></div>`).join('');
  renderTxns('w-txns',6);
}
function renderTxns(id,n){
  const el=document.getElementById(id);if(!el)return;
  el.innerHTML=TXNS.slice(0,n).map(t=>`
    <div class="tx"><div class="txic" style="background:${t.a>0?'#E3FAF3':'#F1F5F9'}">${t.ic}</div><div style="flex:1;min-width:0"><div class="txn">${t.l}</div><div class="txd">${t.d} · ${t.c}</div></div><div class="txa ${t.a>0?'txpos':'txneg'}">${t.a>0?'+':''}RWF ${Math.abs(t.a).toLocaleString()}</div></div>`).join('');
}
function renderReceive(){
  document.getElementById('w-recv').innerHTML=[{l:'Wallet ID',v:'BISE-WAL-3847-2901'},{l:'Phone',v:'+250 782 441 023'},{l:'NID',v:'RW-1991-047821-G'}].map(f=>`<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--brd)"><div style="font-size:11px;color:var(--sub);font-weight:600">${f.l}</div><div style="font-size:12px;font-weight:700;color:var(--t1)">${f.v}</div></div>`).join('')+`<button class="btn btn-g" style="margin-top:10px;margin-bottom:0">📋 Copy Details</button>`;
}
function renderQR(){
  const el=document.getElementById('qr-box');if(!el)return;
  const ptn=[0,1,5,6,4,9,10,14,15,24,20,19,18,2,12,22];
  el.innerHTML=Array.from({length:25},(_,i)=>`<div style="border-radius:2px;background:${ptn.includes(i)?'#2563EB':'#E2E8F2'};aspect-ratio:1"></div>`).join('');
}
function wTab(id,el){
  document.querySelectorAll('.w-pane').forEach(p=>p.classList.remove('on'));
  document.getElementById('wp-'+id).classList.add('on');
  document.querySelectorAll('.w-tab').forEach(t=>t.classList.remove('on'));
  const te=document.getElementById('wt-'+id)||el;if(te)te.classList.add('on');
}
function doSend(){
  const to=document.getElementById('s-to').value,amt=document.getElementById('s-amt').value;
  if(!to||!amt)return;
  document.getElementById('s-to').value='';document.getElementById('s-amt').value='';
  const ok=document.getElementById('send-ok');ok.style.display='';
  setTimeout(()=>ok.style.display='none',3000);
}

// ── MARKETPLACE ──────────────────────────────────────
function renderMarkets(){
  const p=PERSONAS[curP];
  document.getElementById('mkt-score').textContent=p.sc.ccs;
  document.getElementById('mkt-desc').textContent=`Pre-approved at ${p.sc.ccs>700?5:p.sc.ccs>600?3:1} institutions · Best: ${p.sc.ccs>700?'9%':'12%'}`;
  // Banking
  document.getElementById('mp-banking').innerHTML=`<div style="background:var(--gl);border:1px solid var(--gm);border-radius:var(--rs);padding:10px 12px;margin-bottom:10px;font-size:11px;font-weight:600;color:var(--t2)">Your BISE score <strong>${p.sc.ccs}</strong> qualifies for preferred rates at ${p.sc.ccs>700?5:3} banks. No collateral required.</div>`+
    [{ic:'🏠',t:'Home Loan',s:'Up to 50M RWF · 16% p.a. · 240mo',r:'16%',ok:p.sc.ccs>750},
     {ic:'🏢',t:'Business Loan',s:'Up to 25M RWF · 15% · 60mo',r:'15%',ok:p.sc.ccs>680},
     {ic:'👤',t:'Personal Loan',s:'Up to 5M RWF · 12.5% · 36mo',r:'12.5%',ok:p.sc.ccs>600},
     {ic:'🌾',t:'Agri-Credit',s:'Up to 8M RWF · 10.5% harvest-aligned',r:'10.5%',ok:p.sc.ccs>500},
     {ic:'🎓',t:'Education Loan',s:'Up to 5M RWF · 11% · 60mo',r:'11%',ok:p.sc.ccs>450},
     {ic:'⚡',t:'Salary Advance',s:'Up to 1.5M RWF · 10% · 12mo',r:'10%',ok:true},
    ].map(pr=>`<div class="prod-card" style="opacity:${pr.ok?1:.45}" onclick="${pr.ok?`openLoan('${pr.t}','${pr.s}','${pr.r}')`:''}" >
      <div class="pc-top"><span class="pc-ic">${pr.ic}</span><div style="text-align:right"><div class="pc-rate">${pr.r}</div><div style="font-size:9px;color:var(--sub)">per annum</div></div></div>
      <div class="pc-ttl">${pr.t}</div>
      <div class="pc-sub" style="margin-bottom:7px">${pr.s}</div>
      <span class="tag ${pr.ok?'tg':'tmuted'}">${pr.ok?'Available to you ✓':'Score too low'}</span>
    </div>`).join('');
  // Agri
  document.getElementById('mp-agri').innerHTML=`<div style="background:var(--gl);border:1.5px solid var(--gm);border-radius:var(--r);padding:11px 13px;margin-bottom:10px;display:flex;gap:9px;align-items:center"><div style="width:36px;height:36px;border-radius:10px;background:#059669;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#fff">HJ</div><div><div style="font-size:12px;font-weight:800;color:var(--t1)">Jean Habimana — Farmer Profile Active</div><div style="font-size:10px;color:var(--sub)">BISE 623 · Seasonal Adj ON · Chama Member</div></div></div>`+
    [{ic:'🌱',t:'Crop Input Loan',s:'Seeds, fertilizer · Up to RWF 800K',r:'9%'},{ic:'🌧️',t:'Weather Insurance',s:'Drought & flood cover · RAB-verified',r:'4%'},{ic:'🚜',t:'Equipment Finance',s:'Tractor & tools · Up to RWF 3M',r:'11%'},{ic:'📦',t:'Storage Credit',s:'Post-harvest storage · 6mo',r:'7%'},{ic:'🤝',t:'Chama Group Loan',s:'Community-backed · Up to RWF 2M',r:'8%'},{ic:'📱',t:'RAB Market Prices',s:'Daily crop prices via SMS',r:'Free'}].map(pr=>`<div class="prod-card" onclick="openLoan('${pr.t}','${pr.s}','${pr.r}')"><div class="pc-top"><span class="pc-ic">${pr.ic}</span><div class="pc-rate">${pr.r}</div></div><div class="pc-ttl">${pr.t}</div><div class="pc-sub" style="margin-bottom:7px">${pr.s}</div><span class="tag tg">Apply →</span></div>`).join('');
  // SME
  document.getElementById('mp-sme').innerHTML=`<div style="background:var(--gold-l);border:1.5px solid #FDE68A;border-radius:var(--r);padding:11px 13px;margin-bottom:10px;display:flex;gap:9px;align-items:center"><div style="width:36px;height:36px;border-radius:10px;background:#D97706;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#fff">MM</div><div><div style="font-size:12px;font-weight:800;color:var(--t1)">Marie Mukamana — SME Profile Active</div><div style="font-size:10px;color:var(--sub)">BISE 695 · Textiles · 12 staff · RDB registered</div></div></div>`+
    [{ic:'💼',t:'Working Capital',s:'BDF-backed · Up to RWF 25M',r:'11.5%'},{ic:'🏗️',t:'Asset Finance',s:'Equipment · Up to 50M',r:'14%'},{ic:'📦',t:'Supply Chain Finance',s:'Invoice discounting · 80% advance',r:'2%/mo'},{ic:'🌍',t:'Export Finance',s:'NAEB + BNR backed · USD & EUR',r:'9%'},{ic:'💳',t:'Business Credit Card',s:'Up to RWF 5M limit · Visa Business',r:'18%'},{ic:'🛡️',t:'Business Insurance',s:'Fire, theft, liability · SONARWA',r:'2.5%'}].map(pr=>`<div class="prod-card" onclick="openLoan('${pr.t}','${pr.s}','${pr.r}')"><div class="pc-top"><span class="pc-ic">${pr.ic}</span><div class="pc-rate">${pr.r}</div></div><div class="pc-ttl">${pr.t}</div><div class="pc-sub" style="margin-bottom:7px">${pr.s}</div><span class="tag tgold">Apply →</span></div>`).join('');
  // Education
  document.getElementById('mp-education').innerHTML=`<div style="background:var(--pur-l);border:1.5px solid #DDD6FE;border-radius:var(--r);padding:11px 13px;margin-bottom:10px;display:flex;gap:9px;align-items:center"><div style="width:36px;height:36px;border-radius:10px;background:#7C3AED;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#fff">NP</div><div><div style="font-size:12px;font-weight:800;color:var(--t1)">Patrick Nzeyimana — Student Profile Active</div><div style="font-size:10px;color:var(--sub)">BISE 541 · Computer Science · Year 3 · Butare</div></div></div>`+
    [{ic:'📚',t:'Student Loan',s:'Tuition + living · Up to RWF 5M',r:'8%'},{ic:'💻',t:'Tech Equipment',s:'Laptop, software · Up to RWF 500K',r:'0%'},{ic:'🎓',t:'Short Course',s:'Online certs · Up to RWF 200K',r:'5%'},{ic:'✈️',t:'Study Abroad Bridge',s:'Pre-departure finance · USD',r:'10%'},{ic:'📱',t:'Data Bundle Subsidy',s:'50% off verified students',r:'50%'},{ic:'🏆',t:'Scholarship Match',s:'Imbuto, MINEDUC, RDB, JICA',r:'Free'}].map(pr=>`<div class="prod-card" onclick="openLoan('${pr.t}','${pr.s}','${pr.r}')"><div class="pc-top"><span class="pc-ic">${pr.ic}</span><div class="pc-rate">${pr.r}</div></div><div class="pc-ttl">${pr.t}</div><div class="pc-sub" style="margin-bottom:7px">${pr.s}</div><span class="tag tpur">Apply →</span></div>`).join('');
  // Gov services
  document.getElementById('mp-gov').innerHTML=`<div style="background:var(--bl);border:1px solid var(--bm);border-radius:var(--rs);padding:10px 12px;margin-bottom:10px;font-size:11px;font-weight:600;color:var(--t2)">🏛️ <strong>Irembo DPI 2.0</strong> · Pre-filled with BISE identity · One-click submission</div>`+
    `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">`+GOV_SVCS.map(s=>`<div style="background:var(--w);border:1.5px solid var(--brd);border-radius:var(--rs);padding:11px;box-shadow:var(--sh);cursor:pointer;transition:.15s" onclick="openSvc('${s.ic}','${s.n}','${s.s}')"><div style="font-size:22px;margin-bottom:6px">${s.ic}</div><div style="font-size:11px;font-weight:800;color:var(--t1);margin-bottom:1px">${s.n}</div><div style="font-size:9px;color:var(--sub);margin-bottom:5px">${s.s}</div><span class="tag ${s.t}">${s.t==='tg'?'Active':s.t==='tb'?'Valid':'Due'}</span></div>`).join('')+`</div>`;
}
function mktTab(id,el){
  document.querySelectorAll('.mkt-tab').forEach(t=>t.classList.remove('on'));
  document.querySelectorAll('.mkt-pane').forEach(p=>p.classList.remove('on'));
  if(el)el.classList.add('on');
  else{const tabs=['banking','agri','sme','education','gov'];const idx=tabs.indexOf(id);const tabEls=document.querySelectorAll('.mkt-tab');if(tabEls[idx])tabEls[idx].classList.add('on')}
  document.getElementById('mp-'+id).classList.add('on');
}

// ── CREDENTIALS ──────────────────────────────────────
function renderCredentials(){
  document.getElementById('cred-cards').innerHTML=CREDS.map(c=>`
    <div class="cred-flip">
      <div class="cred-inn">
        <div class="cred-face cred-front">
          <div style="font-size:20px;margin-bottom:5px">${c.ic}</div>
          <div style="font-size:10px;font-weight:800;color:#fff;line-height:1.3">${c.t}</div>
          <div style="font-size:9px;color:rgba(255,255,255,.5);margin-top:2px">${c.p}</div>
          <span class="tag tdark" style="font-size:8px;position:absolute;bottom:8px;right:8px">✓ Verified</span>
        </div>
        <div class="cred-face cred-back">
          <div style="font-size:10px;font-weight:700;color:#fff;margin-bottom:3px">Blockchain</div>
          <div class="cred-hash">${c.h}...2b9f</div>
          <span class="tag" style="background:rgba(0,200,150,.25);color:#A7F3D0;font-size:8px;position:absolute;bottom:8px;right:8px">BISE +8pts</span>
        </div>
      </div>
    </div>`).join('');
  document.getElementById('learning-list').innerHTML=[
    {ic:'🌾',t:'Agricultural Finance Management',p:'RAB Institute · 68% complete',pct:68,c:'#059669',imp:'+12 pts on finish'},
    {ic:'🚀',t:'SME Foundations',p:'BDF Rwanda · 34% complete',pct:34,c:'#F59E0B',imp:'+15 pts on finish'},
  ].map(c=>`
    <div class="card card-sm" style="margin-bottom:8px">
      <div style="display:flex;gap:9px;align-items:flex-start">
        <div style="width:36px;height:36px;border-radius:10px;background:${c.c}18;display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0">${c.ic}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:5px"><div style="font-size:12px;font-weight:700;color:var(--t1);line-height:1.3">${c.t}</div><span class="tag" style="background:${c.c}15;color:${c.c};flex-shrink:0;font-size:9px">${c.imp}</span></div>
          <div style="font-size:10px;color:var(--sub);margin:3px 0">${c.p}</div>
          <div class="pb pb3"><div class="pbf" style="width:${c.pct}%;background:${c.c}"></div></div>
        </div>
      </div>
    </div>`).join('');
  document.getElementById('cred-arch').innerHTML=`<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
    ${[{ic:'📱',t:'Citizen Wallet',s:'Sub-wallet container',c:'#2563EB'},{ic:'🔗',t:'L8 Blockchain',s:'Hyperledger Fabric',c:'#8B5CF6'},{ic:'🎓',t:'NESA Verify',s:'National authority',c:'#059669'}].map(a=>`<div style="flex:1;min-width:80px;text-align:center"><div style="width:40px;height:40px;border-radius:12px;background:${a.c}15;display:flex;align-items:center;justify-content:center;font-size:19px;margin:0 auto 6px">${a.ic}</div><div style="font-size:11px;font-weight:800;color:var(--t1)">${a.t}</div><div style="font-size:9px;color:var(--sub);margin-top:2px">${a.s}</div></div>`).join('')}
  </div>`;
}

// ── AI ──────────────────────────────────────────
function renderAI(){
  const p=PERSONAS[curP];
  chatHist=[
    {r:'ai',t:`Muraho ${p.fn}! 👋 Your BISE Composite Score is **${p.sc.ccs}** (+${p.trend} this month) — ${p.rank}.`},
    {r:'ai',t:`🎯 Top action: ${p.tip}. Want a full improvement plan?`},
  ];
  renderChat();
  document.getElementById('ai-chips').innerHTML=['Improve my BISE?','Best loans?','Explain my profile','Savings strategy'].map(c=>`<div class="chip-sc" onclick="sendAI('${c}')">${c}</div>`).join('');
}
function renderChat(){
  document.getElementById('chat-body').innerHTML=chatHist.map(m=>`
    <div class="cmsg ${m.r}">
      ${m.r==='ai'?'<div class="cav">🤖</div>':''}
      <div class="cb ${m.r}">${m.t.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')}</div>
    </div>`).join('');
  setTimeout(()=>{const b=document.getElementById('chat-body');if(b)b.scrollTop=b.scrollHeight},50);
}
async function sendAI(txt){
  const inp=document.getElementById('ci');
  const msg=txt||inp.value.trim();if(!msg)return;
  inp.value='';chatHist.push({r:'user',t:msg});renderChat();
  const cb=document.getElementById('chat-body');
  cb.innerHTML+=`<div class="cmsg ai"><div class="cav">🤖</div><div class="typing-dots"><div class="td"></div><div class="td"></div><div class="td"></div></div></div>`;
  cb.scrollTop=cb.scrollHeight;
  const p=PERSONAS[curP];
  try{
    const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:250,
        system:`BISE Finance AI for Rwanda Citizen Wallet. User: ${p.n}, ${p.role}, ${p.prov}, BISE ${p.sc.ccs}/900, RWF ${p.bal.toLocaleString()}. Short 2-3 sentences, warm, Rwanda-specific. Bold **key info**. Emojis.`,
        messages:chatHist.map(m=>({role:m.r==='ai'?'assistant':'user',content:m.t}))})});
    const d=await res.json();chatHist.push({r:'ai',t:d?.content?.[0]?.text||'...'});
  }catch{chatHist.push({r:'ai',t:`💡 Your **${p.sc.ccs}** BISE score is your financial passport in Rwanda. Focus on payment consistency and savings growth to unlock premium loan rates!`})}
  renderChat();
}

// ── GOV DASHBOARD ─────────────────────────────
function renderGovDash(){
  document.getElementById('gov-kpis').innerHTML=[
    {l:'Citizens',v:'14.2M',ch:'+2.1M YTD',c:'#0891B2'},
    {l:'Avg BISE',v:'672',ch:'+34 pts YTD',c:'#2563EB'},
    {l:'Financial Inclusion',v:'89.4%',ch:'+12% 2yrs',c:'#059669'},
    {l:'Txns/day',v:'4.7M',ch:'+22% QoQ',c:'#F59E0B'},
    {l:'Loans via BISE',v:'847K',ch:'+18% MoM',c:'#8B5CF6'},
    {l:'Gov Services/mo',v:'2.3M',ch:'+41% YoY',c:'#EF4444'},
  ].map(k=>`<div class="kpi" style="border-top:3px solid ${k.c}"><div class="kpi-l">${k.l}</div><div class="kpi-v" style="color:${k.c}">${k.v}</div><div class="kpi-ch">${k.ch}</div></div>`).join('');
  document.getElementById('rw-regions').innerHTML=REGIONS.map(r=>`
    <div class="rw-prov">
      <div class="rw-dot" style="background:${r.c}"></div>
      <div style="font-size:11px;font-weight:700;color:var(--t1);width:110px;flex-shrink:0">${r.n}</div>
      <div class="rw-bar"><div class="rw-barf" style="width:${(r.avg/900)*100}%;background:${r.c}"></div></div>
      <div style="font-family:'Syne',sans-serif;font-size:12px;font-weight:800;color:${r.c};min-width:32px;text-align:right">${r.avg}</div>
      <div style="font-size:9px;color:var(--sub);min-width:28px;text-align:right">${r.pop}</div>
    </div>`).join('');
  // Dist chart
  const svg=document.getElementById('dist-svg');
  const W=300,H=120,pl=24,pt=10,pb=22,w=W-pl-10,h=H-pt-pb,n=DIST.length;
  const mx2=30,x=i=>pl+i*(w/n)+3,bw=(w/n)-6,y=v=>pt+h-((v/mx2)*h);
  let dh='';
  DIST.forEach((d,i)=>{const bh=(d.p/mx2)*h;dh+=`<rect x="${x(i)}" y="${pt+h-bh}" width="${bw}" height="${bh}" rx="3" fill="${d.c}" opacity=".85"/><text x="${x(i)+bw/2}" y="${pt+h+13}" text-anchor="middle" font-size="8" fill="#94A3B8">${d.r}</text><text x="${x(i)+bw/2}" y="${pt+h-bh-3}" text-anchor="middle" font-size="8" font-weight="700" fill="${d.c}">${d.p}%</text>`;});
  svg.innerHTML=dh;
  document.getElementById('gov-svc').innerHTML=[
    {ic:'🪪',l:'NID Renewals',v:'12,447',t:'+8%',c:'#0891B2'},
    {ic:'🧾',l:'Tax Submissions',v:'8,219',t:'+31%',c:'#F59E0B'},
    {ic:'🏦',l:'BISE Loan Queries',v:'47,821',t:'+18%',c:'#2563EB'},
    {ic:'🏛️',l:'Gov Requests',v:'93,440',t:'+24%',c:'#059669'},
  ].map(s=>`<div class="tx"><div class="txic" style="background:${s.c}18">${s.ic}</div><div style="flex:1;min-width:0"><div class="txn">${s.l}</div><div style="font-family:'Syne',sans-serif;font-size:15px;font-weight:800;color:${s.c}">${s.v}</div></div><span class="tag tg">${s.t}</span></div>`).join('');
  document.getElementById('dpi-stack').innerHTML=LAYERS.map(l=>`<div style="display:flex;align-items:center;gap:7px;padding:5px 0;border-bottom:1px solid var(--brd)"><div style="width:26px;height:26px;border-radius:7px;background:${l.c}18;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:800;color:${l.c};flex-shrink:0">${l.l}</div><div style="flex:1;font-size:10px;font-weight:600;color:var(--t2)">${l.n}</div><span class="tag ${l.s==='Online'?'tg':'tgold'}" style="font-size:8px">${l.s}</span></div>`).join('');
}
function startGovSim(){
  govSimI=setInterval(()=>{
    const els=[['gov-kpis',null]];
    // Increment first kpi display
    const kpis=document.querySelectorAll('#gov-kpis .kpi-v');
    if(kpis[1])kpis[1].textContent=Math.round(672+Math.random()*2);
    if(kpis[3])kpis[3].textContent=(4.7+Math.random()*.1).toFixed(1)+'M';
  },2000);
}

// ── rSWITCH ──────────────────────────────────────────
function renderRswitch(){
  const nodes=[
    {id:'bnr',x:180,y:100,label:'BNR/rSWITCH',ic:'⚡',r:24,c:'#00C896',hub:true},
    {id:'bk',x:80,y:35,label:'Bank of Kigali',ic:'🏦',r:16,c:'#2563EB'},
    {id:'eq',x:280,y:35,label:'Equity Bank',ic:'🏛️',r:16,c:'#2563EB'},
    {id:'bpr',x:40,y:110,label:'BPR',ic:'🌍',r:14,c:'#0891B2'},
    {id:'im',x:320,y:110,label:'I&M',ic:'💼',r:14,c:'#0891B2'},
    {id:'mtn',x:75,y:175,label:'MTN MoMo',ic:'📱',r:16,c:'#F59E0B'},
    {id:'air',x:285,y:175,label:'Airtel',ic:'📡',r:16,c:'#EF4444'},
    {id:'irb',x:180,y:188,label:'Irembo',ic:'🏛️',r:14,c:'#8B5CF6'},
    {id:'rra',x:130,y:40,label:'RRA',ic:'🧾',r:12,c:'#F97316'},
    {id:'nida',x:230,y:40,label:'NIDA',ic:'🪪',r:12,c:'#06B6D4'},
  ];
  const edges=[['bnr','bk'],['bnr','eq'],['bnr','bpr'],['bnr','im'],['bnr','mtn'],['bnr','air'],['bnr','irb'],['bnr','rra'],['bnr','nida'],['bk','mtn'],['eq','air']];
  let h=`<defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#00C896" stop-opacity=".5"/><stop offset="100%" stop-color="#2563EB" stop-opacity=".5"/></linearGradient></defs>`;
  edges.forEach(([a,b])=>{const na=nodes.find(n=>n.id===a),nb=nodes.find(n=>n.id===b);h+=`<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" stroke="url(#rg)" stroke-width="1.5" stroke-dasharray="6 3" style="animation:dash 2s linear infinite"/>`;});
  nodes.forEach(n=>{h+=`<circle cx="${n.x}" cy="${n.y}" r="${n.r+3}" fill="${n.c}" opacity="0.12"/>`;h+=`<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${n.hub?n.c+'33':'#1a2a40'}" stroke="${n.c}" stroke-width="${n.hub?2:1.5}"/>`;h+=`<text x="${n.x}" y="${n.y+4}" text-anchor="middle" font-size="${n.hub?13:10}" fill="white">${n.ic}</text>`;h+=`<text x="${n.x}" y="${n.y+n.r+11}" text-anchor="middle" font-size="7" fill="rgba(255,255,255,.5)">${n.label}</text>`;});
  document.getElementById('rsw-svg').innerHTML=h;
  document.getElementById('rsw-nodes').innerHTML=nodes.filter(n=>!n.hub).map(n=>`<div class="rsw-node-chip"><div class="rsw-nc-ic">${n.ic}</div><div class="rsw-nc-n">${n.label}</div><div class="rsw-nc-s">● Active</div></div>`).join('');
  document.getElementById('rsw-stats').innerHTML=[{l:'Transactions Today',v:'47,821',ch:'+12%',c:'#00C896'},{l:'Settlement Value',v:'RWF 4.2B',ch:'T+0 instant',c:'#2563EB'},{l:'Avg Txn Size',v:'RWF 87.5K',ch:'BISE-linked',c:'#F59E0B'},{l:'System Uptime',v:'99.99%',ch:'30-day SLA',c:'#059669'}].map(s=>`<div class="rsw-stat"><div style="font-size:10px;color:rgba(255,255,255,.5);flex:1">${s.l}</div><div><div style="font-family:'Syne',sans-serif;font-size:13px;font-weight:800;color:#fff">${s.v}</div><div style="font-size:9px;font-weight:700;color:${s.c}">${s.ch}</div></div></div>`).join('');
  let rfi=0;
  document.getElementById('rsw-feed').innerHTML=RSW_TXS.slice(0,4).map(t=>`<div class="feed-row"><div class="feed-dot" style="background:#00C896"></div><div><div class="feed-t">${t}</div><div class="feed-d">${new Date().toLocaleTimeString()}</div></div></div>`).join('');
  setInterval(()=>{
    const t=RSW_TXS[rfi%RSW_TXS.length];rfi++;
    const f=document.getElementById('rsw-feed');if(!f)return;
    f.innerHTML=`<div class="feed-row" style="animation:sf .3s ease"><div class="feed-dot" style="background:#00C896"></div><div><div class="feed-t">${t}</div><div class="feed-d">${new Date().toLocaleTimeString()}</div></div></div>`+f.innerHTML.slice(0,600);
  },2200);
}

// ── NOTIFS ──────────────────────────────────────────
function renderNotifs(){
  document.getElementById('notif-items').innerHTML=NOTIFS.map(n=>`
    <div style="display:flex;gap:9px;padding:10px 0;border-bottom:1px solid var(--brd)">
      <div style="width:34px;height:34px;border-radius:10px;background:${n.c}18;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0">${n.ic}</div>
      <div><div style="font-size:12px;font-weight:700;color:var(--t1)">${n.t}</div><div style="font-size:10px;color:var(--sub);margin-top:1px">${n.m}</div><div style="font-size:9px;color:var(--muted);margin-top:2px">${n.tm}</div></div>
    </div>`).join('');
}

// ── MODALS ──────────────────────────────────────────
function openMo(id){document.getElementById(id).classList.add('open');if(id==='mo-switch'){curSw=0;renderSW()}}
function closeMo(id){document.getElementById(id).classList.remove('open');if(id==='mo-svc'){document.getElementById('svc-form').style.display='';document.getElementById('svc-ok').style.display='none'}if(id==='mo-loan'){document.getElementById('loan-form').style.display='';document.getElementById('loan-ok').style.display='none'}}
function openSvc(ic,t,s){document.getElementById('svc-ic').textContent=ic;document.getElementById('svc-t').textContent=t;document.getElementById('svc-s').textContent=s;document.getElementById('svc-form').style.display='';document.getElementById('svc-ok').style.display='none';openMo('mo-svc')}
function submitSvc(){document.getElementById('svc-form').style.display='none';document.getElementById('svc-ref').textContent='Ref: RW-'+Date.now().toString().slice(-8);document.getElementById('svc-ok').style.display='';setTimeout(()=>closeMo('mo-svc'),3000)}
function openLoan(bank,prod,rate){
  document.getElementById('ln-bank').textContent=bank;document.getElementById('ln-prod').textContent=prod;
  document.getElementById('ln-stats').innerHTML=[{l:'Product',v:bank},{l:'Rate',v:rate},{l:'Via',v:'BISE Score'}].map(f=>`<div style="background:var(--bg);border-radius:var(--rs);padding:8px;text-align:center;border:1px solid var(--brd)"><div style="font-size:8px;color:var(--sub);text-transform:uppercase;margin-bottom:2px">${f.l}</div><div style="font-family:'Syne',sans-serif;font-size:12px;font-weight:800;color:var(--t1)">${f.v}</div></div>`).join('');
  document.getElementById('loan-form').style.display='';document.getElementById('loan-ok').style.display='none';openMo('mo-loan');
}
function applyLoan(){document.getElementById('loan-form').style.display='none';document.getElementById('loan-ok').textContent;document.getElementById('loan-ref').textContent='Ref: BK-'+Date.now().toString().slice(-6);document.getElementById('loan-ok').style.display='';setTimeout(()=>closeMo('mo-loan'),4000)}

// ── PHONE SWITCH ──────────────────────────────────────
function renderSW(){
  const s=SW_STEPS[curSw];
  document.getElementById('sw-steps').innerHTML=SW_STEPS.map((_,i)=>`<div class="sw-step ${i<curSw?'done':i===curSw?'active':'idle'}" style="width:${i===curSw?24:7}px"></div>`).join('');
  let h=`<div style="text-align:center;font-size:46px;margin:8px 0 12px">${s.ic}</div><div class="mo-h">${s.t}</div><div class="mo-sub">${s.d}</div>`;
  if(s.inp)h+=`<input class="minp" value="+250 799 112 884" style="font-size:17px;font-weight:700;text-align:center"/>`;
  if(s.otp)h+=`<div class="otp-row">${['3','8','4','2','1','7'].map(d=>`<div class="otp-box">${d}</div>`).join('')}</div>`;
  if(s.bio)h+=`<div style="text-align:center;font-size:44px;margin:8px 0">👆</div>`;
  if(!s.fin)h+=`<div style="background:var(--bl);border:1px solid var(--bm);border-radius:var(--rs);padding:8px 12px;margin-bottom:12px;text-align:center"><div style="font-size:9px;font-weight:700;color:var(--b);text-transform:uppercase;letter-spacing:.4px">Wallet ID stays constant</div><div style="font-family:'Syne',sans-serif;font-size:12px;font-weight:800;color:var(--t1);margin-top:2px">BISE-WAL-3847-2901</div></div>`;
  if(s.fin)h+=`<div style="background:var(--gl);border:1px solid var(--gm);border-radius:var(--r);padding:10px 13px;margin-bottom:12px">${['All balances preserved','BISE score intact','All credentials maintained','Transaction history intact','Old number unlinked'].map(l=>`<div style="font-size:11px;color:var(--g2);font-weight:600;padding:2px 0">✓ ${l}</div>`).join('')}</div>`;
  h+=`<button class="btn ${s.bc}" onclick="advSW()">${s.btn}</button>`;
  if(!s.fin)h+=`<button class="btn btn-out" onclick="closeMo('mo-switch')">Cancel</button>`;
  document.getElementById('sw-body').innerHTML=h;
}
function advSW(){if(curSw<SW_STEPS.length-1){curSw++;renderSW()}else closeMo('mo-switch')}

// ── CSS DASH ANIMATION ──
const style=document.createElement('style');
style.textContent=`@keyframes dash{from{stroke-dashoffset:18}to{stroke-dashoffset:0}}`;
document.head.appendChild(style);
