const menuButton=document.querySelector('.menu-toggle');const navLinks=document.querySelector('.nav-links');menuButton?.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});navLinks?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');if(menuButton)menuButton.textContent='☰'}));
const slides=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.slide-dots button')],count=document.querySelector('.slide-count');let current=0,timer;function showSlide(index){current=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('active',i===current));dots.forEach((dot,i)=>dot.classList.toggle('active',i===current));if(count)count.innerHTML=String(current+1).padStart(2,'0')+' <i>/</i> 03'}function restart(){clearInterval(timer);timer=setInterval(()=>showSlide(current+1),6000)}document.querySelector('.next')?.addEventListener('click',()=>{showSlide(current+1);restart()});document.querySelector('.prev')?.addEventListener('click',()=>{showSlide(current-1);restart()});dots.forEach((dot,i)=>dot.addEventListener('click',()=>{showSlide(i);restart()}));if(slides.length>1)restart();
const track=document.querySelector('.service-track');document.querySelector('.service-next')?.addEventListener('click',()=>track?.scrollBy({left:track.clientWidth*.82,behavior:'smooth'}));document.querySelector('.service-prev')?.addEventListener('click',()=>track?.scrollBy({left:-track.clientWidth*.82,behavior:'smooth'}));const progress=document.querySelector('.slider-progress span');track?.addEventListener('scroll',()=>{const max=track.scrollWidth-track.clientWidth;const pct=max>0?Math.max(25,100*track.scrollLeft/max):100;if(progress)progress.style.width=pct+'%'});
document.querySelectorAll('.faq-list details').forEach(item=>{const icon=item.querySelector('summary span');const sync=()=>{if(icon)icon.textContent=item.open?'−':'＋'};sync();item.addEventListener('toggle',sync)});

/* eLearning-style scroll reveal: sections animate into view as visitors scroll */
(()=>{
  const revealTargets=[
    '.who .photo-stack','.who .copy',
    '.g2k-intro','.g2k-detail',
    '.center-head','.service-card',
    '.process-lead','.step-grid article',
    '.feature-image','.feature-copy',
    '.what-grid .copy','.what-image',
    '.university-showcase .uni-card',
    '.method-image','.method-grid .copy',
    '.stats-heading','.stats-grid article',
    '.serve-grid .copy','.serve-image',
    '.why-image','.why-grid .copy',
    '.callout-photo','.callout-copy',
    '.testimonial-grid article',
    '.faq-image','.faq-list details',
    '.closing-line .wrap',
    '.about-intro-image','.about-intro-copy','.about-purpose-card',
    '.about-band-copy','.about-band-image','.about-values-grid article',
    '.about-steps-lead','.about-step-list article','.about-audience-copy','.about-audience-image',
    '.about-contact-inner'
  ];
  const nodes=[...new Set(revealTargets.flatMap(selector=>document.querySelectorAll(selector)))];
  nodes.forEach((node,index)=>{
    node.classList.add('scroll-reveal');
    const parent=node.parentElement;
    const siblings=parent?[...parent.children].filter(el=>el.classList.contains('scroll-reveal')):[];
    const position=siblings.indexOf(node);
    if(position>=0) node.style.setProperty('--reveal-delay',Math.min(position,5)*90+'ms');
  });
  if(!('IntersectionObserver' in window)){nodes.forEach(node=>node.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}
    });
  },{threshold:0.12,rootMargin:'0px 0px -45px 0px'});
  nodes.forEach(node=>observer.observe(node));
})();

/* Mobile service submenu */
document.querySelectorAll('.nav-subtoggle').forEach(button=>button.addEventListener('click',()=>{
 const menu=button.parentElement.querySelector('.nav-drop-menu');
 const open=menu?.classList.toggle('submenu-open')||false;
 button.setAttribute('aria-expanded',String(open));
 button.textContent=open?'−':'＋';
}));

/* Homepage service-experience carousel controls */
document.querySelectorAll('.experience-slider').forEach(slider=>{
 const track=slider.querySelector('.experience-track');
 const previous=slider.querySelector('.experience-prev');
 const next=slider.querySelector('.experience-next');
 const move=direction=>{
  const card=track?.querySelector('.experience-card');
  if(!card)return;
  const gap=parseFloat(getComputedStyle(track).columnGap)||16;
  track.scrollBy({left:direction*(card.getBoundingClientRect().width+gap),behavior:'smooth'});
 };
 previous?.addEventListener('click',()=>move(-1));
 next?.addEventListener('click',()=>move(1));
});

/* Homepage testimonial carousel controls */
document.querySelectorAll('.testimonial-showcase').forEach(showcase=>{
 const track=showcase.querySelector('.testimonial-showcase-track');
 const move=direction=>{
  const card=track?.querySelector('.testimonial-quote');
  if(!card)return;
  const gap=parseFloat(getComputedStyle(track).columnGap)||18;
  track.scrollBy({left:direction*(card.getBoundingClientRect().width+gap),behavior:'smooth'});
 };
 showcase.querySelector('.testimonial-prev')?.addEventListener('click',()=>move(-1));
 showcase.querySelector('.testimonial-next')?.addEventListener('click',()=>move(1));
});
