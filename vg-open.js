/* Opening video + login panel (sirf web app) */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const KEY='celux-store-auth',stored=()=>{try{return !!localStorage.getItem(KEY)}catch(e){return false}};
let auto=false;try{auto=!!sessionStorage.getItem('vg_intro_skip')&&stored();sessionStorage.removeItem('vg_intro_skip')}catch(e){}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const css=document.createElement('style');
css.textContent=`
#vop{position:fixed;inset:0;z-index:2147483200;background:#000;overflow:hidden;font:500 15px 'Red Hat Display',system-ui,sans-serif;color:#fff;touch-action:manipulation}
#vop video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#vop .sh{position:absolute;inset:0;background:radial-gradient(120% 55% at 0 0,#000e,#0000 70%),radial-gradient(75% 40% at 100% 0,#000d,#0000 70%),radial-gradient(75% 40% at 0 100%,#000d,#0000 70%),radial-gradient(75% 40% at 100% 100%,#000d,#0000 70%),linear-gradient(#0000 55%,#000d 82%,#000)}
#vop .br{position:absolute;left:18px;top:calc(env(safe-area-inset-top) + 18px);display:flex;align-items:center;gap:10px;font-weight:900;font-size:22px}
#vop .br img{width:40px;height:40px;border-radius:12px}
#vop .snd{position:absolute;left:50%;top:50%;translate:-50% -50%;height:54px;padding:0 28px;white-space:nowrap;border:0;border-radius:99px;background:#fff;color:#000;font:900 16px 'Red Hat Display',system-ui}
#vop .ft{position:absolute;left:24px;right:24px;bottom:calc(env(safe-area-inset-bottom) + 30px);text-align:center}
#vop h2{margin:0;font-size:30px;font-weight:900}#vop p{margin:6px 0 18px;color:#bbb}
#vop .b{width:100%;max-width:420px;height:58px;border:0;border-radius:99px;background:#fff;color:#000;font:900 17px 'Red Hat Display',system-ui}
#vop .b:active{transform:scale(.96)}
#vop .pn{position:absolute;inset:0;background:#0d0b0b;overflow-y:auto;text-align:center;visibility:hidden}
#vop .art{height:46vh;background:url(a/login-art.webp) top center/cover;-webkit-mask:linear-gradient(#000 70%,#0000);mask:linear-gradient(#000 70%,#0000)}
#vop .fm{max-width:420px;margin:-20px auto 0;padding:0 22px calc(env(safe-area-inset-bottom) + 24px);position:relative;display:grid;gap:12px}
#vop input{height:54px;border-radius:16px;border:0;background:#1f1d1d;color:#fff;padding:0 18px;font-size:16px}
#vop .l{background:none;border:0;color:#ffc21a;font-weight:700;padding:8px}
#vop .dc{background:#5865f2;color:#fff}#vop .x{position:absolute;right:14px;top:calc(env(safe-area-inset-top) + 14px);width:40px;height:40px;border-radius:50%;border:0;background:#000a;color:#fff}
#vop .snd{background:#fff;color:#000}#vop .go{background:#f4efd8;color:#111}#vop .go,#vop .snd{box-shadow:none}
#vop .br{font-size:18px}#vop .br img{width:28px;height:28px}#vop .snd{height:40px;padding:0 18px;font-size:13px}#vop .b.ok,#vop .b.dc{height:46px;font-size:14px}#vop .x{width:32px;height:32px}
#vop .br img{border-radius:0}#vop .pn{background:#6e0d0d;border-radius:28px 28px 0 0}
#vop input{background:#0006;border:1px solid #ffc21a66}#vop .ok{background:#ffc21a;color:#3a0505}#vop .dc{background:#168fe0}
#vop video{transition:filter .9s ease,scale .9s ease}#vop video.dim{filter:blur(18px) brightness(.6);scale:1.12}
#vop .pn{inset:calc(env(safe-area-inset-top) + 12px) 12px calc(env(safe-area-inset-bottom) + 12px);border-radius:36px;will-change:transform,filter,opacity}
#vop .art{height:40vh;border-radius:36px 36px 0 0}`;
document.head.append(css);
const el=document.createElement('div');el.id='vop';
el.innerHTML=`<video src="a/open.mp4" autoplay loop muted playsinline></video><div class="sh"></div>
<div class="br"><img src="a/logo.png" alt="">CÉLUX</div><button class="snd">Tap for sound</button>
<div class="ft"><h2>Welcome to CÉLUX</h2><p>BGMI, Discord, GFX aur bahut kuch</p><button class="b go">Get started</button></div>
<div class="pn" role="dialog" aria-label="Login"><div class="art"></div><button class="x" aria-label="Close">✕</button>
<div class="fm"><h2>Let's get started</h2><input class="nm" placeholder="Your name" hidden><input class="em" type="email" placeholder="Enter your email" autocomplete="email"><input class="pw" type="password" placeholder="Password (6+)" autocomplete="current-password">
<button class="b ok">Log in ›</button><button class="b dc">Continue with Discord</button><button class="l sw">New here? Create account</button><p class="msg" role="status"></p></div></div>`;
document.body.append(el);
const $=s=>el.querySelector(s),v=$('video'),pn=$('.pn'),snd=$('.snd');

