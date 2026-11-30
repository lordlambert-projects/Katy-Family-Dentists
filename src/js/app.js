import {brand,services} from '../data/content.js';
import {respond,serviceBySlug} from './ai-knowledge.js';
import {filterServiceRecords,getConcern} from './service-search.js';

const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const speechOK='speechSynthesis'in window&&'SpeechSynthesisUtterance'in window;
const prefs={voice:sessionStorage.getItem('katyVoice')==='on'&&speechOK,tour:sessionStorage.getItem('katyTour')==='on'};
let cleanups=[],utterance=null,aiState='idle',voiceList=[],galleryApi=null;
const on=(el,event,fn,opts)=>{if(!el)return;el.addEventListener(event,fn,opts);cleanups.push(()=>el.removeEventListener(event,fn,opts))};
const save=()=>{sessionStorage.setItem('katyVoice',prefs.voice?'on':'off');sessionStorage.setItem('katyTour',prefs.tour?'on':'off')};
const narration={home:'Welcome to Katy Family Dentists. Explore family dental services, meet the doctors, and prepare for your visit.',about:'Learn about the clinic’s patient-centered approach to clear, personalized dental care.',services:'Search the complete dental service directory or ask me to explain a treatment.',doctors:'Meet Doctor Kara Nguyen and Doctor Byron Hall Junior.',gallery:'Select a photograph to open the immersive gallery viewer.',appointments:'This guide helps organize your preferences before you continue to the clinic’s official scheduler.',insurance:'Search the clinic’s published insurance list and verify your exact benefits with the team.',contact:'Here you can call the clinic, get directions, or open the official scheduler.'};

function setState(state,label){aiState=state;const island=$('[data-ai-open]'),status=$('[data-ai-status]');if(island)island.dataset.aiState=state;if(status)status.textContent=`Katy guide · ${label||state}`}
function loadVoices(){if(speechOK)voiceList=speechSynthesis.getVoices()}loadVoices();if(speechOK)speechSynthesis.addEventListener('voiceschanged',loadVoices);
function stopSpeech(){if(speechOK)speechSynthesis.cancel();utterance=null;setState(prefs.voice?'idle':'muted',prefs.voice?'Ready':'Muted')}
function speak(text,{force=false}={}){if(!speechOK||(!prefs.voice&&!force))return false;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);utterance=u;u.voice=voiceList.find(v=>/^en(-|_)/i.test(v.lang)&&/samantha|zira|female|aria/i.test(v.name))||voiceList.find(v=>/^en/i.test(v.lang))||null;u.lang=u.voice?.lang||'en-US';u.rate=.96;u.pitch=1.03;u.onstart=()=>setState('speaking','Speaking');u.onend=()=>{if(utterance===u){utterance=null;setState('idle','Ready')}};u.onerror=()=>setState('muted','Voice unavailable');speechSynthesis.speak(u);return true}

function header(){
  const h=$('[data-header]'),menu=$('[data-menu]'),nav=$('[data-mobile-nav]'),scrim=$('[data-nav-scrim]');
  const close=()=>{nav?.classList.remove('open');scrim?.classList.remove('open');menu?.setAttribute('aria-expanded','false')};
  on(menu,'click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);scrim?.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))});
  on(scrim,'click',close);$$('a',nav).forEach(a=>on(a,'click',close));on(document,'keydown',e=>{if(e.key==='Escape')close()});on(window,'scroll',()=>h?.classList.toggle('scrolled',scrollY>40),{passive:true});
  const path=location.pathname.replace(/\/$/,'')||'/';$$('.desktop-nav a,.mobile-nav a').forEach(a=>{const href=a.getAttribute('href');a.toggleAttribute('aria-current',href==='/'?path==='/':path.startsWith(href))});
}

function intro(){
  const overlay=$('[data-ai-intro]');if(!overlay)return;const seen=sessionStorage.getItem('katyIntroSeen')==='yes';
  const enter=(mode,voice=true)=>{prefs.voice=voice&&speechOK;prefs.tour=mode==='ai';save();sessionStorage.setItem('katyIntroSeen','yes');overlay.classList.add('hidden');overlay.setAttribute('aria-hidden','true');if(voice)speak('Welcome to Katy Family Dentists. Your personalized digital experience begins here.',{force:true});if(mode==='ai')setTimeout(()=>window.KatyAI?.open({welcome:true}),reduced?0:850)};
  if(seen){overlay.classList.add('hidden');overlay.setAttribute('aria-hidden','true')}else overlay.setAttribute('aria-hidden','false');
  on($('[data-intro-explore]'),'click',()=>enter('website',true));on($('[data-intro-tour]'),'click',()=>enter('ai',true));on($('[data-intro-skip]'),'click',()=>enter('website',false));
  on($('[data-ai-replay]'),'click',()=>{window.KatyAI?.close();stopSpeech();sessionStorage.removeItem('katyIntroSeen');overlay.classList.remove('hidden');overlay.setAttribute('aria-hidden','false')});
}

function reveals(){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.14,rootMargin:'0px 0px -6%'});
  $$('.reveal,.service-card,.contact-card,.timeline article,.option-grid article').forEach(el=>io.observe(el));cleanups.push(()=>io.disconnect());
  const narrated=new Set(),nio=new IntersectionObserver(entries=>{if(!prefs.tour||!prefs.voice)return;const hit=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];const key=hit?.target.dataset.narration;if(key&&narration[key]&&!narrated.has(key)){narrated.add(key);setTimeout(()=>speak(narration[key]),500)}},{threshold:.52});
  $$('[data-narration]').forEach(el=>nio.observe(el));cleanups.push(()=>nio.disconnect());
}

