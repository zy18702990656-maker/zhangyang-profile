/* =========================================================
   张洋 · 个人介绍页 交互 & 动画
   动画清单：
   1) Canvas 粒子星链背景 (随光标联动)
   2) 磁性自定义光标 (磁吸 + hover 放大)
   3) 滚动视差极光 / 元素揭示
   4) 主标题逐词上滑 + 悬停故障(glitch)
   5) 标题逐字弹入 (split text)
   6) 卡片 3D 倾斜 + 光斑跟随 (spotlight tilt)
   7) 数字滚动计数
   ========================================================= */

/* ---------- 数据 ---------- */
const SKILLS = [
  { t:"大模型 / LLM", d:"从预训练到应用层，构建可落地的大模型产品能力。",
    svg:`<path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M12 3v18M5 7l7 4 7-4"/>` },
  { t:"AI Agent", d:"规划、工具调用与多智能体协作的系统设计。",
    svg:`<circle cx="12" cy="8" r="3.2"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5S19 16.1 19 20"/><path d="M12 4.8V2"/>` },
  { t:"ASR 语音", d:"语音识别与语音交互的产品化与体验优化。",
    svg:`<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>` },
  { t:"多模态生成", d:"文本 · 图像 · 3D · 视频，全栈多模态内容生成。",
    svg:`<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 14l5-4 4 3 3-2 6 5"/><circle cx="8" cy="9" r="1.4"/>` }
];

const WORKS = [
  { n:"01", t:"零售多模态视觉理解", client:"头部乳制品 / 母婴品牌", link:"",
    role:"AI 产品架构师",
    d:"奶粉罐防伪与合规巡检的多模态视觉方案：翻拍照片识别、二维码翻拍判定、空罐检测。主导 Prompt 调优与数据集收集，协调算法团队基于 VITA 3.0 微调模型。",
    metrics:[{k:"模型输出正确率",v:"97%"},{k:"模型底座",v:"VITA 3.0 微调"}],
    tags:["多模态视觉","防翻拍识别","二维码核验","Prompt 工程"] },

  { n:"02", t:"ATLAS · AI 职业规划助手", client:"自研 0→1 · 端到端上线", flag:"个人主导", link:"https://funky24.pages.dev/intro",
    role:"发起人 / 产品 / 架构 / 落地",
    d:"独立设计并开发、已永久上线的端到端 AI 职业规划 Web 应用：RIASEC 性格测评 → 大模型生成个性化职业路径 → AI 深度咨询 → 报告导出。跑通「产品→上线→数据→商业化」完整闭环。",
    metrics:[{k:"接入模型",v:"DeepSeek"},{k:"架构",v:"边缘 Serverless"},{k:"服务器成本",v:"¥0"}],
    tags:["AI Agent","DeepSeek","边缘部署","数据闭环","商业化设计","0→1"] },

  { n:"03", t:"智慧交通 ASR 语音方案", client:"头部同城货运平台", link:"",
    role:"AI 产品架构师",
    d:"面向货运司机高噪声、多方言场景的语音识别与交互方案：小拉出行司机 AI 助手、外呼场景 AI 对话助手，基于 8k_zh_large 引擎做四川/郑州等方言与热词优化。",
    metrics:[{k:"首版准确率提升",v:"65%"},{k:"方言优化",v:"四川 / 郑州"}],
    tags:["ASR / TTS","方言优化","噪声鲁棒","热词定制","语音助手"] },

  { n:"04", t:"AIGC 会员权益玩法", client:"头部电信运营商", link:"",
    role:"AI 产品架构师",
    d:"在运营商 App 的会员权益体系中，设计并落地 AIGC 生图 / 生视频互动玩法，把大模型内容生成能力包装成可感知、可参与的会员特权，探索 AIGC 在存量用户运营中的商业化场景。",
    metrics:[{k:"载体",v:"会员权益"},{k:"能力",v:"AIGC 生图 / 生视频"}],
    tags:["AIGC","会员权益","文生图","图生视频","用户运营"] }
];

/* ---------- 注入技能卡 ---------- */
const skillGrid = document.getElementById('skillGrid');
SKILLS.forEach((s,i)=>{
  const el = document.createElement('div');
  el.className = 'skill-card';
  el.style.animationDelay = (i*0.12)+'s';
  el.innerHTML = `
    <div class="skill-ico"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">${s.svg}</svg></div>
    <h4>${s.t}</h4><p>${s.d}</p>`;
  skillGrid.appendChild(el);
});

/* ---------- 注入作品卡 ---------- */
const worksGrid = document.getElementById('worksGrid');
WORKS.forEach((w,i)=>{
  const el = document.createElement('div');
  el.className = 'work-card';
  el.setAttribute('data-reveal','');
  el.style.transitionDelay = (i*0.08)+'s';
  const metricsHTML = (w.metrics||[]).map(m=>`
      <div class="work-metric"><b>${m.v}</b><span>${m.k}</span></div>`).join('');
  el.innerHTML = `
    <div class="work-bg"></div>
    <div class="work-num">${w.n}</div>
    <div class="work-head">
      ${w.flag?`<span class="work-flag">${w.flag}</span>`:''}
      <span class="work-client">${w.client||''}</span>
    </div>
    <h3>${w.t}</h3>
    ${w.role?`<div class="work-role"><span class="role-dot"></span>${w.role}</div>`:''}
    <p>${w.d}</p>
    ${metricsHTML?`<div class="work-metrics">${metricsHTML}</div>`:''}
    <div class="work-tags">${w.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    ${w.link
      ? `<a class="work-arrow" href="${w.link}" target="_blank" rel="noopener" data-magnet data-cursor="打开">查看项目主页 →</a>`
      : `<span class="work-arrow work-arrow-muted" data-magnet data-cursor="内部项目">内部项目 · 详情面聊 →</span>`}`;
  worksGrid.appendChild(el);
});

