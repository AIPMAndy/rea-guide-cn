(()=>{'use strict';
const en=()=>document.documentElement.lang==='en';
const labels={
  "全部": "All",
  "入门": "Introduction",
  "上手": "Getting started",
  "Agent 集成": "Integrations",
  "工具": "Tools",
  "方法": "Methods",
  "应用": "Applications",
  "案例": "Cases",
  "进阶": "Advanced",
  "维护": "Maintenance",
  "安全": "Safety",
  "实战": "Practice",
  "桌面程序": "Desktop",
  "程序格式": "File formats",
  "模型文件": "Model files",
  "游戏与引擎": "Game engines",
  "区块链与协议": "Protocols",
  "安卓与移动": "Mobile",
  "固件与硬件": "Firmware",
  "证据与评估": "Evidence",
  "桌面与应用": "Desktop apps",
  "原生二进制": "Native formats",
  "数据文件": "Data files",
  "应用与网页": "Web apps",
  "网络与动态": "Network",
  "硬件与记录": "Hardware",
  "认识 REA 与边界": "REA and its limits",
  "Mac 从零安装": "Mac setup",
  "Windows 与 Linux": "Windows and Linux",
  "Codex / Claude / Cursor 接入": "Editor integrations",
  "首个十分钟逆向任务": "A short first exercise",
  "REA CLI 常用命令": "Command reference",
  "Evidence 证据链": "Evidence trail",
  "JavaScript / Electron 逆向": "JavaScript and Electron",
  "网页与运行观察": "Web observations",
  "原生程序与反编译器": "Native software",
  "Windows Calculator 百分号案例": "Calculator percentages",
  "Chrome 小恐龙加速规则案例": "Game speed rules",
  "Android APK 静态分析": "Android packages",
  ".NET 程序分析": ".NET programs",
  "Go / Rust / WASM / ELF": "Go, Rust, WASM and ELF",
  "SQLite、JSON 与本地数据": "Local data",
  "网络抓包和动态行为": "Network behavior",
  "提示词设计与反证": "Prompts and counterexamples",
  "从观察到重建": "Independent rebuilding",
  "安装故障排除": "Setup issues",
  "更新、迁移与卸载": "Updates and removal",
  "许可、隐私与负责任使用": "Licensing and privacy",
  "发布 Evidence 与社区协作": "Sharing evidence",
  "一人开发者逆向工作流": "Solo workflow",
  "桌面安装目录的构成与分析入口": "Desktop directory layout",
  "Go / Rust 产物元数据与供应链线索": "Build metadata",
  "GPU 二进制、PTX 与设备兼容性": "GPU compatibility",
  "GGUF / safetensors 模型文件检查": "Model file formats",
  "Unity IL2CPP 元数据安全检查": "Unity metadata",
  "Godot PCK 资源结构与可复现导出": "Godot resources",
  "WASM 模块导入导出与 ABI 理解": "WASM interfaces",
  "EVM 字节码只读结构调查": "EVM structures",
  "Android ADB 与设备取证范围": "Android device scope",
  "Flutter / Dart APK 构建来源观察": "Flutter build provenance",
  "固件镜像清单与安全抽取": "Firmware inventory",
  "HAR / PCAP / 崩溃记录取证": "Trace and crash records",
  "PyInstaller Python 打包程序静态识别": "PyInstaller packaging",
  "受控进程运行与 Evidence 对照实验": "Controlled experiments",
  "自带 Mini App：折扣计算": "Discount calculation",
  "官方 Windows Calculator 百分比": "Calculator percentage",
  "官方小恐龙加速机制": "Game timing",
  "Electron 复制文本流程": "Copy interaction",
  "Android 权限地图": "Android permissions",
  "本地站点筛选交互": "Local filters",
  ".NET 会员计数器": "Member counter",
  "HAR 请求流程映射": "Request mapping",
  "GGUF / safetensors 头信息": "Model headers",
  "Go / Rust 构建差异": "Build differences",
  "IL2CPP / Godot 资源": "Engine resources",
  "HAR 数据安全红队": "Trace privacy"
};
const labelFor=text=>en()&&labels[text]||text;
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
let data;let activeCat='全部';let savedCheck={};let savedPlan={};let toastTimer;
function notify(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600);}
function localRead(name){try{const r=JSON.parse(localStorage.getItem(name));return r && typeof r==='object' && !Array.isArray(r)?r:{};}catch(_){return {};}}
function localSave(name,obj){try{localStorage.setItem(name,JSON.stringify(obj));}catch(_){notify('浏览器阻止本地存储，本次仍可使用');}}
async function copy(text,success='已复制'){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);}else{const ta=el('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.append(ta);ta.select();const ok=document.execCommand('copy');ta.remove();if(!ok)throw Error('clipboard denied');}notify(success);}catch(_){window.prompt('请手动复制以下内容：',text);}}
document.querySelectorAll('[data-wechat]:not([data-id])').forEach(b=>b.addEventListener('click',()=>copy('AIPMAndy',(en()?'WeChat ID AIPMAndy copied':'微信 AIPMAndy 已复制'))));
$('copy-install').addEventListener('click',()=>copy($('install-command').textContent,'安装命令已复制，请审阅变更计划'));
const n2=n=>String(n).padStart(2,'0');
function article(title,tag,desc){const a=el('a',undefined,'chapter-card');const meta=el('div',undefined,'meta');meta.append(el('span',tag),el('span',(en()?'Read ↗':'阅读 ↗')));a.append(meta,el('h3',title),el('p',desc),el('small',(en()?'English overview + Chinese lesson →':'打开教程与执行清单 →')));return a;}
function showFilters(){const cats=['全部',...new Set(data.chapters.map(x=>x.category))];const bar=$('chapter-filters');bar.replaceChildren(...cats.map(c=>{const b=el('button',labelFor(c));b.type='button';b.classList.toggle('active',c===activeCat);b.setAttribute('aria-pressed',String(c===activeCat));b.addEventListener('click',()=>{activeCat=c;showFilters();renderChapters();});return b;}));}
const chapterTasks=[
  "Predict the result of a rule in the sample shop, then compare it with what you observe.",
  "Review the prerequisites and version notes for the Mac edition before choosing a workspace.",
  "Compare which parts of the setup depend on your operating system and which are shared.",
  "Define the task and permissions you intend to grant before choosing an editor.",
  "Check whether changing membership affects the price of a ¥100 order in the sample shop.",
  "Learn how the reference distinguishes a command name, its input and a result.",
  "Separate observations from assumptions in your notes. Keep an example that could disprove your interpretation.",
  "Recognize the roles of application code, the desktop shell and packaged resources.",
  "Describe the visible behavior of a page you own. Distinguish a browser observation from a claim about a server.",
  "Compare the terms used for compiled applications, their platforms and their documented versions.",
  "Explain how a calculator interprets a percentage in different arithmetic expressions.",
  "Describe a rule in the worked example using an initial state, a change and an expected outcome.",
  "Compare the app name, platform and version information in a sample package description.",
  "Understand how a .NET application depends on its runtime and distribution format.",
  "Identify the differences between language names, runtime environments and file formats.",
  "Use a fictional dataset to distinguish a table, a record and the meaning of a field.",
  "Label which parts of a sample network diagram are observed and which are inferred.",
  "Write a question that allows an uncertain answer. Ask what evidence would change the conclusion.",
  "Turn a small behavior you own into a fresh specification with an example and an acceptance check.",
  "Record your expected result, the actual message and the last change that preceded the problem.",
  "Compare the version notes and document the settings you need to preserve before maintenance.",
  "Review ownership, permissions and privacy before deciding whether to proceed.",
  "Prepare a short example that explains the question without distributing anyone else’s files.",
  "Plan a small independent study with a question, an observation log and a clear stopping point.",
  "See how an example desktop project groups application files, resources and documentation.",
  "Distinguish a documented build detail from an assumption about a programming language.",
  "Compare the compatibility information published for a sample GPU workload.",
  "Compare model format, dimensions and documented intended use in a sample model description.",
  "Learn how a Unity project describes the relationship between its build and associated metadata.",
  "Identify how an example Godot project describes packaged resources and dependencies.",
  "Read an example interface description and distinguish what a component accepts from what it returns.",
  "Review terminology for a fictional offline example and the limits of a structural description.",
  "Define what is within the agreed scope of a device study and what should remain private.",
  "Record the stated build origin and supported platforms for a sample Flutter application.",
  "Review how an inventory records the provenance, version and permitted use of a sample file.",
  "Identify private details that should be left out of shared diagnostic notes.",
  "Distinguish Python source, runtime dependencies and a packaged desktop application.",
  "Design a small comparison that changes one input at a time and records the expected observation."
];
function renderChapters(){const q=$('chapter-search').value.trim().toLowerCase();const list=data.chapters.filter(x=>(activeCat==='全部'||x.category===activeCat)&&[x.id,x.title,labelFor(x.title),en()?chapterTasks[Number(x.id)-1]:'',x.goal,x.warning,...x.steps].join(' ').toLowerCase().includes(q));$('chapter-count').textContent=en()?list.length+' / '+data.chapters.length+' lessons':`已展示 ${list.length} / ${data.chapters.length} 章`;const grid=$('chapter-grid');grid.replaceChildren(...list.map(c=>{const a=article(labelFor(c.title),'CH '+c.id+' / '+labelFor(c.category),en()?(chapterTasks[Number(c.id)-1]||c.goal):c.goal);a.href='pages/'+c.url.replace(/\.md$/,'.html');return a;}));if(!list.length)grid.append(el('p',(en()?'Try another keyword or category.':'没有符合条件的章节，请调整搜索或分类。')));}
$('chapter-search').addEventListener('input',renderChapters);
function renderCases(){const root=$('case-grid');root.replaceChildren(...data.cases.map(c=>{const a=el('article',undefined,'case-card'),top=el('div',undefined,'case-top');top.append(el('span','CASE '+c.id),el('span',c.evidence));a.append(top,el('h3',labelFor(c.title)),el('p',c.description),el('span',c.status,'case-status'));const link=el('a',(en()?'Read case in Chinese ↗':'查看实验说明与证据 ↗'));link.href=c.url.startsWith('http')?c.url:'pages/'+c.url.replace(/\.md$/,'.html');if(c.url.startsWith('http')){link.target='_blank';link.rel='noopener noreferrer';}a.append(link);return a;}));}
function renderCapabilities(){const selector=$('capability-filter');const categories=['全部',...new Set(data.capabilities.map(x=>x.category))];selector.replaceChildren(...categories.map(cat=>{const o=el('option',labelFor(cat));o.value=cat;return o;}));const root=$('capability-grid');function draw(){const filtered=data.capabilities.filter(x=>selector.value==='全部'||x.category===selector.value);$('capability-count').textContent=filtered.length+' / '+data.capabilities.length+(en()?' capabilities':' 类官方功能');root.replaceChildren(...filtered.map(c=>{const item=el('article',undefined,'capability-card');item.append(el('span',labelFor(c.category),'meta'),el('h3',labelFor(c.title)),el('p','前提：'+c.requires),el('p','边界：'+c.scope),el('small',c.evidence+' · '+c.validated));const links=el('div',undefined,'capability-links');const doc=el('a',(en()?'View chapter →':'查看专题 →'));doc.href='pages/'+c.guide.replace(/\.md$/,'.html');const official=el('a',(en()?'Upstream docs ↗':'官方说明 ↗'));official.href=c.source;official.target='_blank';official.rel='noopener noreferrer';links.append(doc,official);item.append(links);return item;}));}selector.onchange=draw;draw();}
function renderPrompts(){const q=$('prompt-search').value.trim().toLowerCase();const items=data.prompts.filter(p=>(p.title+' '+p.body).toLowerCase().includes(q));$('prompt-count').textContent=en()?items.length+' / '+data.prompts.length+' prompts':`${items.length} / ${data.prompts.length} 条`;const root=$('prompt-grid');root.replaceChildren(...items.map(p=>{const a=el('article',undefined,'prompt-card');a.append(el('span','PROMPT / '+n2(p.id)),el('h3',p.title),el('pre',p.body));const body=a.querySelector('pre');body.tabIndex=0;body.lang='zh-CN';body.setAttribute('role','region');body.setAttribute('aria-label',p.title);const b=el('button',(en()?'Copy original prompt ↗':'一键复制完整指令 ↗'));b.type='button';b.addEventListener('click',()=>copy(p.body,(en()?'Prompt copied':'指令已复制')));a.append(b);return a;}));if(!items.length)root.append(el('p',(en()?'No matching prompts.':'没有匹配的提示词。')));}
$('prompt-search').addEventListener('input',renderPrompts);
function updateSafety(){const n=data.checks.filter((s,i)=>savedCheck[i]).length;$('safety-score').textContent=n+' / '+data.checks.length;$('safety-fill').style.width=(n/data.checks.length*100)+'%';}
function renderSafety(){const root=$('safety-list');root.replaceChildren(...data.checks.map((s,i)=>{const label=el('label');const cb=el('input');cb.type='checkbox';cb.checked=Boolean(savedCheck[i]);cb.addEventListener('change',()=>{savedCheck[i]=cb.checked;localSave('rea-safety-v4',savedCheck);updateSafety();});label.append(cb,el('span',s));return label;}));updateSafety();}
$('safety-reset').addEventListener('click',()=>{if(!confirm((en()?'Clear the local review checklist?':'清空本地安全检查进度？')))return;savedCheck={};localSave('rea-safety-v4',savedCheck);renderSafety();});
function updatePlan(){const n=data.tasks.filter((s,i)=>savedPlan[i]).length;$('plan-count').textContent=n+' / '+data.tasks.length;$('plan-fill').style.width=(n/data.tasks.length*100)+'%';}
function renderPlan(){const root=$('plan-grid');root.replaceChildren(...data.tasks.map((s,i)=>{const label=el('label',undefined,'plan-item');const cb=el('input');cb.type='checkbox';cb.checked=Boolean(savedPlan[i]);cb.addEventListener('change',()=>{savedPlan[i]=cb.checked;localSave('rea-plan-v4',savedPlan);updatePlan();});const copy=el('span');copy.append(el('b','DAY '+n2(i+1)),el('span',s));label.append(cb,copy);return label;}));updatePlan();}
$('plan-reset').addEventListener('click',()=>{if(!confirm((en()?'Clear the local 30-day plan?':'清空本地30天进度？')))return;savedPlan={};localSave('rea-plan-v4',savedPlan);renderPlan();});
$('plan-export').addEventListener('click',()=>{const content=['REA 逆向万物 30 天行动清单','日期 '+new Date().toLocaleString('zh-CN'),'','仅用于合法授权和个人学习',...data.tasks.map((s,i)=>(savedPlan[i]?'[x] ':'[ ] ')+n2(i+1)+' '+s)].join('\n');const b=new Blob([content],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(b);const a=el('a');a.href=url;a.download='REA-30天学习打卡.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),700);notify((en()?'Plan exported':'清单已导出'));});
const libraryControls=['chapter-search','prompt-search','capability-filter','safety-reset','plan-reset','plan-export'].map($);
const librarySections=['chapter-grid','case-grid','capability-grid','prompt-grid','safety-list','plan-grid'].map($);
let state='idle';
function libraryStatus(next){
  state=next;
  for(const element of libraryControls)element.disabled=next!=='ready';
  for(const section of librarySections)section.setAttribute('aria-busy',String(next==='loading'));
  if(next==='ready')return;
  const count=$('chapter-count'),grid=$('chapter-grid');
  const message=next==='loading'?(en()?'Loading lessons and examples…':'正在加载课程和案例…'):
    (en()?'The lesson library could not load.':'课程资料未能加载。');
  count.textContent=message;
  if(next==='loading'){
    grid.replaceChildren();
    return;
  }
  const panel=el('div',undefined,'load-error');
  const note=el('p', en()?'Retry to load the lessons, examples and study plan. Your saved progress stays on this device.':'请重试以载入课程、案例与学习计划。已保存的进度仍在本机。');
  const retry=el('button',en()?'Retry loading':'重新加载');
  retry.type='button';retry.dataset.retry='';
  retry.addEventListener('click',()=>init(true));
  panel.append(note,retry);
  grid.replaceChildren(panel);
}
async function init(retrying=false){
  if(state==='loading')return;
  libraryStatus('loading');
  try{
    let incoming=window.REA_GUIDE_DATA;
    if(!incoming){
      const response=await fetch('data/content.json',{cache:'no-cache'});
      if(!response.ok)throw Error('Library unavailable');
      incoming=await response.json();
    }
    if(!['chapters','prompts','cases','capabilities','tasks','checks'].every(k=>Array.isArray(incoming?.[k])))throw Error('Incomplete library');
    data=incoming;
    savedCheck=localRead('rea-safety-v4');savedPlan=localRead('rea-plan-v4');
    showFilters();renderChapters();renderCases();renderCapabilities();renderPrompts();renderSafety();renderPlan();
    libraryStatus('ready');
    if(retrying)$('chapter-search').focus({preventScroll:true});
  }catch{
    data=undefined;
    libraryStatus('failed');
    if(retrying)$('chapter-grid').querySelector('[data-retry]').focus({preventScroll:true});
  }
}
document.addEventListener('guide-language',()=>{
 if(!data){libraryStatus(state);return;}
 const category=$('capability-filter').value;
 showFilters();renderChapters();renderCases();renderCapabilities();renderPrompts();
 $('capability-filter').value=category;$('capability-filter').dispatchEvent(new Event('change'));
});
init();
})();