/* sound: lowpass + gain se "door se aa raha hai" wala effect */
let ac,lp,gn;
const audio=()=>{if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();lp=ac.createBiquadFilter();gn=ac.createGain();lp.frequency.value=18000;ac.createMediaElementSource(v).connect(lp).connect(gn).connect(ac.destination)}catch(e){}}ac&&ac.resume()};
const tune=(f,g,t=.8)=>{if(!ac)return;const n=ac.currentTime;for(const [p,to] of [[lp.frequency,f],[gn.gain,g]]){p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.linearRampToValueAtTime(to,n+t)}};
const sound=on=>{if(on)audio();v.muted=!on;if(on)snd.remove();v.play().catch(()=>{})};
snd.onclick=()=>sound(true);
el.addEventListener('click',e=>{if(!ac)sound(true)},{capture:true});
const play=()=>{if(el.isConnected&&v.paused){ac&&ac.resume();v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}};const dog=setInterval(()=>el.isConnected?play():clearInterval(dog),700);v.onended=()=>{v.currentTime=0;play()};v.muted=true;play();v.oncanplay=play;v.onpause=()=>setTimeout(play,200);document.addEventListener('visibilitychange',play);document.addEventListener('touchstart',play,{passive:true});

/* button se stretch hota hua rounded popup */
const from=()=>{const r=$('.go').getBoundingClientRect();return `inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 30px)`};
const EASE='cubic-bezier(.16,1,.3,1)';
const BIG={opacity:1,transform:'none',filter:'blur(0px)'},SMALL={opacity:0,transform:'scale(.6)',filter:'blur(22px)'};
const open=()=>{pn.style.visibility='visible';v.classList.add('dim');tune(500,.3);if(!calm)pn.animate([SMALL,{opacity:1,offset:.45},BIG],{duration:1000,easing:EASE})};
const close=()=>{v.classList.remove('dim');tune(18000,1);const done=()=>pn.style.visibility='hidden';if(calm)return done();pn.animate([BIG,SMALL],{duration:600,easing:EASE}).onfinish=done};
/* main screen: video zoom + blur hoke upar, fade out, sound door */
const launch=()=>{tune(250,0,1);el.style.pointerEvents='none';el.animate(calm?[{opacity:1},{opacity:0}]:[{opacity:1,filter:'blur(0px)',transform:'none',borderRadius:'0px'},{opacity:0,filter:'blur(24px)',transform:'translateY(-22%) scale(.68)',borderRadius:'56px'}],{duration:1000,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).onfinish=()=>{v.onpause=null;v.pause();ac&&ac.close();el.remove()}};
$('.go').onclick=()=>stored()?launch():open();
$('.x').onclick=close;
if(auto)setTimeout(launch,400);

let db;const sb=()=>db||(window.supabase&&(db=supabase.createClient('https://hystmogolhpllqmtnyso.supabase.co','sb_publishable_lH7WFpaGEBnmzM_bMqGNKg_dzcKOJKL',{auth:{storageKey:KEY}})));
const say=m=>$('.msg').textContent=m,done=()=>{try{sessionStorage.setItem('vg_intro_skip','1')}catch(e){}location.reload()};
let up=false;
$('.sw').onclick=()=>{up=!up;$('.nm').hidden=!up;$('.ok').textContent=up?'Create account ›':'Log in ›';$('.sw').textContent=up?'Already have an account? Log in':'New here? Create account';say('')};
$('.ok').onclick=async e=>{const b=e.target,email=$('.em').value.trim(),password=$('.pw').value;
 if(!email||password.length<6)return say('Email aur 6+ character ka password daalein.');
 if(!sb())return say('Load ho raha hai, ek baar phir tap karein.');
 b.disabled=true;say('Ruko…');
 try{const r=up?await db.auth.signUp({email,password,options:{data:{username:($('.nm').value.trim()||email.split('@')[0]).replace(/\W/g,'').slice(0,5)+Math.floor(100+Math.random()*900)}}}):await db.auth.signInWithPassword({email,password});
  if(r.error)say(r.error.message);else if(r.data.session)return done();else say('Email confirm karein, phir yahan log in karein.')}catch(x){say('Network error. Dobara try karein.')}
 b.disabled=false};
$('.dc').onclick=async()=>{if(!sb())return say('Load ho raha hai, ek baar phir tap karein.');
 try{localStorage.setItem('vg_back',Date.now())}catch(e){}
 const solo=matchMedia('(display-mode:standalone)').matches||navigator.standalone;
 const {data,error}=await db.auth.signInWithOAuth({provider:'discord',options:{scopes:'identify email',redirectTo:new URL('auth.html',location.href).href,skipBrowserRedirect:true}});
 if(error||!data.url)return say('Discord login failed. Dobara try karein.');
 if(solo){try{localStorage.setItem('vg_popup',Date.now())}catch(e){}
  if(window.open(data.url,'_blank')){say('Login window mein log in karein, phir wapas aayein.');const t=setInterval(()=>{if(stored()){clearInterval(t);done()}},500);return}}
 location.href=data.url};
})();
