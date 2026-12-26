const slides=[...document.querySelectorAll(".slide")];
const dotsWrap=document.getElementById("slideDots");
let current=0;
slides.forEach((slide,i)=>{const dot=document.createElement("button");dot.setAttribute("aria-label",`Go to ${slide.dataset.title}`);if(i===0)dot.classList.add("active");dot.addEventListener("click",()=>showSlide(i));dotsWrap.appendChild(dot)});
const slideDots=[...dotsWrap.querySelectorAll("button")];
function showSlide(index){
  const next=(index+slides.length)%slides.length;
  slides[current].classList.remove("active");
  slides[current].classList.toggle("exit-left",next>current);
  setTimeout(()=>slides.forEach(s=>s.classList.remove("exit-left")),600);
  current=next;slides[current].classList.add("active");
  slideDots.forEach((d,i)=>d.classList.toggle("active",i===current));
  document.getElementById("slideNumber").textContent=String(current+1).padStart(2,"0");
  document.getElementById("progressBar").style.width=`${(current+1)/slides.length*100}%`;
  document.getElementById("sideCaption").textContent=slides[current].dataset.title.toUpperCase();
  document.getElementById("prevSlide").disabled=current===0;
  document.getElementById("nextSlide").disabled=current===slides.length-1;
}
document.getElementById("prevSlide").addEventListener("click",()=>showSlide(current-1));
document.getElementById("nextSlide").addEventListener("click",()=>showSlide(current+1));
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key===" "){e.preventDefault();showSlide(current+1)}if(e.key==="ArrowLeft"){showSlide(current-1)}});
let touchX=0;document.getElementById("deck").addEventListener("touchstart",e=>touchX=e.changedTouches[0].screenX,{passive:true});
document.getElementById("deck").addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>55)showSlide(current+(dx<0?1:-1))},{passive:true});
showSlide(0);

// Replace these sample image URLs and captions with your own couple memories.
const memories=[
 {src:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85",caption:"A moment to remember"},
 {src:"https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1100&q=85",caption:"Our beautiful beginning"},
 {src:"https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1100&q=85",caption:"Forever starts here"}
];
let photo=0;
const img=document.getElementById("memoryImage"),caption=document.getElementById("memoryCaption"),count=document.getElementById("photoCount");
const photoDots=[...document.querySelectorAll("#memoryDots button")];
function showPhoto(i){photo=(i+memories.length)%memories.length;img.style.opacity="0";setTimeout(()=>{img.src=memories[photo].src;caption.textContent=memories[photo].caption;count.textContent=`${String(photo+1).padStart(2,"0")} / ${String(memories.length).padStart(2,"0")}`;img.style.opacity="1"},150);photoDots.forEach((d,n)=>d.classList.toggle("selected",n===photo))}
document.getElementById("prevPhoto").addEventListener("click",()=>showPhoto(photo-1));
document.getElementById("nextPhoto").addEventListener("click",()=>showPhoto(photo+1));
photoDots.forEach((d,i)=>d.addEventListener("click",()=>showPhoto(i)));
img.style.transition="opacity .25s";

// Floating decorative sparkles.
const field=document.querySelector(".sparkle-field");
for(let i=0;i<18;i++){const s=document.createElement("span");s.className="sparkle";s.textContent=i%3===0?"✦":"·";s.style.left=Math.random()*100+"%";s.style.bottom="-20px";s.style.fontSize=(8+Math.random()*12)+"px";s.style.animationDuration=(10+Math.random()*12)+"s";s.style.animationDelay=(Math.random()*12)+"s";field.appendChild(s)}

// Set this to the exact venue address before publishing.
const venueAddress="The Blue Garden, Yangon, Myanmar";
document.getElementById("mapLink").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(venueAddress);

// Optional licensed/owned music.mp3 beside index.html.
const music=document.getElementById("bgMusic"),musicBtn=document.getElementById("musicToggle");let playing=false;
musicBtn.addEventListener("click",async()=>{if(!playing){try{await music.play();playing=true;musicBtn.innerHTML='♫ <span>Music on</span>'}catch(e){musicBtn.innerHTML='♫ <span>Add music.mp3</span>'}}else{music.pause();playing=false;musicBtn.innerHTML='♫ <span>Music off</span>'}});
