document.getElementById("year").textContent = new Date().getFullYear();

/* form */
const contactForm=document.getElementById("contactForm"),submitBtn=document.getElementById("submitBtn"),btnIcon=document.getElementById("btnIcon"),btnText=document.getElementById("btnText"),formStatus=document.getElementById("formStatus");
contactForm.addEventListener("submit",async(e)=>{
  e.preventDefault();submitBtn.disabled=true;btnIcon.className="fa-solid fa-spinner fa-spin";btnText.textContent="Sending...";formStatus.style.display="none";
  try{
    const res=await fetch("https://formsubmit.co/ajax/selaki198@gmail.com",{method:"POST",headers:{"Accept":"application/json"},body:new FormData(contactForm)});
    if(!res.ok) throw 0;
    btnIcon.className="fa-solid fa-check";btnText.textContent="Sent!";formStatus.className="form-status ok";formStatus.innerHTML='<i class="fa-solid fa-circle-check"></i> Message sent!';contactForm.reset();
    setTimeout(()=>{submitBtn.disabled=false;btnIcon.className="fa-solid fa-paper-plane";btnText.textContent="Send message"},2500);
  }catch{
    submitBtn.disabled=false;btnIcon.className="fa-solid fa-triangle-exclamation";btnText.textContent="Try again";
    formStatus.className="form-status err";formStatus.innerHTML='<i class="fa-solid fa-circle-exclamation"></i> Could not send. Email selaki198@gmail.com';
  }
});

/* reveals */
const io=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")})},{threshold:.12,rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".reveal,.fluid,.section-title").forEach(el=>io.observe(el));

/* mobile menu — compact dropdown */
const ham=document.getElementById("ham"),mnav=document.getElementById("mnav");
ham.onclick=e=>{e.stopPropagation();mnav.classList.toggle("on")};
mnav.querySelectorAll("a").forEach(a=>a.onclick=()=>mnav.classList.remove("on"));
document.addEventListener("click",e=>{
  if(!mnav.contains(e.target) && !ham.contains(e.target)) mnav.classList.remove("on");
});

/* extra: hard-stop iOS pinch zoom just in case */
document.addEventListener('gesturestart', e=>e.preventDefault());
document.addEventListener('dblclick', e=>e.preventDefault(), {passive:false});

