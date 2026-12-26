(() => {
  'use strict';
  const {themes, icons, ui, generic, calm} = window.CATCHER_DATA;
  const NS = 'http://www.w3.org/2000/svg';
  const KEY = 'classCootieCatchersPublic_v1';
  const $ = id => document.getElementById(id);
  const els = Object.fromEntries(['languageSelect','countrySelect','themeSelect','customWrap','customEvent','namesInput','adultCount','adultFields','paperSelect','generateAll','generateAgain','newRound','printCurrent','printAll','warning','status','studentSelect','preview','editList','clearData','printRoot','pageTemplate'].map(id => [id,$(id)]));
  const defaults = () => ({version:1,language:'en',country:'all',themeId:'new-year',customEvent:'',namesText:'',adultCount:0,adults:[],paper:'a4',selected:'',sets:{},history:{},generatedConfig:''});
  let state = defaults();
  try {const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved?.version===1) state={...defaults(),...saved};} catch(_) {}
  const t = key => (ui[state.language]||ui.en)[key]||key;
  const normalize = value => String(value||'').trim().replace(/\s+/g,' ');
  const keyName = value => normalize(value).toLocaleLowerCase();
  const shuffle = items => {const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const selectedTheme = () => themes.find(x=>x.id===state.themeId)||themes[0];
  const themeLabel = () => state.themeId==='custom' ? normalize(state.customEvent) : selectedTheme()[state.language];
  const names = () => [...new Map(String(state.namesText||'').split(/[\n\r,;\t]+/).map(normalize).filter(Boolean).map(x=>[keyName(x),x])).values()];
  const adultNames = () => state.adults.slice(0,state.adultCount).map(normalize);
  const config = () => JSON.stringify([names(),adultNames(),state.themeId,state.customEvent]);
  const active = () => state.generatedConfig===config() && Object.keys(state.sets).length>0;
  const save = () => {try {localStorage.setItem(KEY,JSON.stringify(state));} catch(_) {}};
  const message = (value,warning=false) => {els[warning?'warning':'status'].textContent=value; if(warning) els.status.textContent=''; else els.warning.textContent='';};

  function localize() {
    document.documentElement.lang=state.language;
    document.querySelectorAll('[data-i18n]').forEach(node=>{node.textContent=t(node.dataset.i18n);});
    els.namesInput.placeholder=t('namesPlaceholder');els.customEvent.placeholder=t('customPlaceholder');
    [...els.countrySelect.options].forEach(option=>{option.textContent=t(option.value);});
    [...els.adultCount.options].forEach(option=>{option.textContent=option.value==='0'?t('none'):option.value;});
    fillThemes();fillAdults();fillStudentSelect();render();
  }
  function fillThemes() {
    const previous=state.themeId;
    els.themeSelect.replaceChildren();
    const filtered=themes.filter(x=>x.id==='custom'||state.country==='all'||x.countries.includes(state.country));
    for(const theme of filtered){const option=new Option(theme[state.language],theme.id);els.themeSelect.add(option);}
    if(filtered.some(x=>x.id===previous)) state.themeId=previous;
    else if(!filtered.some(x=>x.id===state.themeId)) state.themeId=filtered[0].id;
    els.themeSelect.value=state.themeId;
    els.customWrap.hidden=state.themeId!=='custom';
  }
  function fillAdults() {
    const focus=document.activeElement;
    els.adultFields.replaceChildren();
    for(let i=0;i<state.adultCount;i++){
      const label=document.createElement('label');label.textContent=`${t('adultName')} ${i+1}`;
      const input=document.createElement('input');input.type='text';input.maxLength=32;input.value=state.adults[i]||'';input.setAttribute('aria-label',`${t('adultName')} ${i+1}`);
      input.addEventListener('input',()=>{state.adults[i]=input.value;save();buttons();});
      label.append(input);els.adultFields.append(label);
    }
    if(focus===els.adultCount) els.adultCount.focus();
  }
  function fillStudentSelect() {
    const roster=active()?names():Object.keys(state.sets);
    const prev=state.selected;
    els.studentSelect.replaceChildren();
    for(const name of roster) els.studentSelect.add(new Option(name,name));
    if(roster.includes(prev)) els.studentSelect.value=prev;
    else if(roster.length){state.selected=roster[0];els.studentSelect.value=roster[0];}
    els.studentSelect.disabled=!active();
  }
  function buttons() {
    const ready=active();
    els.studentSelect.disabled=!ready;
    els.generateAgain.disabled=!ready;els.newRound.disabled=!ready;
    els.printCurrent.disabled=!ready||!state.sets[state.selected];
    els.printAll.disabled=!ready||names().some(name=>!state.sets[name]);
  }
  function validateSetup() {
    const roster=names();
    if(!roster.length) return t('noNames');
    if(roster.length>60) return t('tooMany');
    if(roster.some(x=>x.length>32)) return t('nameTooLong');
    if(state.adultCount&&adultNames().some(x=>!x)) return t('adultMissing');
    if(state.adultCount>roster.length) return t('adultTooMany');
    if(adultNames().some(name=>!adultCandidates(name,selectedTheme().mood).some(x=>linesFor(x[state.language])))) return t('adultTooLong');
    if(state.themeId==='custom'&&!normalize(state.customEvent)) return t('customMissing');
    return '';
  }
  const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');
  function tokens(text,language) {
    const value=normalize(text);
    if(language==='th'&&typeof Intl.Segmenter==='function') {
      const parts=[];
      for(const {segment} of new Intl.Segmenter('th',{granularity:'word'}).segment(value)){
        if(!segment.trim()&&parts.length) parts[parts.length-1]+=segment;
        else if(segment.trim()) parts.push(segment);
      }
      return parts.length?parts:[value];
    }
    return value.split(/\s+/).filter(Boolean);
  }
  function linesFor(text,language=state.language) {
    const parts=tokens(text,language);if(!parts.length) return null;
    const family=language==='th'?'"Noto Sans Thai",sans-serif':'AcceptedSans,sans-serif';
    const sizes=language==='th'?[3.6,3.35,3.1,2.9]:[3.8,3.6,3.4];
    for(const size of sizes){
      ctx.font=`700 100px ${family}`;
      const width=s=>ctx.measureText(s).width*size/100;
      const join=language==='th'?'':' ';
      const options=[[parts.join(join)]];
      for(let a=1;a<parts.length;a++) options.push([parts.slice(0,a).join(join),parts.slice(a).join(join)]);
      for(let a=1;a<parts.length-1;a++) for(let b=a+1;b<parts.length;b++) options.push([parts.slice(0,a).join(join),parts.slice(a,b).join(join),parts.slice(b).join(join)]);
      const valid=options.filter(lines=>lines.every(line=>width(line)<=(lines.length===3?27:29)));
      if(valid.length){valid.sort((a,b)=>a.length-b.length||Math.max(...a.map(width))-Math.max(...b.map(width)));return {lines:valid[0],size};}
    }
    return null;
  }
  const candidate = (id,en,th,type,family=id) => ({id,en,th,type,family});
  function themeCandidates() {
    const chosen=selectedTheme();const out=[];
    for(const symbol of chosen.icons){const n=icons[symbol];
      out.push(candidate(`draw-${symbol}`,`Draw a ${n.en} in air`,`วาดรูป${n.th}กลางอากาศ`,'theme',`draw-${symbol}`));
      out.push(candidate(`hold-${symbol}`,`Hold an imaginary ${n.en}`,`ทำท่าถือ${n.th}`,'theme',`hold-${symbol}`));
      out.push(candidate(`point-${symbol}`,`Point to a pretend ${n.en}`,`ชี้${n.th}ในจินตนาการ`,'theme',`point-${symbol}`));
      out.push(candidate(`hands-${symbol}`,`Make a ${n.en} with hands`,`ทำมือเป็นรูป${n.th}`,'theme',`hands-${symbol}`));
    }
    return out;
  }
  function peerCandidates(student,roster,mood) {
    const out=[];
    for(const peer of roster.filter(x=>keyName(x)!==keyName(student))){
      if(mood==='calm'){
        out.push(candidate(`thank-${peer}`,`Thank ${peer}`,`ขอบคุณ ${peer}`,'peer','peer-thank'));
        out.push(candidate(`wave-${peer}`,`Wave to ${peer}`,`โบกมือให้ ${peer}`,'peer','peer-wave'));
      } else {
        out.push(candidate(`highfive-${peer}`,`High-five ${peer}`,`ไฮไฟฟ์ ${peer}`,'peer','peer-highfive'));
        out.push(candidate(`copy-${peer}`,`Copy ${peer}’s pose`,`ทำท่าตาม ${peer}`,'peer','peer-copy'));
        out.push(candidate(`wave-${peer}`,`Wave to ${peer}`,`โบกมือให้ ${peer}`,'peer','peer-wave'));
        out.push(candidate(`dance-${peer}`,`Dance beside ${peer}`,`เต้นข้าง ๆ ${peer}`,'peer','peer-dance'));
      }
    }
    return out;
  }
  function adultCandidates(name,mood) {
    if(!name)return [];
    return mood==='calm' ? [candidate(`adult-thank-${name}`,`Thank ${name}`,`ขอบคุณ ${name}`,'adult','adult-thank'),candidate(`adult-wave-${name}`,`Wave to ${name}`,`โบกมือให้ ${name}`,'adult','adult-wave')] : [candidate(`adult-five-${name}`,`High-five ${name}`,`ไฮไฟฟ์ ${name}`,'adult','adult-five'),candidate(`adult-wave-${name}`,`Wave to ${name}`,`โบกมือให้ ${name}`,'adult','adult-wave'),candidate(`adult-pose-${name}`,`Pose beside ${name}`,`ทำท่าข้าง ๆ ${name}`,'adult','adult-pose')];
  }
  function historyKey(student){return `${state.themeId}:${state.language}:${keyName(student)}`;}
  function makeSet(student,roster,adultName='') {
    const mood=selectedTheme().mood;
    const h=state.history[historyKey(student)]||{};
    const themed=themeCandidates(),base=mood==='calm'?calm:generic,peers=peerCandidates(student,roster,mood),adults=adultCandidates(adultName,mood);
    const plan=['theme','theme','theme','theme','generic','generic',peers.length?'peer':'generic',adults.length?'adult':'generic'];
    const usedIds=new Set(),usedFamilies=new Set();const items=[];
    for(const type of shuffle(plan)){
      let pool=type==='theme'?themed:type==='peer'?peers:type==='adult'?adults:base;
      pool=pool.filter(x=>!usedIds.has(x.id)&&!usedFamilies.has(x.family)&&linesFor(x[state.language]));
      if(!pool.length) pool=[...themed,...base,...peers].filter(x=>!usedIds.has(x.id)&&linesFor(x[state.language]));
      if(!pool.length) throw new Error('There are not enough short challenges for these names.');
      const ranked=pool.map(x=>({x,score:(h[x.id]||0)*100+Math.random()*10})).sort((a,b)=>a.score-b.score);
      const pick=ranked[0].x;usedIds.add(pick.id);usedFamilies.add(pick.family);items.push({...pick});
      h[pick.id]=(h[pick.id]||0)+1;
    }
    state.history[historyKey(student)]=h;
    return {items,createdAt:new Date().toISOString()};
  }
  function generateAll() {
    const error=validateSetup();if(error){message(error,true);return;}
    const roster=names(),adultList=adultNames();
    state.sets={};const order=shuffle(roster);
    const maxAdults=Math.min(roster.length,Math.max(adultList.length,Math.min(adultList.length*2,Math.ceil(roster.length/4))));
    const adultAssigned=new Map(order.slice(0,maxAdults).map((name,i)=>[name,adultList[i%adultList.length]]));
    for(const student of order) state.sets[student]=makeSet(student,roster,adultAssigned.get(student)||'');
    state.generatedConfig=config();state.selected=roster[0];save();fillStudentSelect();render();message(t('ready'));
  }
  function generateSelected() {
    if(!active())return;
    const student=state.selected,roster=names(),adults=adultNames();
    let adult='';if(adults.length&&Math.random()<Math.min(.3,adults.length/roster.length)) adult=adults[Math.floor(Math.random()*adults.length)];
    state.sets[student]=makeSet(student,roster,adult);save();render();message(t('updated'));
  }
  function newRound() {
    if(!active())return;
    state.sets={};state.generatedConfig='';save();generateAll();message(t('round'));
  }
  function svgNode(tag,attributes={}){const node=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attributes))node.setAttribute(k,String(v));return node;}
  // Illustrated corner artwork: Halloween keeps its accepted file; new themes live in ./art/<theme-id>.png.
  // Themes not listed here keep the vector icon fallback until their artwork is ready.
  const ILLUSTRATED_THEMES = new Set(['new-year','lunar-new-year','valentines']);
  function artworkPathFor(themeId) {
    if(themeId==='halloween') return './halloween.png';
    if(ILLUSTRATED_THEMES.has(themeId)) return `./art/${themeId}.png`;
    return null;
  }
  function decorate(svg,theme) {
    const fold=svg.querySelector('g[transform="translate(5 30)"],g[transform="translate(8 22)"]');
    const cornerSvgs=[...fold.querySelectorAll(':scope > svg')];
    const artwork=artworkPathFor(theme.id);
    if(artwork) {for(const node of cornerSvgs) node.querySelector('image')?.setAttribute('href',artwork);return;}
    const parent=cornerSvgs[0]?.parentNode;
    for(const node of cornerSvgs) node.remove();
    const coords=[[1,1],[151,1],[151,151],[1,151]];
    for(let i=0;i<4;i++){
      const [x,y]=coords[i],shape=icons[theme.icons[i]];
      const g=svgNode('g',{'transform':`translate(${x+4} ${y+4}) scale(1.0)`,'fill':'none','stroke':'#111','stroke-width':'1.5','stroke-linecap':'round','stroke-linejoin':'round'});
      g.innerHTML=`<rect x="0" y="0" width="40" height="40" rx="5" stroke-width="0.5"/><g transform="translate(1 1) scale(.95)">${shape.svg}</g>`;
      parent.insertBefore(g,parent.firstChild);
    }
  }
  function setPaper(page) {
    const svg=page.querySelector('svg');const title=svg.querySelector('[data-title]');const footer=[...svg.querySelectorAll('text')].find(x=>x.textContent.includes('Color. Cut. Fold. Play.'));
    if(state.paper==='letter'){
      svg.setAttribute('width','216mm');svg.setAttribute('height','279mm');svg.setAttribute('viewBox','0 0 216 279');
      svg.querySelector('g[transform="translate(5 30)"]')?.setAttribute('transform','translate(8 22)');
      title?.setAttribute('x','108');title?.setAttribute('y','13');footer?.setAttribute('x','108');footer?.setAttribute('y','244');
    }
    return {svg,title,footer};
  }
  function pageFor(student,set) {
    const page=els.pageTemplate.content.cloneNode(true).firstElementChild;
    page.classList.toggle('paper-letter',state.paper==='letter');
    const {svg,title,footer}=setPaper(page);
    const titleText=state.language==='th'?`เกมพับกระดาษของ ${student}`:`${student}’s Cootie Catcher`;
    title.textContent=titleText;
    const family=state.language==='th'?'"Noto Sans Thai",sans-serif':'AcceptedSans,sans-serif';
    title.setAttribute('font-family',family);footer.setAttribute('font-family',family);
    ctx.font=`700 100px ${family}`;
    title.setAttribute('font-size',Math.max(4.5,Math.min(6.7,18000/Math.max(1,ctx.measureText(titleText).width))).toFixed(2));
    footer.textContent=state.language==='th'?'ระบายสี • ตัด • พับ • เล่น':'Color. Cut. Fold. Play.';
    const event=svgNode('text',{x:state.paper==='letter'?108:105,y:state.paper==='letter'?257:260,'text-anchor':'middle','font-family':family,'font-size':4,'font-weight':700,fill:'#333'});
    event.textContent=themeLabel();ctx.font=`700 100px ${family}`;
    event.setAttribute('font-size',Math.max(2.8,Math.min(4,17000/Math.max(1,ctx.measureText(event.textContent).width))).toFixed(2));
    svg.append(event);
    decorate(svg,selectedTheme());
    const groups=svg.querySelectorAll('[data-challenge]');
    for(let i=0;i<8;i++){
      const group=groups[i];const value=set.items[i]?.[state.language]||'';const layout=linesFor(value)||{lines:[state.language==='th'?'ข้อความยาวเกินไป':'Text too long'],size:3.1};
      group.setAttribute('font-family',family);group.replaceChildren();
      const spacing=layout.size*(state.language==='th'?1.5:1.263);
      layout.lines.forEach((line,j)=>{const node=svgNode('text',{x:0,y:(j-(layout.lines.length-1)/2)*spacing+layout.size*.35,'font-size':layout.size,'font-weight':700});node.textContent=line;group.append(node);});
    }
    return page;
  }
  function render() {
    buttons();els.preview.classList.toggle('paper-letter',state.paper==='letter');
    els.preview.replaceChildren();els.editList.replaceChildren();
    if(!active()||!state.sets[state.selected]){const empty=document.createElement('div');empty.className='empty';empty.textContent=t('empty');els.preview.append(empty);return;}
    const set=state.sets[state.selected];els.preview.append(pageFor(state.selected,set));
    for(let i=0;i<8;i++){
      const item=set.items[i],row=document.createElement('label');row.className='edit-row';
      const n=document.createElement('span');n.textContent=i+1;const input=document.createElement('input');input.type='text';input.maxLength=60;input.value=item[state.language];input.setAttribute('aria-label',`${t('editChallenges')} ${i+1}`);
      input.addEventListener('input',()=>{item.en=input.value;item.th=input.value;item.type='manual';input.classList.toggle('over',!linesFor(input.value));save();els.preview.replaceChildren(pageFor(state.selected,set));checkManualFit();});
      row.append(n,input);els.editList.append(row);
    }
    checkManualFit();
  }
  function checkManualFit(){
    if(!active())return;
    const bad=state.sets[state.selected]?.items.some(x=>!linesFor(x[state.language]));
    els.warning.textContent=bad?t('noFit'):'';
  }
  function setPageRule(){let style=$('pageRule');if(!style){style=document.createElement('style');style.id='pageRule';document.head.append(style);}style.textContent=`@page{size:${state.paper==='letter'?'letter':'A4'} portrait;margin:0}`;}
  async function print(students){
    if(!active()||students.some(x=>!state.sets[x]))return;
    await document.fonts.ready;
    const artwork=artworkPathFor(selectedTheme().id);
    if(artwork){
      const image=new Image();image.src=artwork;
      try{await image.decode();if(!image.naturalWidth)throw new Error('empty image');}
      catch(_){message(state.language==='th'?`โหลดภาพมุมกระดาษไม่สำเร็จ (${artwork}) จึงยังไม่ได้พิมพ์ กรุณารีเฟรชหน้าแล้วลองอีกครั้ง`:`The corner artwork could not be loaded (${artwork}), so nothing was printed. Please reload the page and try again.`,true);return;}
    }
    setPageRule();els.printRoot.replaceChildren(...students.map(x=>pageFor(x,state.sets[x])));
    await new Promise(resolve=>requestAnimationFrame(resolve));window.print();
  }
  window.addEventListener('beforeprint',()=>{if(!els.printRoot.children.length&&active()&&state.sets[state.selected]){setPageRule();els.printRoot.append(pageFor(state.selected,state.sets[state.selected]));}});
  window.addEventListener('afterprint',()=>els.printRoot.replaceChildren());
  function bind() {
    for(let i=0;i<=10;i++) els.adultCount.add(new Option(i===0?t('none'):String(i),String(i)));
    els.languageSelect.value=state.language;els.countrySelect.value=state.country;els.namesInput.value=state.namesText;els.adultCount.value=state.adultCount;els.paperSelect.value=state.paper;els.customEvent.value=state.customEvent;
    els.languageSelect.addEventListener('change',()=>{state.language=els.languageSelect.value;save();localize();message('');});
    els.countrySelect.addEventListener('change',()=>{state.country=els.countrySelect.value;fillThemes();save();render();});
    els.themeSelect.addEventListener('change',()=>{state.themeId=els.themeSelect.value;els.customWrap.hidden=state.themeId!=='custom';save();render();});
    els.customEvent.addEventListener('input',()=>{state.customEvent=els.customEvent.value;save();render();});
    els.namesInput.addEventListener('input',()=>{state.namesText=els.namesInput.value;save();buttons();});
    els.adultCount.addEventListener('change',()=>{state.adultCount=Number(els.adultCount.value);while(state.adults.length<state.adultCount)state.adults.push('');fillAdults();save();buttons();});
    els.paperSelect.addEventListener('change',()=>{state.paper=els.paperSelect.value;save();render();});
    els.studentSelect.addEventListener('change',()=>{state.selected=els.studentSelect.value;save();render();});
    els.generateAll.addEventListener('click',()=>{try{generateAll();}catch(error){message(error.message,true);}});
    els.generateAgain.addEventListener('click',()=>{try{generateSelected();}catch(error){message(error.message,true);}});
    els.newRound.addEventListener('click',()=>{try{newRound();}catch(error){message(error.message,true);}});
    els.printCurrent.addEventListener('click',()=>print([state.selected]));
    els.printAll.addEventListener('click',()=>print(names()));
    els.clearData.addEventListener('click',()=>{if(!confirm(t('confirmClear')))return;state=defaults();save();els.languageSelect.value='en';els.countrySelect.value='all';els.namesInput.value='';els.adultCount.value='0';els.paperSelect.value='a4';els.customEvent.value='';localize();message(t('cleared'));});
  }
  function registerWebMCP() {
    const context=document.modelContext;
    if(!context?.registerTool)return;
    const lifecycle=new AbortController();
    const register=tool=>{try{Promise.resolve(context.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{});}catch(_) {}};
    register({name:'list_classroom_themes',title:'List classroom themes',description:'List the available holiday and festival theme IDs and their countries.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true,untrustedContentHint:false},execute(){return themes.map(({id,en,th,countries})=>({id,en,th,countries}));}});
    register({name:'generate_class_catchers',title:'Generate class catchers',description:'Replace the current class set with printable cootie catchers for the supplied names and theme. Names stay in this browser.',inputSchema:{type:'object',properties:{studentNames:{type:'array',items:{type:'string'},minItems:1,maxItems:60},themeId:{type:'string',enum:themes.map(x=>x.id)},adultNames:{type:'array',items:{type:'string'},maxItems:10},language:{type:'string',enum:['en','th']},paper:{type:'string',enum:['a4','letter']},customEvent:{type:'string'}},required:['studentNames','themeId','adultNames','language','paper'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:true},execute(input){
      if(!input||!Array.isArray(input.studentNames)||input.studentNames.length<1||input.studentNames.length>60||!input.studentNames.every(x=>typeof x==='string'&&normalize(x)&&x.length<=32))throw new Error('Provide 1–60 short student names.');
      if(!themes.some(x=>x.id===input.themeId))throw new Error('Unknown theme ID.');
      if(!Array.isArray(input.adultNames)||input.adultNames.length>10||!input.adultNames.every(x=>typeof x==='string'&&normalize(x)&&x.length<=32))throw new Error('Provide up to 10 adult names.');
      if(!['en','th'].includes(input.language)||!['a4','letter'].includes(input.paper))throw new Error('Invalid language or paper size.');
      if(input.themeId==='custom'&&!normalize(input.customEvent))throw new Error('A custom occasion needs a name.');
      state.language=input.language;state.country='all';state.themeId=input.themeId;state.customEvent=normalize(input.customEvent||'');state.namesText=input.studentNames.join('\n');state.adults=[...input.adultNames];state.adultCount=input.adultNames.length;state.paper=input.paper;
      els.languageSelect.value=state.language;els.countrySelect.value='all';els.namesInput.value=state.namesText;els.adultCount.value=String(state.adultCount);els.paperSelect.value=state.paper;els.customEvent.value=state.customEvent;
      localize();generateAll();
      if(!active())throw new Error(els.warning.textContent||'Generation failed.');
      return {status:'ready',students:names().length,themeId:state.themeId,language:state.language,paper:state.paper};
    }});
  }
  bind();localize();
  registerWebMCP();
  Promise.allSettled([document.fonts.load('700 100px AcceptedSans'),document.fonts.load('700 100px "Noto Sans Thai"')]).then(()=>render());
})();
