(()=>{'use strict';let timeout;function toast(message){const x=document.getElementById('toast');if(!x)return;x.textContent=message;x.classList.add('show');clearTimeout(timeout);timeout=setTimeout(()=>x.classList.remove('show'),2500);}async function copy(){try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText('AIPMAndy');else{const box=document.createElement('textarea');box.value='AIPMAndy';box.style.position='fixed';box.style.opacity='0';document.body.appendChild(box);box.select();if(!document.execCommand('copy'))throw new Error('clipboard');box.remove();}toast('微信号 AIPMAndy 已复制');}catch(_){window.prompt('请手动复制：','AIPMAndy');}}document.querySelectorAll('[data-wechat]').forEach(b=>b.addEventListener('click',copy));})();

// Reading companion
// Bilingual reading guide. Keep the original article, citations and downloads intact.
(() => {
  'use strict';
  const $ = (sel, scope=document) => scope.querySelector(sel);
  const all = (sel, scope=document) => Array.from(scope.querySelectorAll(sel));
  const main = $('main');
  if (!main || $('.front') || $('.reading-tools')) return;
  const records = {
  "START-HERE": [
    "Start with the teaching example",
    "Choose an observable rule in the fictional shop. Write your prediction, compare two inputs and keep a record of what changed. Save unresolved questions separately.",
    "cases/01-case.html",
    "Open the first case"
  ],
  "01-case": [
    "Does every ¥100 order get 10% off?",
    "A member pays ¥99.99 on a ¥99.99 order and ¥90 on a ¥100 order. Without membership the same ¥100 order costs ¥100. Record the two conditions separately. These examples describe the included teaching app only.",
    "../../index.html#main",
    "Try the shop example"
  ],
  "INSTALL-MAC": [
    "Mac setup reference",
    "The Chinese source lists prerequisites and version checks. You can explore the sample pricing rule in your browser without installing software.",
    "../cases/01-case.html",
    "Start with the browser example"
  ],
  "SAFETY": [
    "Scope and privacy",
    "Use the supplied fictional examples. Keep private records, credentials and unrelated material out of your notes. Check permission before considering another project.",
    "../START-HERE.html",
    "Back to the learning path"
  ],
  "01-intro": [
    "REA and its limits",
    "Start with a question about the included shopping example. Record the expected price before you try a value. Compare what you see with what the rule predicts and note what remains untested.",
    "../cases/01-case.html",
    "Try the discount example"
  ],
  "02-install-mac": [
    "Mac setup",
    "Review the prerequisites and version notes for the Mac edition before choosing a workspace.",
    "",
    ""
  ],
  "03-install-cross-platform": [
    "Windows and Linux",
    "Compare which parts of the setup depend on your operating system and which are shared.",
    "",
    ""
  ],
  "04-agents": [
    "Editor integrations",
    "Define the task and permissions you intend to grant before choosing an editor.",
    "",
    ""
  ],
  "05-first-lab": [
    "A short first exercise",
    "Use the fictional shop on the home page. Compare ¥99.99 and ¥100 with membership selected, then repeat ¥100 without membership. Explain which condition changed the price.",
    "../cases/01-case.html",
    "Read the worked example"
  ],
  "06-cli": [
    "Command reference",
    "Learn how the reference distinguishes a command name, its input and a result.",
    "",
    ""
  ],
  "07-evidence": [
    "Evidence trail",
    "Write down your input, expected price, observed price and a possible alternative explanation. Keep observations separate from the rule you infer.",
    "../cases/01-case.html",
    "Review the example"
  ],
  "08-javascript-electron": [
    "JavaScript and Electron",
    "Recognize the roles of application code, the desktop shell and packaged resources.",
    "",
    ""
  ],
  "09-website": [
    "Web observations",
    "Describe the visible behavior of a page you own. Distinguish a browser observation from a claim about a server.",
    "",
    ""
  ],
  "10-native": [
    "Native software",
    "Compare the terms used for compiled applications, their platforms and their documented versions.",
    "",
    ""
  ],
  "11-calculator": [
    "Calculator percentages",
    "Explain how a calculator interprets a percentage in different arithmetic expressions.",
    "",
    ""
  ],
  "12-dinosaur": [
    "Game speed rules",
    "Describe a rule in the worked example using an initial state, a change and an expected outcome.",
    "",
    ""
  ],
  "13-android": [
    "Android packages",
    "Compare the app name, platform and version information in a sample package description.",
    "",
    ""
  ],
  "14-dotnet": [
    ".NET programs",
    "Understand how a .NET application depends on its runtime and distribution format.",
    "",
    ""
  ],
  "15-formats": [
    "Go, Rust, WASM and ELF",
    "Identify the differences between language names, runtime environments and file formats.",
    "",
    ""
  ],
  "16-sqlite": [
    "Local data",
    "Use a fictional dataset to distinguish a table, a record and the meaning of a field.",
    "",
    ""
  ],
  "17-captures": [
    "Network behavior",
    "Label which parts of a sample network diagram are observed and which are inferred.",
    "",
    ""
  ],
  "18-prompts": [
    "Prompts and counterexamples",
    "Write a question that allows an uncertain answer. Ask what evidence would change the conclusion.",
    "",
    ""
  ],
  "19-rebuild": [
    "Independent rebuilding",
    "Turn a small behavior you own into a fresh specification with an example and an acceptance check.",
    "",
    ""
  ],
  "20-troubleshoot": [
    "Setup issues",
    "Record your expected result, the actual message and the last change that preceded the problem.",
    "",
    ""
  ],
  "21-maintenance": [
    "Updates and removal",
    "Compare the version notes and document the settings you need to preserve before maintenance.",
    "",
    ""
  ],
  "22-legal": [
    "Licensing and privacy",
    "Review ownership, permissions and privacy before deciding whether to proceed.",
    "",
    ""
  ],
  "23-contribute": [
    "Sharing evidence",
    "Prepare a short example that explains the question without distributing anyone else’s files.",
    "",
    ""
  ],
  "24-indie-workflow": [
    "Solo workflow",
    "Plan a small independent study with a question, an observation log and a clear stopping point.",
    "",
    ""
  ],
  "25--": [
    "Desktop directory layout",
    "See how an example desktop project groups application files, resources and documentation.",
    "",
    ""
  ],
  "26-go-rust-": [
    "Build metadata",
    "Distinguish a documented build detail from an assumption about a programming language.",
    "",
    ""
  ],
  "27-gpu-code-objects": [
    "GPU compatibility",
    "Compare the compatibility information published for a sample GPU workload.",
    "",
    ""
  ],
  "28-gguf-safetensors": [
    "Model file formats",
    "Compare model format, dimensions and documented intended use in a sample model description.",
    "",
    ""
  ],
  "29-il2cpp-metadata": [
    "Unity metadata",
    "Learn how a Unity project describes the relationship between its build and associated metadata.",
    "",
    ""
  ],
  "30-godot-pck": [
    "Godot resources",
    "Identify how an example Godot project describes packaged resources and dependencies.",
    "",
    ""
  ],
  "31-wasm-artifact": [
    "WASM interfaces",
    "Read an example interface description and distinguish what a component accepts from what it returns.",
    "",
    ""
  ],
  "32-offline-evm": [
    "EVM structures",
    "Review terminology for a fictional offline example and the limits of a structural description.",
    "",
    ""
  ],
  "33-android-devices": [
    "Android device scope",
    "Define what is within the agreed scope of a device study and what should remain private.",
    "",
    ""
  ],
  "34-flutter-metadata": [
    "Flutter build provenance",
    "Record the stated build origin and supported platforms for a sample Flutter application.",
    "",
    ""
  ],
  "35-firmware": [
    "Firmware inventory",
    "Review how an inventory records the provenance, version and permitted use of a sample file.",
    "",
    ""
  ],
  "36-saved-captures": [
    "Trace and crash records",
    "Identify private details that should be left out of shared diagnostic notes.",
    "",
    ""
  ],
  "37-pyinstaller": [
    "PyInstaller packaging",
    "Distinguish Python source, runtime dependencies and a packaged desktop application.",
    "",
    ""
  ],
  "38-process-behavior": [
    "Controlled experiments",
    "Design a small comparison that changes one input at a time and records the expected observation.",
    "",
    ""
  ]
};
  const labels = {
  "跳到正文": "Skip to content",
  "跳转到正文": "Skip to content",
  "主导航": "Navigation",
  "主要导航": "Navigation",
  "菜单": "Menu",
  "目录": "Menu",
  "首页": "Home",
  "个人官网": "Personal site",
  "公司官网": "Company site",
  "搜索": "Search",
  "清空筛选": "Clear filters",
  "全部类型": "All types",
  "核验来源": "Sources",
  "验证记录": "Verification notes",
  "复制微信号": "Copy WeChat ID",
  "微信 AIPMAndy": "WeChat AIPMAndy",
  "可编辑模板": "Editable templates",
  "下载 PDF ↗": "PDF ↗",
  "下载 PDF ↓": "PDF ↓",
  "下载": "Download",
  "打开章节导航": "Browse chapters",
  "章节导航": "Chapters",
  "阅读目录": "Contents",
  "复制": "Copy",
  "上一步": "Previous",
  "下一步": "Next",
  "标记已读": "Mark as read",
  "已读 · 取消标记": "Mark as unread",
  "已读": "Read",
  "下载可编辑源文件": "Download editable source",
  "搜索关键词": "Search terms",
  "示例": "Example",
  "完整中文阅读版 · V5": "Chinese edition · V5",
  "网站首页": "Home",
  "64 条指令": "64 prompts",
  "官方能力": "Scope",
  "安全": "Safety",
  "作者官网 ↗": "Author site ↗",
  "完整内容可读 · 保留上游来源 · 明确标记未实测能力": "Chinese originals with references and verification notes",
  "38 章完整目录": "All 38 chapters",
  "← 返回目录": "← All lessons",
  "查看 Markdown 原文 ↗": "Original Markdown ↗",
  "返回首页": "Home",
  "官方来源": "Primary sources",
  "安全与许可": "Safety and permissions",
  "前置条件": "Prerequisites",
  "跟着做": "Walkthrough",
  "验收清单": "Checklist",
  "延伸阅读": "Further reading",
  "实验记录模板": "Observation log",
  "微信 AIPMAndy · 复制": "Copy WeChat AIPMAndy",
  "我的官网 ↗": "My site ↗",
  "可复制的 Agent 指令": "Example prompt",
  "红队审核": "Review"
};
  const siteKey = 'rea-guide-cn';
  const file = location.pathname.split('/').pop().replace(/\.html$/, '');
  const note = records[file];
  const back = $('header a[href*="index.html"]');
  const base = back ? back.getAttribute('href').split('#')[0] : 'index.html';
  const target = '#chapters';
  const languageKey = siteKey + ':locale';
  const shared = new URLSearchParams(location.search).get('lang');
  let preference;
  try { preference = sessionStorage.getItem(languageKey+':visit') || localStorage.getItem(languageKey); } catch {}
  let english = (['en','zh'].includes(shared) ? shared : preference || (/^zh/i.test(navigator.language)?'zh':'en')) === 'en';
  function node(tag, cls, text) {
    const e=document.createElement(tag);
    if (cls) e.className=cls;
    if (text) e.textContent=text;
    return e;
  }
  const words=[], attrs=[];
  // The brand name, byline and filter text already supply the visible control names.
  for(const el of all('header a.brand[aria-label],header a.wordmark[aria-label],button#filter-reset[aria-label]')){
    if (el.textContent.trim()) el.removeAttribute('aria-label');
  }
  const edit = (n, text) => { if (n && text && n.data.trim()!==text) words.push([n,n.data,n.data.replace(n.data.trim(),()=>text)]); };
  const translated = new Map();
  const save = (n,text) => {if (n) translated.set(n,text);};
  const firstText = el => el && Array.from(el.childNodes).find(n=>n.nodeType===3 && n.data.trim());
  function collect(scope) {
    const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n=walk.currentNode, label=n.data.trim();
      if(!label || n.parentElement.closest('script,style,code,pre,.reading-tools,[data-source-text]'))continue;
      if(n.parentElement.closest('article.prose,.reading-main .prose,article.article,article.reader') &&
         !n.parentElement.closest('nav,summary,.page-tools,.mobile-contents,.mobile-chapters,.chapter-nav,.page-links,.reader-next,button,label,select,.audit-controls'))continue;
      if(Object.hasOwn(labels,label)) save(n,labels[label]);
    }
  }
  collect(document.body);
  for(const el of all('[placeholder],[aria-label],button[title],a[title]')){
    for (const key of ['aria-label','placeholder','title']) {
      const zh=el.getAttribute(key);
      if (zh && Object.hasOwn(labels,zh)) attrs.push([el,key,zh,labels[zh]]);
    }
  }
  const chapterLinks = 'aside a,.mobile-chapters a,.mobile-contents a,.chapter-nav a,.chapter-list a,.pager a,.page-links a,.chapter-pagination a,.reader-next a';
  for (const link of all(chapterLinks)){
    if(!link.hasAttribute('href') || link.origin!==location.origin)continue;
    const slug=link.pathname.split('/').pop().replace(/\.html$/, '');
    const title=records[slug]?.[0];
    if(!title)continue;
    const n=firstText($('strong',link)||link);
    if(!n)continue;
    const num=n.data.trim().match(/^\d{2}/)?.[0];
    const marker=n.data.includes('←')?'← ':'';
    save(n,marker+(num?num+' · ':'')+title+(n.data.includes('→')?' →':''));
  }
  const extra = [];
  function summary(title,action,href,cta) {
    const card=node('section','reading-task');
    card.lang='en';
    card.append(node('div','reading-title',title), node('p','',action));
    if(href && cta){
      const next=node('a','reading-next',cta+' →');
      next.setAttribute('href',href);card.append(next);
    }
    return card;
  }
  const home = node('a','reading-home');
  home.setAttribute('href',base+target);
  const tools=node('div','reading-tools');
  const bar=node('div','reading-bar');
  const language=node('button','reading-switch');
  language.type='button';
  bar.append(home,language);
  const source=node('span','reading-source','Full text in Chinese. The original Markdown is linked below.');
  source.lang='en';
  const intro=note && !file.startsWith('stage-') && summary(...note);
  tools.append(bar);
  if(intro)tools.append(intro);
  tools.append(source);
  const parent=main;
  parent.prepend(tools);
  for (const article of all('article.prose,.reading-main .prose,.article,#reading,.prose .content')) article.lang='zh-CN';

  if(note)save(firstText($('.reading-banner h1')),note[0]);
  for(const box of all('.task-list-item>input[type=checkbox]')){
    const instruction=box.parentElement.textContent.trim();
    if(instruction)box.setAttribute('aria-label',instruction);
  }
  for(const [n,text] of translated)edit(n,text);
  const show=()=>{
    tools.lang=english?'en':'zh-CN';
    home.textContent=english?'← All lessons':'← 返回章节目录';
    language.lang=english?'zh-CN':'en';
    language.textContent=english?'中文':'EN · English';
    source.hidden=!english || !source.textContent;
    if(intro)intro.hidden=!english;
    for(const [n,zh,en] of words) {
      n.data=english?en:zh;
    }
    for(const [el,key,zh,en] of attrs)el.setAttribute(key,english?en:zh);
    for(const part of extra)part(english);
    for(const el of all('header,aside,nav,.mobile-chapters,.mobile-contents,.step,.page-heading,.page-head,.chapter-list,.reading-top,.reading-tools,.mobile-cta,.reader-next,.reading-banner,form:not([method="dialog"])'))el.lang=english?'en':'zh-CN';
    for(const el of all('a[download],a[href$=".pdf"],a[href$=".zip"],a[href$=".xlsx"],a[href$=".csv"],a[href$=".md"]')){
      if(!el.href || el.origin!==location.origin || el.classList.contains('reading-next') || el.closest('header') && el.textContent.includes('PDF') && !el.hasAttribute('download')) continue;
      const hint=$('.file-language',el);
      if(hint){hint.hidden=!english;continue;}
      const ext=el.pathname.toLowerCase();
      if(!/\.(pdf|zip|xlsx|csv|md)$/.test(ext)) continue;
      const info=node('span','file-language', /resume-en\.md/.test(ext)?'English':/source|src\.zip/.test(ext)?'Code + Chinese docs':/\.zip/.test(ext)?'Includes Chinese files':'Chinese');
      info.lang='en';info.hidden=!english;
      el.append(info);
    }
  };
  language.addEventListener('click',()=>{
    english=!english;
    try {
      localStorage.setItem(languageKey, english?'en':'zh');
      sessionStorage.setItem(languageKey+':visit',english?'en':'zh');
    } catch {}
    if(shared){
      const url=new URL(location.href);url.searchParams.delete('lang');history.replaceState(history.state,'',url);
    }
    show();
  });
  show();
})();