/* music */
const YT_API_KEY="AIzaSyCSoHoz7LOMSCIC8sslhafFPu7TXFZqUlw";
const DEFAULT_ID="jfKfPfyJRdk";
const gadget=document.getElementById("gadget"),pblur=document.getElementById("pblur"),gBg=document.getElementById("gBg"),gOrb=document.getElementById("gOrb"),gArt=document.getElementById("gArt"),gTitle=document.getElementById("gTitle"),gArtist=document.getElementById("gArtist"),playIcon=document.getElementById("playIcon"),muteIcon=document.getElementById("muteIcon"),gSearch=document.getElementById("gSearch"),gResults=document.getElementById("gResults");
let yt,ready=false,playing=false,muted=false,curId=DEFAULT_ID,hist=[{id:DEFAULT_ID,title:"Lofi Girl",artist:"Chill Beats"}],hIdx=0;
function extractId(u){u=(u||"").trim();if(/^[\w-]{11}$/.test(u))return u;const m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|shorts\/|live\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);return m?m[1]:null}
function setCover(id){const url=`https://img.youtube.com/vi/${id}/mqdefault.jpg`;gBg.style.backgroundImage=`url("${url}")`;gOrb.style.backgroundImage=`url("${url}")`;gArt.src=url}
function loadTrack(id,title,artist){if(!ready)return;curId=id;gTitle.textContent=title||"Loading…";gArtist.textContent=artist||"";setCover(id);if(hIdx<hist.length-1)hist=hist.slice(0,hIdx+1);hist.push({id,title:title||"",artist:artist||""});hIdx=hist.length-1;yt.loadVideoById({videoId:id});gResults.innerHTML="";gSearch.value=""}
const tag=document.createElement("script");tag.src="https://www.youtube.com/iframe_api";document.head.appendChild(tag);
window.onYouTubeIframeAPIReady=function(){
  yt=new YT.Player("ytPlayer",{height:"200",width:"200",videoId:curId,playerVars:{autoplay:0,controls:0,playsinline:1,rel:0,modestbranding:1},
    events:{
      onReady:()=>{ready=true;yt.setVolume(35);setCover(curId);gTitle.textContent="Lofi Girl";gArtist.textContent="Ready — tap to start"},
      onStateChange:(e)=>{
        if(e.data===YT.PlayerState.PLAYING){playing=true;playIcon.className="fa-solid fa-pause";gadget.classList.add("playing");try{const v=yt.getVideoData();if(v?.title)gTitle.textContent=v.title;if(v?.author)gArtist.textContent=v.author;if(v?.video_id)setCover(v.video_id)}catch{}}
        else if(e.data===YT.PlayerState.PAUSED){playing=false;playIcon.className="fa-solid fa-play";gadget.classList.remove("playing")}
        else if(e.data===YT.PlayerState.ENDED){try{yt.seekTo(0,true);yt.playVideo()}catch{}}
      },
      onError:()=>{gTitle.textContent="Unavailable";gArtist.textContent="Try another song"}
    }});
};
function openG(){gadget.classList.remove("collapsed");pblur.classList.add("on")}
function closeG(){gadget.classList.add("collapsed");pblur.classList.remove("on");gResults.innerHTML=""}
gadget.addEventListener("click",()=>{if(gadget.classList.contains("collapsed"))openG()});
pblur.addEventListener("click",closeG);
document.getElementById("gClose").onclick=e=>{e.stopPropagation();closeG()};
document.getElementById("gPlay").onclick=e=>{e.stopPropagation();if(!ready)return;playing?yt.pauseVideo():yt.playVideo()};
document.getElementById("gPrev").onclick=e=>{e.stopPropagation();if(hIdx>0){hIdx--;const t=hist[hIdx];loadTrack(t.id,t.title,t.artist)}};
document.getElementById("gNext").onclick=e=>{e.stopPropagation();if(hIdx<hist.length-1){hIdx++;const t=hist[hIdx];loadTrack(t.id,t.title,t.artist)}else{const r=["jfKfPfyJRdk","4xDzrJKXOOY","Dx5qFachd3A","rUxyKA_-grg"];loadTrack(r[Math.random()*r.length|0],"Random vibe","Mix")}};
document.getElementById("gMute").onclick=e=>{e.stopPropagation();if(!ready)return;muted=!muted;if(muted){yt.mute();muteIcon.className="fa-solid fa-volume-xmark"}else{yt.unMute();muteIcon.className="fa-solid fa-volume-high"}};
let started=false;function unlock(){if(!started&&ready){yt.playVideo();started=true}}
addEventListener("click",unlock,{once:true});addEventListener("touchstart",unlock,{once:true});addEventListener("scroll",unlock,{once:true});
let timer=null;
gSearch.addEventListener("click",e=>e.stopPropagation());
gSearch.addEventListener("input",()=>{
  clearTimeout(timer);const val=gSearch.value.trim();if(!val){gResults.innerHTML="";return}
  const id=extractId(val);
  if(id){gResults.innerHTML=`<div class="g-item" id="directPlay"><img src="https://img.youtube.com/vi/${id}/default.jpg"><div style="min-width:0"><div class="t">Play pasted link</div><div class="a">Direct load</div></div></div>`;document.getElementById("directPlay").onclick=()=>loadTrack(id,"Custom track","Link");return}
  timer=setTimeout(()=>searchSongs(val),350);
});
function searchSongs(q){
  if(!YT_API_KEY){gResults.innerHTML=`<div class="g-msg">Paste a YouTube link or set API key.</div>`;return}
  gResults.innerHTML=`<div class="g-msg"><i class="fa-solid fa-spinner fa-spin"></i> Searching…</div>`;
  fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=8&videoCategoryId=10&q=${encodeURIComponent(q)}&key=${YT_API_KEY}`)
  .then(r=>r.json()).then(data=>{
    if(!data.items?.length){gResults.innerHTML=`<div class="g-msg">No results</div>`;return}
    gResults.innerHTML="";
    data.items.forEach(item=>{
      const id=item.id.videoId,title=(item.snippet.title||"").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'"),artist=item.snippet.channelTitle||"YouTube",thumb=item.snippet.thumbnails?.default?.url||`https://img.youtube.com/vi/${id}/default.jpg`;
      const div=document.createElement("div");div.className="g-item";
      div.innerHTML=`<img src="${thumb}"><div style="min-width:0;flex:1"><div class="t">${title}</div><div class="a">${artist}</div></div>`;
      div.onclick=()=>loadTrack(id,title,artist);gResults.appendChild(div);
    });
  }).catch(()=>{gResults.innerHTML=`<div class="g-msg">Search failed</div>`});
}