/* ===== 1. 拖尾箭头光标（非圆形，带延迟）===== */
const arrow = document.getElementById('cursorArrow');
const cLabel = document.getElementById('cursorLabel');
let mx=innerWidth/2, my=innerHeight/2;   // 真实鼠标位置
let ax=mx, ay=my;                        // 箭头位置（滞后跟随）
addEventListener('mousemove',e=>{ mx=e.clientX; my=e.clientY; });
addEventListener('mousedown',()=>arrow.classList.add('down'));
addEventListener('mouseup',()=>arrow.classList.remove('down'));
// 缓动循环：箭头以 lerp 系数滞后逼近鼠标，形成明显延迟拖尾
(function arrowLoop(){
  ax += (mx-ax)*0.16;
  ay += (my-ay)*0.16;
  arrow.style.left = ax+'px';  arrow.style.top = ay+'px';
  // 标签紧跟真实鼠标（更快，制造层次）
  cLabel.style.left = mx+'px'; cLabel.style.top = my+'px';
  requestAnimationFrame(arrowLoop);
})();

/* 磁吸元素 + 光标交互态 */
document.querySelectorAll('[data-magnet]').forEach(el=>{
  const label = el.getAttribute('data-cursor');
  el.addEventListener('mouseenter',()=>{
    arrow.classList.add('hover');
    if(label){ cLabel.textContent=label; cLabel.classList.add('show'); }
  });
  el.addEventListener('mouseleave',()=>{
    arrow.classList.remove('hover');
    cLabel.classList.remove('show');
    el.style.transform='';
  });
  el.addEventListener('mousemove',e=>{
    const r=el.getBoundingClientRect();
    const x=e.clientX-(r.left+r.width/2);
    const y=e.clientY-(r.top+r.height/2);
    el.style.transform=`translate(${x*0.25}px,${y*0.35}px)`;
  });
});

/* ===== 2. Canvas 粒子星链 ===== */
const cv=document.getElementById('particles'), ctx=cv.getContext('2d');
let W,H,parts=[];
function resize(){ W=cv.width=innerWidth; H=cv.height=innerHeight; }
resize(); addEventListener('resize',resize);
const N = innerWidth<700?46:90;
for(let i=0;i<N;i++) parts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35});
function draw(){
  ctx.clearRect(0,0,W,H);
  for(const p of parts){
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1;
    // 光标吸引
    const dx=mx-p.x, dy=my-p.y, dist=Math.hypot(dx,dy);
    if(dist<160){ p.x+=dx*0.008; p.y+=dy*0.008; }
    ctx.beginPath(); ctx.arc(p.x,p.y,1.4,0,7); ctx.fillStyle='rgba(34,230,255,.7)'; ctx.fill();
  }
  for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++){
    const a=parts[i],b=parts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<130){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
      ctx.strokeStyle=`rgba(139,92,255,${(1-d/130)*.4})`; ctx.lineWidth=.6; ctx.stroke(); }
  }
  requestAnimationFrame(draw);
}
draw();

/* ===== 3. 滚动进度 + nav ===== */
const prog=document.getElementById('scrollProgress'), nav=document.getElementById('nav');
addEventListener('scroll',()=>{
  const sc=scrollY, max=document.body.scrollHeight-innerHeight;
  prog.style.width=(sc/max*100)+'%';
  nav.classList.toggle('scrolled', sc>40);
  // 极光视差
  document.querySelectorAll('.aurora').forEach((a,i)=>{ a.style.marginTop=(sc*(0.04+i*0.03))+'px'; });
});

/* ===== 4. split text 标题逐字 ===== */
document.querySelectorAll('[data-splittext]').forEach(el=>{
  const txt=el.textContent; el.textContent='';
  [...txt].forEach((ch,i)=>{ const s=document.createElement('span'); s.className='char';
    s.textContent = ch===' '?'\u00a0':ch; s.style.animationDelay=(i*0.04)+'s'; el.appendChild(s); });
});

/* ===== 5. IntersectionObserver 揭示 ===== */
const io=new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
},{threshold:0.18});
document.querySelectorAll('[data-reveal],[data-splittext],.skill-card,.bar').forEach(el=>io.observe(el));
// hero title
addEventListener('load',()=>document.querySelector('.hero-title').classList.add('in'));

/* ===== 6. 3D 倾斜 + spotlight ===== */
document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
    card.style.transform=`perspective(800px) rotateY(${(px-.5)*14}deg) rotateX(${(.5-py)*14}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave',()=>card.style.transform='');
});
// spotlight for skill cards
document.querySelectorAll('.skill-card').forEach(c=>{
  c.addEventListener('mousemove',e=>{ const r=c.getBoundingClientRect();
    c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px'); });
});

/* ===== 7. 数字计数 ===== */
const counters=document.querySelectorAll('[data-count]');
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return; const el=e.target, target=+el.dataset.count; let n=0;
  const step=Math.max(1,Math.ceil(target/40));
  const t=setInterval(()=>{ n+=step; if(n>=target){n=target;clearInterval(t);} el.textContent=n; },30);
  co.unobserve(el);
}),{threshold:.6});
counters.forEach(c=>co.observe(c));

/* ===== 移动端菜单 ===== */
const burger=document.getElementById('navBurger'), links=document.querySelector('.nav-links');
burger.addEventListener('click',()=>{ burger.classList.toggle('open'); links.classList.toggle('open'); });
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ burger.classList.remove('open'); links.classList.remove('open'); }));
