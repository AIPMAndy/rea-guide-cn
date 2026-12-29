(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const bar = $('#deskbar'), drawer = $('.drawer'), nav = $('#deskbar nav');
  const locale = $('[data-locale]'), key = 'rea-guide-cn:locale';
  const params = new URLSearchParams(location.search);
  let pref;
  try { pref = sessionStorage.getItem(key+':visit') || localStorage.getItem(key); } catch {}
  let en = (['zh','en'].includes(params.get('lang')) ? params.get('lang') :
    pref || (/^zh/i.test(navigator.language) ? 'zh' : 'en')) === 'en';
  const t = (zh,english) => en ? english : zh;
  const lexicon = {
  "跳转到内容": "Skip to content",
  "主导航": "Navigation",
  "菜单": "Menu",
  "第一次用 REA，": "New to REA?",
  "先做这五步。": "Start with five checks.",
  "先用自己拥有源码的样例验证安装与分析能力，避免一上来就面对许可、环境与证据混杂的问题。": "Use an example you own so that source, permissions and evidence are easy to review.",
  "核对 Node": "Check Node",
  "核对当前发行版：上游源码要求 Node 22.23.4+、24.22.1+ 或 26.12.1+；以安装包为准。": "Compare your version with the requirements in the current upstream package.",
  "审阅安装": "Review installation",
  "使用上游官方 npm 包，先看 setup 的文件变更计划。": "Read the proposed changes before approving them.",
  "接入 Codex": "Connect Codex",
  "选定所需 Agent，审批变更后重启，检查 MCP 工具。": "Check the selected agent and available tools after setup.",
  "运行自己的样例": "Run your example",
  "项目自带折扣计算 Mini App，无账号、无私密程序。": "Use the included discount example. It needs no account or private code.",
  "用证据说话": "Compare evidence",
  "比较源码、REA 返回结果与单测，无法核实的内容写未验证。": "Check claims against source and tests. Label anything you cannot verify.",
  "复制安装命令 ↗": "Copy command ↗",
  "注意：命令会使用 npm 网络来源，安装前必须查看 REA 官方安装说明及变更计划。": "This command uses an npm network source. Review the official project and proposed changes before installing.",
  "查看 Mac 完整安装指南 ↗": "Mac setup guide ↗",
  "名称容易搞错：": "Project name",
  "REA = Reverse Engineer Anything。官方上游是": "REA means Reverse Engineer Anything.",
  "，这份教程是独立整理，非官方插件，也不包含破解或未授权逆向内容。": ". This independent guide covers authorized use only.",
  "38 章系统课程，": "38 lessons,",
  "从安装走到实战。": "from setup to practice.",
  "每章都有前提、操作步骤、可复制任务书、反方质疑与验收清单。支持分类和关键字检索。": "Browse by topic or search the Chinese chapters. Each includes prerequisites, review questions and a checklist.",
  "教程分类": "Chapter categories",
  "搜索教程": "Search chapters",
  "搜索安装、Codex、Electron、Ghidra…": "Search Codex or Electron…",
  "点击章节进入完整阅读页，支持表格与任务清单；Markdown 原文供开源贡献。": "Open a lesson for the full article, tables and checklist.",
  "逆向最危险的地方，": "A plausible guess",
  "是猜得像真的。": "still needs evidence.",
  "REA 提供静态/动态线索。只有把函数位置、调用引用、实验行为和反证串起来，结论才具备可复核性。": "Compare source locations, observations and repeatable tests before treating an inference as a fact.",
  "事实依据与来源分级 ↗": "Sources and evidence levels ↗",
  "直接证据": "Direct evidence",
  "文件路径 / 地址 / 实际输出": "Source locations and observed outputs",
  "可检验假设": "Testable hypothesis",
  "清晰标注推断，不偷换事实": "Label inferences explicitly",
  "主动寻找反证": "Counterexamples",
  "版本差异 / 极端输入 / 分支": "Check versions, boundaries and branches",
  "原创独立实现": "Independent implementation",
  "可执行测试 / 许可边界": "Tests and licensing",
  "12 个案例，": "12 cases,",
  "真假状态分开写。": "with evidence labels.",
  "自带可以真实执行的原创 JS 样例，官方演示和等待复现的实验方案单独标注，不把演示材料冒充个人实测。": "The original JavaScript sample runs locally. Other examples are labeled by verification status.",
  "28 类官方能力，": "28 capability groups.",
  "当前版本必须再核验。": "Check your version.",
  "依据 REA 上游官方的最新功能表整理。类别覆盖不等于 npm 发行版已支持，更不等于这套教程亲自跑通。": "These descriptions come from upstream materials. Availability varies by release and installation.",
  "能力分类": "Category",
  "筛选 REA 官方能力": "Filter capabilities",
  "全部能力": "All capabilities",
  "证据声明：": "Evidence key",
  "O = 官方上游描述；T-REA = 本地真实运行 REA 并保留 Evidence。本页列出的能力目前都处于 O，读者须用本机当前版本复核。": "O denotes upstream documentation. Other labels distinguish local observations and unverified examples.",
  "阅读证据规范 ↗": "Evidence definitions ↗",
  "64 条完整指令，": "64 prompts",
  "给 Coding Agent 即用。": "for coding assistants.",
  "全部默认限定授权、范围、证据和审批。复制后替换目标路径与业务问题即可。": "Chinese practice materials for authorized projects. Review scope and permissions before use.",
  "搜索提示词": "Search prompts",
  "搜索函数、版本、安装、反证、Electron…": "Search terms or tools…",
  "你以为装好了，": "Before you start,",
  "红队还要问 12 次。": "review 12 questions.",
  "一份将技术、版权、隐私、许可、证据真实性统一考虑的安全检查表。勾选结果只存于本地。": "Check technical scope, copyright, privacy, licensing and evidence. Progress stays on this device.",
  "自检完成不意味着已经获得逆向授权，也不代表 REA 所有 provider 均可用。": "Completing a checklist does not confer authorization or verify every capability.",
  "安全与合法使用完整指南 ↗": "Responsible use guide ↗",
  "重置本地勾选": "Clear local checks",
  "30 天，留下自己的": "Build a reproducible",
  "可复现作品。": "project in 30 days.",
  "每天一项最小任务，形成个人 Evidence 台账、源文件证据和一个原创功能重建。进度本地存储，可导出。": "One small task each day, with a record of your work and supporting evidence.",
  "导出打卡清单 ↓": "Export progress ↓",
  "重置": "Reset",
  "开源给所有人，": "An open guide.",
  "方法也欢迎挑战。": "Feedback welcome.",
  "我是 AI酋长Andy，曾做 AI 产品与创业公司管理。这份 REA 教程会优先维护能复现、有来源、能交付的方法。欢迎提交真实报错、改进提议和经授权的实验记录。": "Andy works in AI products and startups. This guide separates observed results from assumptions.",
  "非 REA 官方出品；不提供逆向破解、盗版授权或未经许可分析服务。": "Independent project for lawful, authorized study only.",
  "微信 AIPMAndy": "WeChat AIPMAndy",
  "一键复制微信号 ↗": "Copy WeChat ID ↗",
  "我的官网 metaver.vip ↗": "Personal site · metaver.vip ↗",
  "AI 咨询与成长陪跑 ↗": "Coaching ↗",
  "本指南 GitHub 开源仓库 ↗": "GitHub repository ↗",
  "REA 官方源代码 ↗": "Upstream project ↗",
  "2026 · AI酋长Andy · 独立中文开源实践手册": "2026 · Andy · Independent Chinese field guide",
  "证据来源": "Sources",
  "安全边界": "Scope",
  "红队审核": "Review",
  "作者官网": "Personal site",
  "本项目只提供合法授权环境下的教学指引；所有第三方软件、商标、许可证归原所有人。REA 的当前可用功能取决于你实际安装的版本和平台。": "For authorized educational use only. Third-party software and content remain subject to their own licenses.",
  "快捷联系方式": "Contact shortcuts",
  "微信 AIPMAndy · 复制": "Copy WeChat AIPMAndy",
  "作者官网 ↗": "Personal site ↗"
};
  const title = document.title;
  const fileLabels = {
  "Read PDF": "Chinese PDF"
};
  const texts = [], attrs = [];
  const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const node = walker.currentNode, el = node.parentElement, cn = node.data.trim();
    if(!cn || el.closest('script,style,[data-source-text]')) continue;
    const label = el.dataset.en || lexicon[cn];
    const value = Object.hasOwn(fileLabels,label) ? fileLabels[label] : label;
    if(value) texts.push([node,node.data,node.data.replace(cn,()=>value)]);
  }
  for(const el of all('[aria-label],[placeholder],[title]')){
    for(const name of ['aria-label','placeholder','title']){
      const cn = el.getAttribute(name);
      if(cn && lexicon[cn]) attrs.push([el,name,cn,lexicon[cn]]);
    }
  }
  function translate(){
    document.documentElement.lang = t('zh-CN','en');
    try { sessionStorage.setItem(key+':visit', t('zh','en')); } catch {}
    if($('.front')) document.title=t(title,'REA Lab · Andy');
    for(const [node,zh,english] of texts) node.data=t(zh,english);
    for(const [el,name,zh,english] of attrs) el.setAttribute(name,t(zh,english));
    locale.textContent=t('EN','中文');
    locale.lang=t('en','zh-CN');
    locale.setAttribute('aria-label',t('EN · English','中文'));
    nav.setAttribute('aria-label',t('主导航','Navigation'));
    drawer.setAttribute('aria-label',nav.classList.contains('shown')?t('关闭菜单','Close menu'):t('菜单','Menu'));
    for(const el of all('.wechat[data-id]')) el.setAttribute('aria-label',t('微信 AIPMAndy，点击复制','WeChat AIPMAndy, copy ID'));
    document.dispatchEvent(new Event('guide-language'));
  }
  function toggle(open){
    nav.classList.toggle('shown',open);
    drawer.setAttribute('aria-expanded',String(open));
    drawer.setAttribute('aria-label',open?t('关闭菜单','Close menu'):t('菜单','Menu'));
    drawer.querySelector('path').setAttribute('d',open?'M3 3L17 17M17 3L3 17':'M1 6h18M1 14h18');
  }
  // Keep the drawer and its links adjacent in the keyboard order on small screens.
  const smallScreen=matchMedia('(max-width:1080px)');
  const controls=drawer.parentElement;
  function menuPosition(){
    const inMenu=nav.contains(document.activeElement);
    if(smallScreen.matches) controls.after(nav);
    else controls.before(nav);
    toggle(false);
    if(inMenu)(smallScreen.matches ? drawer : nav.querySelector('a')).focus();
  }
  smallScreen.addEventListener('change',menuPosition);
  menuPosition();
  drawer.addEventListener('click',()=>toggle(!nav.classList.contains('shown')));
  nav.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('shown')){toggle(false);drawer.focus();}
  });
  for(const evt of ['focusin','pointerdown']) document.addEventListener(evt,e=>{
    if(!bar.contains(e.target)) toggle(false);
  });
  locale.addEventListener('click',()=>{
    en=!en;
    try { localStorage.setItem(key,t('zh','en')); } catch {}
    if(params.has('lang')){
      const url=new URL(location.href);
      url.searchParams.delete('lang');
      try { history.replaceState(null,'',url); } catch {}
    }
    translate();
  });
  let timeout;
  async function copy(value,message){
    try {
      await navigator.clipboard.writeText(value);
      const line=$('#notice-line');
      line.textContent=message;
      clearTimeout(timeout);
      timeout=setTimeout(()=>{line.textContent='';},2700);
    } catch {
      const modal=$('#manual'), input=modal.querySelector('input');
      modal.querySelector('span').textContent=t('请长按或选中后手动复制','Select the text and copy it manually');
      input.value=value;
      modal.showModal(); input.focus(); input.select();
    }
  }
  for(const btn of all('[data-id]')) btn.addEventListener('click',()=>copy('AIPMAndy',t('已复制微信号 AIPMAndy','Copied WeChat ID AIPMAndy')));
  const shareState = {};
  for(const btn of all('[data-pass]')) btn.addEventListener('click',()=>{
    const url=new URL('rea-guide-cn/', 'https://aipmandy.github.io/');
    for(const [k,v] of Object.entries(shareState)) if(v) url.searchParams.set(k,v);
    url.searchParams.set('lang',t('zh','en'));
    url.searchParams.set('via','example');
    copy(url.href,t('已复制当前选择的链接','Link to this selection copied'));
  });
  translate();

  const sum=$('#subtotal'),member=$('#member');
  const presets=all('[data-amount]');
  if(params.has('amount') && Number.isFinite(Number(params.get('amount')))) {
    sum.value=params.get('amount'); if(!sum.value||!sum.validity.valid) sum.value='100';
  }
  member.checked=params.get('member')!=='no';
  function testOrder(){
    const total=sum.valueAsNumber, valid=Number.isFinite(total)&&sum.validity.valid;
    sum.setAttribute('aria-invalid',String(!valid));
    sum.setAttribute('aria-describedby','why');
    const rate=member.checked && total>=100 ? 0.1 : 0;
    const amountOff=Math.round((total*rate+Number.EPSILON)*100)/100;
    for(const button of presets) button.setAttribute('aria-pressed',String(valid&&Number(button.dataset.amount)===total));
    $('#member-test').classList.toggle('failed',!member.checked);
    $('#total-test').classList.toggle('failed',!valid||total<100);
    $('#why').textContent=!valid?t('输入 0 到 999999，最多两位小数。','Enter 0 to 999999 with up to two decimals.'):
      rate?t('两个条件都满足，享受九折。','Both conditions pass. Take 10% off.'):
      !member.checked?t('非会员订单没有折扣。','Only members get the discount.'):t('还没达到 100 元门槛。','The subtotal is below ¥100.');
    $('#total').textContent=valid?'¥'+(total-amountOff).toFixed(2):'–';
    $('#discount').textContent=valid?'¥'+amountOff.toFixed(2):'–';
    $('[data-pass]').disabled=!valid;
    shareState.amount=valid?String(total):'';
    shareState.member=member.checked?'yes':'no';
  }
  for(const button of presets)button.addEventListener('click',()=>{sum.value=button.dataset.amount;testOrder();});
  sum.addEventListener('input',testOrder);
  member.addEventListener('change',testOrder);
  document.addEventListener('guide-language',testOrder);
  testOrder();


  // The exercise uses only the built-in demo settings. Drafts stay in the dialog.
  if (!$('#rehearsal')) return;
  const [englishTitle, englishDesc, topic, siteName] = ["REA discount test", "Test a discount boundary in the supplied example. Change one condition, compare totals and save a reproducible check. Lessons are in Chinese.", ["把一个可复现的测试整理成技术面试案例", "Presenting a reproducible test in a technical interview"], "rea-guide-cn"];
  const entry=$('#rehearsal');
  const choices=all('[data-answer]');
  const sheet=$('#coaching');
  const draft=$('#brief-question');
  const preview=$('#brief-preview');
  const goal=$('#brief-goal');
  const initialMeta=all('meta[name=description],meta[property="og:description"],meta[name="twitter:description"],meta[property="og:title"],meta[name="twitter:title"],meta[property="og:locale"]').map(el=>[el,el.content]);
  const channel=['exercise','example'].includes(params.get('via'))?'shared':params.has('utm_source')?'campaign':document.referrer?'referral':'direct';
  // Non-identifying, per-tab counts only. No network calls, raw query strings, answers or text.
  const brokenLink=channel==='shared' && Object.entries(shareState).some(([k,v])=>
    (params.get(k)||'')!==String(v??'') || params.getAll(k).length>1);
  const counted=new Set();
  function observe(kind,once=false){
    if(once && counted.has(kind))return;
    counted.add(kind);
    const detail={event:kind,site:siteName,source:channel,language:en?'en':'zh'};
    try {
      const key=siteName+':practice:'+channel+':'+kind;
      sessionStorage.setItem(key,String(1+Number(sessionStorage.getItem(key)||0)));
    }catch{}
    document.dispatchEvent(new CustomEvent('freekit:activity',{detail}));
  }
  const anchor=$('.practice-jump');
  const caseInput=$('#case-context');
  const cue=$('#case-cue');
  const promptZh='选一项查看理由，免费保存复盘。';
  let exercise, selected=-1;
  function getExercise(){
    
    const enabled=$('#member').checked, subtotal=$('#subtotal');
    if(subtotal.value===''||!subtotal.validity.valid)return null;
    const amount=subtotal.valueAsNumber;
    const next=enabled?false:true;
    const eligible=amount>=100;
    const total=next&&eligible?amount-Math.round((amount*.1+Number.EPSILON)*100)/100:amount;
    const amountLabel='¥'+total.toFixed(2);
    const label=(enabled?t('会员','Member'):t('非会员','Non-member'))+' · ¥'+amount.toFixed(2);
    return [label,
      enabled?t('只关掉会员身份，应付金额是多少？','Turn off membership only. What is due?'):t('只打开会员身份，应付金额是多少？','Turn on membership only. What is due?'),
      amountLabel,'¥'+(total>0.01?total-0.01:total+0.01).toFixed(2),0,
      t('保持小计不变。只有会员且订单满 ¥100 才减 10%，新应付金额为 '+amountLabel+'。','Keep the subtotal fixed. Only members spending at least ¥100 get 10% off. The new total is '+amountLabel+'.'),
      t('用会员身份分别测试 ¥99.99 和 ¥100，记录两次应付金额。','With membership on, record the totals at ¥99.99 and ¥100.')];

  }
  function meta(){
    for(const [el,original] of initialMeta){
      const name=el.name||el.getAttribute('property')||'';
      el.content=!en?original:name.includes('description')?englishDesc:name.includes('locale')?'en_US':englishTitle+' · Andy';
    }
    $('#case-received').hidden=channel!=='shared'||brokenLink;
    $('#case-invalid').hidden=!brokenLink;
  }
  function renderFeedback(){
    const right=selected===exercise[4];
    const good=exercise[2+exercise[4]];
    $('#case-mark').textContent=right?t('判断正确','Correct'):t('再看一眼依据','Check the evidence');
    $('#case-why').textContent=(right?'':good+'。 ').replace('。 ',en?'. ':'。 ')+exercise[5];
    $('#case-next').textContent=exercise[6];
    $('#case-outcome').hidden=false;
    $('#case-outcome').dataset.state=right?'pass':'revise';
    cue.hidden=true;
    choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(selected===j)));
  }
  function renderTask(translateOnly=false){
    const next=getExercise();
    if(!translateOnly && exercise && JSON.stringify(next)===JSON.stringify(exercise))return;
    exercise=next;
    if(!translateOnly||!exercise)selected=-1;
    $('#case-outcome').hidden=true;
    $('#case-choices').hidden=!exercise;
    $('#case-status').textContent='';
    cue.hidden=false;
    cue.textContent=exercise?t(promptZh,'Pick an answer for an explanation and a free debrief.'):t('请先输入 0 至 999999 的金额，最多两位小数。','Enter a subtotal from 0 to 999999 with up to two decimals first.');
    caseInput.textContent=exercise?exercise[0]:t('金额待修正','Check the subtotal');
    $('#case-question').textContent=exercise?exercise[1]:t('输入有效金额后继续','Correct the amount to continue');
    if(!exercise)return;
    choices.forEach((b,j)=>{
      b.setAttribute('aria-pressed',String(selected===j));
      b.querySelector('span').textContent=exercise[2+j];
    });
    if(selected>=0)renderFeedback();
  }
  function actionURL(){
    // Never pass along an incoming query, employer name, answer or coaching note.
    if(location.protocol==='file:')return '';
    const url=new URL('./',location.href);
    for(const [key,val] of Object.entries(shareState))if(val)url.searchParams.set(key,val);
    url.searchParams.set('lang',en?'en':'zh');
    url.searchParams.set('via','exercise');
    url.hash='rehearsal';
    return url.href;
  }
  choices.forEach((button,j)=>button.addEventListener('click',()=>{
    if(!exercise)return;
    selected=j;
    renderFeedback();
    observe('exercise_completed',true);
    if(channel==='shared' && !brokenLink)observe('shared_activation',true);
    $('#review-detail').focus({preventScroll:true});
    if($('#review-detail').getBoundingClientRect().bottom>innerHeight-16)$('#review-detail').scrollIntoView({block:'center'});
  }));
  $('#save-review').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    const note=[
      t('求职练习复盘 · Andy','Career practice notes · Andy'),exercise[0],exercise[1],
      t('我的选择','My choice')+' — '+exercise[selected+2],
      t('参考判断','Suggested answer')+' — '+exercise[exercise[4]+2],
      exercise[5],t('下一步','Next step')+' — '+exercise[6],
      t('教学练习，请用自己的真实材料替换示例。','Practice example. Use your own evidence in applications.'),
      actionURL()
    ].join('\n\n');
    const blob=URL.createObjectURL(new Blob(['\ufeff',note],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');
    a.href=blob;a.download=siteName+'-practice.txt';
    entry.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(blob),3000);
    $('#case-status').textContent=t('已请求下载。请查看浏览器的下载记录。','Download requested. Check your browser’s downloads.');
    observe('notes_requested');
  });
  $('#send-review').addEventListener('click',async()=>{
    if(!exercise||selected<0)return;
    const url=actionURL();
    if(!url){
      $('#case-status').textContent=t('本地文件不能生成分享链接，请打开网站版练习。','Open the web version to share. Local files cannot be shared by link.');
      return;
    }
    try{
      await navigator.clipboard.writeText(url);
      $('#case-status').textContent=t('已复制练习链接，对方可独立作答。','Exercise link copied. Anyone with it can try independently.');
      observe('exercise_link_copied');
    }catch{
      const manual=$('#manual'),input=manual.querySelector('input');
      manual.querySelector('span').textContent=t('请选择下方链接并手动复制。','Select and copy this link manually.');
      input.value=url;manual.showModal();input.focus();input.select();
      observe('manual_share_shown');
    }
  });
  function invalidate(){
    preview.value='';
    $('#brief-output').hidden=true;
    $('#brief-error').textContent='';
    $('#brief-update').textContent='';
    draft.removeAttribute('aria-invalid');
  }
  $('#open-brief').addEventListener('click',()=>{
    if(!exercise||selected<0)return;
    sheet.showModal();goal.focus({preventScroll:true});observe('brief_opened');
  });
  $('#close-brief').addEventListener('click',()=>sheet.close());
  sheet.addEventListener('close',()=>{
    invalidate();
    $('#brief-form').reset();
    goal.selectedIndex=0;
    sheet.scrollTop=0;
  });
  window.addEventListener('pagehide',()=>{
    if(sheet.open)sheet.close();
    invalidate();
    $('#brief-form').reset();
  });
  draft.addEventListener('input',invalidate);
  goal.addEventListener('change',invalidate);
  $('#brief-form').addEventListener('submit',event=>{
    event.preventDefault();
    const question=draft.value.trim();
    if(!exercise||question.length<6||question.length>180){
      draft.setAttribute('aria-invalid','true');
      $('#brief-error').textContent=t('请用 6 至 180 个字符写下目标岗位和具体问题。','Enter a target role and one question in 6–180 characters.');
      draft.focus();return;
    }
    preview.value=[
      t('Andy 你好，我想了解求职陪跑。','Hi Andy, I would like to ask about career coaching.'),
      topic[en?1:0],t('练习背景','Practice context')+' — '+exercise[0],
      goal.selectedOptions[0].textContent.trim(),question
    ].join('\n');
    $('#brief-output').hidden=false;
    preview.focus();preview.scrollIntoView({block:'center'});
    observe('brief_prepared',true);
  });
  async function handoff(contact){
    const value=contact?'AIPMAndy':preview.value;
    if(!value)return;
    const status=$('#brief-update');
    try{
      await navigator.clipboard.writeText(value);
      status.textContent=contact?t('已复制微信号。','WeChat ID copied.'):t('提纲已复制，请自行发送。','Brief copied. Send it yourself when ready.');
      observe(contact?'coaching_contact_copied':'brief_copied');
    }catch{
      if(contact){
        const range=document.createRange();
        range.selectNodeContents($('#brief-contact b'));
        const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
      }else{preview.focus();preview.select();}
      status.textContent=t('无法自动复制，请长按或手动复制选中内容。','Automatic copy is unavailable. Copy the selection manually.');
    }
    status.scrollIntoView({block:'nearest'});
  }
  $('#copy-brief').addEventListener('click',()=>handoff(false));
  $('#brief-contact').addEventListener('click',()=>handoff(true));
  $('.brief-reach a').addEventListener('click',()=>observe('coaching_info_requested'));
  for(const name of ['click','input','change']){
    $('.front').addEventListener(name,e=>{
      if(e.target.closest('[data-pick],[data-background],input,select,[data-amount],#reset-rate,#build-plan')){
        queueMicrotask(()=>renderTask());
      }
    });
  }
  document.addEventListener('guide-language',()=>{meta();queueMicrotask(()=>renderTask(true));});
  anchor.addEventListener('click',()=>observe('exercise_opened',true));
  if (channel==='shared' && location.hash==='#rehearsal'){
    if(document.activeElement===document.body){
      entry.focus({preventScroll:true});
      entry.scrollIntoView({block:'start'});
    }
  }
  meta();renderTask();observe('visit',true);
  if(brokenLink)observe('invalid_share',true);

})();