function pointerEffects(){
  if(!matchMedia('(pointer:fine)').matches)return;let dot=$('.cursor-dot'),ring=$('.cursor-ring');if(!dot){dot=document.createElement('i');ring=document.createElement('i');dot.className='cursor-dot';ring.className='cursor-ring';document.body.append(dot,ring)}
  on(document,'pointermove',e=>{dot.style.left=ring.style.left=`${e.clientX}px`;dot.style.top=ring.style.top=`${e.clientY}px`});
  $$('a,button,input,select,textarea').forEach(el=>{on(el,'pointerenter',()=>ring.classList.add('active'));on(el,'pointerleave',()=>ring.classList.remove('active'))});
  if(reduced)return;$$('.tilt').forEach(card=>{const glow=$('.card-glow',card);on(card,'pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-4px)`;if(glow){glow.style.left=`${e.clientX-r.left}px`;glow.style.top=`${e.clientY-r.top}px`}});on(card,'pointerleave',()=>card.style.transform='')});
}

function microSound(){
  let ctx=null;on(document,'pointerdown',e=>{if(!e.target.closest('a,button'))return;try{ctx||=new AudioContext();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.value=520;gain.gain.setValueAtTime(.018,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.045);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.05)}catch{}},{passive:true});
}

function filters(){
  const grid=$('[data-service-grid]'),search=$('[data-service-search]'),empty=$('[data-service-empty]'),clearInput=$('[data-service-clear-input]'),results=$('[data-service-results]');
  if(grid&&search){
    const state={query:'',selectedConcern:'all',selectedCategory:'All'};
    const cards=new Map($$('.service-card',grid).map(card=>[card.dataset.serviceSlug,card]));
    const categoryButtons=$$('[data-category-filter]'),concernButtons=$$('[data-concern-filter]');
    const setActive=(buttons,key,value)=>buttons.forEach(button=>{const active=button.dataset[key]===value;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});
    const apply=()=>{
      const matches=filterServiceRecords({query:state.query,category:state.selectedCategory,concern:state.selectedConcern});
      const visible=new Set(matches.map(service=>service.slug));
      cards.forEach((card,slug)=>{card.hidden=!visible.has(slug)});
      const count=matches.length,concern=getConcern(state.selectedConcern).label;
      empty.hidden=count>0;clearInput.hidden=!state.query;
      results.textContent=count===services.length&&!state.query&&state.selectedConcern==='all'&&state.selectedCategory==='All'
        ?`Showing all ${services.length} services`
        :`Showing ${count} of ${services.length} services${state.selectedConcern!=='all'?` for ${concern}`:''}${state.selectedCategory!=='All'?` in ${state.selectedCategory}`:''}`;
    };
    categoryButtons.forEach(button=>on(button,'click',()=>{state.selectedCategory=button.dataset.categoryFilter;setActive(categoryButtons,'categoryFilter',state.selectedCategory);apply()}));
    concernButtons.forEach(button=>on(button,'click',()=>{state.selectedConcern=button.dataset.concernFilter;setActive(concernButtons,'concernFilter',state.selectedConcern);apply()}));
    on(search,'input',()=>{state.query=search.value;apply()});
    const clearSearch=()=>{search.value='';state.query='';apply();search.focus()};
    on(clearInput,'click',clearSearch);on($('[data-service-clear]'),'click',clearSearch);
    on($('[data-service-reset]'),'click',()=>{search.value='';state.query='';state.selectedConcern='all';state.selectedCategory='All';setActive(concernButtons,'concernFilter','all');setActive(categoryButtons,'categoryFilter','All');apply();search.focus()});
    apply();
  }
  const plan=$('[data-plan-search]');on(plan,'input',()=>$$('[data-plan]').forEach(x=>x.hidden=!x.dataset.plan.includes(plan.value.toLowerCase().trim())));
  const faq=$('[data-faq-search]');on(faq,'input',()=>$$('[data-search]',$('[data-faq-list]')).forEach(x=>x.hidden=!x.dataset.search.includes(faq.value.toLowerCase().trim())));
}

function ai(){
  const panel=$('[data-ai-panel]'),messages=$('[data-ai-messages]'),scroll=$('[data-ai-scroll]'),form=$('[data-ai-form]'),input=$('#ai-input');if(!panel)return;
  let responseTimer=null,responseVersion=0,pendingWait=null,previousFocus=null,recognition=null;
  const background=[$('[data-header]'),$('#main'),$('.site-footer'),$('.ai-island')].filter(Boolean);
  const actionHref=action=>{
    if(action.type==='call')return action.href===brand.phoneHref?action.href:null;
    if(action.type==='booking')return action.href===brand.officialBooking?action.href:null;
    if(action.type==='directions')return action.href===brand.map?action.href:null;
    if(action.type==='navigate')return /^\/[a-z0-9\-/]*$/.test(action.href||'')?action.href:null;
    if(action.type==='externalLink')return /^https:\/\//.test(action.href||'')?action.href:null;
    return null;
  };
  const appendStructuredText=(node,text)=>{String(text).split(brand.phone).forEach((part,index,parts)=>{if(part)node.append(document.createTextNode(part));if(index<parts.length-1){const phone=document.createElement('a');phone.href=brand.phoneHref;phone.className='message-phone';phone.textContent=brand.phone;node.append(phone)}})};
  const add=(text,who='assistant',followups=[],actions=[])=>{
    const nearBottom=scroll.scrollHeight-scroll.scrollTop-scroll.clientHeight<120;
    const m=document.createElement('div');m.className=`message ${who}`;appendStructuredText(m,text);
    if(actions.length){const row=document.createElement('div');row.className='ai-actions';actions.forEach(action=>{const href=actionHref(action);if(!href)return;const link=document.createElement('a');link.href=href;link.textContent=action.label;link.dataset.aiAction=action.type;if(/^https:\/\//.test(href)){link.target='_blank';link.rel='noopener'}row.append(link)});if(row.childElementCount)m.append(row)}
    if(followups.length){const row=document.createElement('div');row.className='quick-prompts';followups.forEach(label=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.aiQuestion=label;row.append(b)});m.append(row)}
    messages.append(m);if(nearBottom||who==='user')requestAnimationFrame(()=>scroll.scrollTop=scroll.scrollHeight);if(who==='assistant'&&prefs.voice)speak(text);return m;
  };
  const open=({welcome=false}={})=>{if(!panel.classList.contains('open'))previousFocus=document.activeElement;panel.classList.add('open');panel.setAttribute('aria-hidden','false');document.body.classList.add('ai-open');background.forEach(node=>node.inert=true);setState('expanded','Chat open');if(welcome)add('I’m ready to guide you. Ask about services, the doctors, your first visit, insurance, or booking.');setTimeout(()=>input.focus(),reduced?0:350)};
  const close=()=>{responseVersion++;clearTimeout(responseTimer);responseTimer=null;pendingWait?.remove();pendingWait=null;recognition?.abort?.();recognition=null;panel.classList.remove('open');panel.setAttribute('aria-hidden','true');document.body.classList.remove('ai-open');background.forEach(node=>node.inert=false);stopSpeech();previousFocus?.focus?.()};
  const submit=q=>{const value=q.trim();if(!value)return;open();responseVersion++;const version=responseVersion;clearTimeout(responseTimer);pendingWait?.remove();stopSpeech();add(value,'user');const context=input.dataset.context||'';input.value='';delete input.dataset.context;setState('thinking','Thinking');pendingWait=document.createElement('div');pendingWait.className='message assistant';pendingWait.textContent='Thinking…';messages.append(pendingWait);requestAnimationFrame(()=>scroll.scrollTop=scroll.scrollHeight);responseTimer=setTimeout(()=>{if(version!==responseVersion)return;const answer=respond(value,context);pendingWait?.remove();pendingWait=null;add(answer.text,'assistant',answer.followups||[],answer.actions||[]);setState('idle','Ready')},reduced?0:360)};
  const prepare=(q='',context='')=>{open();input.value=q;input.dataset.context=context;setTimeout(()=>{input.focus();input.setSelectionRange(input.value.length,input.value.length)},250)};
  window.KatyAI={open,close,prepare,submit};$$('[data-ai-open]').forEach(x=>on(x,'click',()=>open()));on($('[data-ai-close]'),'click',close);on(form,'submit',e=>{e.preventDefault();submit(input.value)});
  on(document,'click',e=>{const x=e.target.closest('[data-ai-question]');if(x)prepare(x.dataset.aiQuestion,x.dataset.aiContext||'')});
  on(panel,'click',e=>{if(e.target.closest('[data-ai-action="navigate"]'))close()});
  on(panel,'keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();return}if(e.key!=='Tab')return;const focusable=$$('a[href],button:not([disabled]),input:not([disabled])',panel).filter(node=>!node.hidden);if(!focusable.length)return;const first=focusable[0],last=focusable.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
  on($('[data-ai-speech]'),'click',()=>{prefs.voice=!prefs.voice&&speechOK;save();if(prefs.voice)speak('Voice guidance is now on.',{force:true});else stopSpeech();$('[data-ai-speech]').innerHTML=`<svg><use href="/icons/sprite.svg#sound"/></svg> Voice: ${prefs.voice?'on':'off'}`});
  on($('[data-ai-tour]'),'click',()=>{prefs.tour=!prefs.tour;if(prefs.tour&&speechOK)prefs.voice=true;save();$('[data-ai-tour]').innerHTML=`<svg><use href="/icons/sprite.svg#play"/></svg> Guided tour: ${prefs.tour?'on':'off'}`;if(prefs.tour)speak('Guided narration is now active.',{force:true})});
  on($('[data-ai-stop]'),'click',stopSpeech);
  const mic=$('[data-ai-voice]'),Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Recognition)mic.hidden=true;else on(mic,'click',()=>{recognition?.abort?.();recognition=new Recognition();recognition.lang='en-US';recognition.onstart=()=>setState('listening','Listening');recognition.onresult=e=>{input.value=e.results[0][0].transcript;setState('idle','Ready')};recognition.onerror=()=>setState('muted','Microphone unavailable');recognition.onend=()=>{recognition=null};recognition.start()});
  cleanups.push(()=>{responseVersion++;clearTimeout(responseTimer);recognition?.abort?.()});
}

function expectation(){
  const dialog=$('[data-expect-dialog]');if(!dialog)return;let chosen=null,origin=null;const close=()=>{dialog.close();origin?.focus()};
  on(document,'click',e=>{const b=e.target.closest('[data-expect-service]');if(!b)return;chosen=serviceBySlug(b.dataset.expectService);if(!chosen)return;origin=b;$('[data-expect-title]',dialog).textContent=`What to expect — ${chosen.name}`;$('[data-expect-copy]',dialog).textContent=chosen.expect;dialog.showModal()});
  on($('[data-expect-close]',dialog),'click',close);on($('[data-expect-read]',dialog),'click',()=>chosen&&speak(`${chosen.name}. ${chosen.expect}`,{force:true}));on($('[data-expect-ai]',dialog),'click',()=>{close();window.KatyAI.prepare(`Explain ${chosen.name} in simple terms.`,chosen.slug)});on(dialog,'cancel',e=>{e.preventDefault();close()});
}

function gallery(){
  const cards=$$('[data-gallery-item]'),viewer=$('[data-viewer]');if(!cards.length||!viewer)return;let index=0,zoom=1,startX=0,origin=null;const image=$('[data-viewer-image]',viewer);
  const render=()=>{const c=cards[index];image.src=c.dataset.src;image.alt=c.dataset.title;$('[data-viewer-title]',viewer).textContent=c.dataset.title;$('[data-viewer-copy]',viewer).textContent=c.dataset.copy;$('[data-viewer-count]',viewer).textContent=`${String(index+1).padStart(2,'0')} / ${cards.length}`;zoom=1;image.style.transform='scale(1)';$('[data-viewer-reset]',viewer).textContent='100%';if(prefs.voice)speak(`${c.dataset.title}. ${c.dataset.copy}`)};
  const open=i=>{index=i;origin=cards[i];render();viewer.showModal()};const close=()=>{stopSpeech();viewer.close();origin?.focus()};const step=d=>{index=(index+d+cards.length)%cards.length;render()};const scale=d=>{zoom=Math.max(1,Math.min(3,zoom+d));image.style.transform=`scale(${zoom})`;$('[data-viewer-reset]',viewer).textContent=`${Math.round(zoom*100)}%`};
  cards.forEach((c,i)=>on(c,'click',()=>open(i)));on($('[data-viewer-close]',viewer),'click',close);on($('[data-viewer-prev]',viewer),'click',()=>step(-1));on($('[data-viewer-next]',viewer),'click',()=>step(1));on($('[data-viewer-zoom-in]',viewer),'click',()=>scale(.25));on($('[data-viewer-zoom-out]',viewer),'click',()=>scale(-.25));on($('[data-viewer-reset]',viewer),'click',()=>{zoom=1;image.style.transform='scale(1)';$('[data-viewer-reset]',viewer).textContent='100%'});on(viewer,'keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});on(viewer,'touchstart',e=>startX=e.touches[0].clientX,{passive:true});on(viewer,'touchend',e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>50)step(d>0?-1:1)},{passive:true});on(viewer,'cancel',e=>{e.preventDefault();close()});galleryApi={open};
}

const escHtml=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function booking(){
  const form=$('[data-booking]');if(!form)return;const steps=$$('fieldset',form),progress=$('.progress i'),guide=$('[data-booking-guide]'),counter=$('[data-booking-step]');let step=0;
  const labels=['Let’s start with how the clinic can reach you.','What kind of care would you like to discuss?','Tell us when you would prefer to visit.','Review everything before you continue.','Choose an official way to contact the clinic.'];
  const data=()=>Object.fromEntries(new FormData(form));const inquiry=()=>{const d=data();return `Katy Family Dentists appointment inquiry\n\nName: ${d.firstName||''} ${d.lastName||''}\nEmail: ${d.email||''}\nPhone: ${d.phone||''}\nTreatment: ${d.treatment||''}\nPreferred date: ${d.date||'No preference'}\nPreferred time: ${d.time||'No preference'}\nQuestion: ${d.message||'None'}\n\nPlease let me know the available appointment options.`};
  const show=n=>{step=n;steps.forEach((x,i)=>x.hidden=i!==n);progress.style.setProperty('--progress',`${(n+1)*20}%`);counter.textContent=`Step ${n+1} of 5`;guide.textContent=labels[n];if(n===3){const d=data();$('[data-review]').innerHTML=[['Name',`${d.firstName} ${d.lastName}`],['Email',d.email],['Phone',d.phone],['Treatment',d.treatment],['Preferred date',d.date||'No preference'],['Preferred time',d.time]].map(x=>`<div><span>${x[0]}</span><strong>${escHtml(x[1]||'')}</strong></div>`).join('')}scrollTo({top:form.getBoundingClientRect().top+scrollY-100,behavior:'smooth'})};
  $$('[data-next]',form).forEach(b=>on(b,'click',()=>{const required=$$('[required]',steps[step]);if(required.some(x=>!x.reportValidity()))return;show(Math.min(4,step+1))}));$$('[data-back]',form).forEach(b=>on(b,'click',()=>show(Math.max(0,step-1))));
  on($('[data-booking-copy]',form),'click',async()=>{try{await navigator.clipboard.writeText(inquiry());$('[data-copy-status]').textContent='Inquiry copied. Review it before sharing.'}catch{$('[data-copy-status]').textContent='Copy was unavailable in this browser.'}});
}

function rotatingPrompt(){const prompts=['How can I help?','Ask about Invisalign','Prepare your first visit','Explore dental implants','Find insurance information'];let i=0;const id=setInterval(()=>{const el=$('[data-ai-prompt]');if(el&&aiState!=='speaking')el.textContent=prompts[++i%prompts.length]},3500);cleanups.push(()=>clearInterval(id))}

function init(){cleanups.forEach(f=>f());cleanups=[];header();intro();reveals();pointerEffects();microSound();filters();ai();expectation();gallery();booking();rotatingPrompt();scrollTo(0,0)}

async function navigate(href,push=true){const url=new URL(href,location.href);if(url.origin!==location.origin){location.href=url.href;return}stopSpeech();const wipe=$('.transition-wipe');wipe?.classList.add('active');await new Promise(r=>setTimeout(r,reduced?0:340));try{const res=await fetch(url.pathname);if(!res.ok)throw Error();const next=new DOMParser().parseFromString(await res.text(),'text/html');document.title=next.title;$('#main').replaceWith($('#main',next));document.body.dataset.route=url.pathname;if(push)history.pushState({},'',url.pathname);init()}catch{location.href=url.href}finally{setTimeout(()=>wipe?.classList.remove('active'),reduced?0:450)}}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||a.target==='_blank'||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);if(u.origin===location.origin){e.preventDefault();navigate(u.href)}});window.addEventListener('popstate',()=>navigate(location.href,false));
init();
