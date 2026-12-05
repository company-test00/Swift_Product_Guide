const navLinks=[...document.querySelectorAll('.nav-link')];
const sections=[...document.querySelectorAll('main section[id]')];
const crumb=document.getElementById('currentCrumb');
const sidebar=document.getElementById('sidebar');
document.getElementById('menuToggle')?.addEventListener('click',()=>sidebar.classList.toggle('open'));
navLinks.forEach(link=>link.addEventListener('click',()=>{sidebar.classList.remove('open');navLinks.forEach(x=>x.classList.remove('active'));link.classList.add('active');}));
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const id=entry.target.id;
      navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+id));
      const active=navLinks.find(link=>link.getAttribute('href')==='#'+id);
      if(active&&crumb) crumb.textContent=active.textContent.trim();
    }
  });
},{rootMargin:'-20% 0px -68% 0px'});
sections.forEach(section=>observer.observe(section));

const searchInput=document.getElementById('searchInput');
const searchResults=document.getElementById('searchResults');
const searchable=[...document.querySelectorAll('main section[id]')].map(section=>({
  id:section.id,
  title:section.querySelector('h2')?.textContent||section.id,
  text:section.innerText.toLowerCase()
}));
searchInput?.addEventListener('input',()=>{
  const q=searchInput.value.trim().toLowerCase();
  if(!q){searchResults.hidden=true;return;}
  const matches=searchable.filter(item=>(item.title+' '+item.text).toLowerCase().includes(q)).slice(0,8);
  searchResults.innerHTML=matches.length?matches.map(item=>`<a href="#${item.id}">${item.title} <span style="float:right;color:#9da5b7">↗</span></a>`).join(''):'<p>No matching guide sections found.</p>';
  searchResults.hidden=false;
});
document.addEventListener('click',e=>{
  if(!searchResults.contains(e.target)&&!searchInput?.contains(e.target))searchResults.hidden=true;
});
searchResults.addEventListener('click',e=>{if(e.target.closest('a'))searchResults.hidden=true;});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchInput?.focus();}
  if(e.key==='Escape'){searchResults.hidden=true;sidebar.classList.remove('open');}
});


/* Responsive screenshot carousels with reliable end-of-track indexing */
const sliderInstances = [];
document.querySelectorAll('[data-slider]').forEach(slider=>{
  const track=slider.querySelector('[data-slide-track]');
  const cards=[...slider.querySelectorAll('.capturer-shot')];
  const count=slider.querySelector('.capturer-slide-count');
  const prev=slider.querySelector('[data-slide-prev]');
  const next=slider.querySelector('[data-slide-next]');
  const progress=slider.querySelector('.capturer-slider-progress span');
  if(!track||!cards.length||!count)return;

  let activeIndex=0;
  let ticking=false;
  const reducedMotion=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxScroll=()=>Math.max(0,track.scrollWidth-track.clientWidth);
  const nearestCardIndex=()=>{
    const max=maxScroll();
    // At the end of the track the final card may not reach the left snap edge.
    // Explicitly map the clamped end position to the final item.
    if(max>0 && track.scrollLeft>=max-3) return cards.length-1;
    const trackRect=track.getBoundingClientRect();
    const leftPadding=parseFloat(getComputedStyle(track).paddingLeft)||0;
    const anchor=trackRect.left+leftPadding;
    let best=0, distance=Infinity;
    cards.forEach((card,index)=>{
      const d=Math.abs(card.getBoundingClientRect().left-anchor);
      if(d<distance){distance=d;best=index;}
    });
    return best;
  };
  const render=(index)=>{
    activeIndex=Math.max(0,Math.min(cards.length-1,index));
    cards.forEach((card,i)=>card.classList.toggle('is-active',i===activeIndex));
    count.textContent=`${String(activeIndex+1).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
    if(prev)prev.disabled=activeIndex===0;
    if(next)next.disabled=activeIndex===cards.length-1;
    if(progress)progress.style.width=`${((activeIndex+1)/cards.length)*100}%`;
  };
  const onScroll=()=>{
    if(ticking)return;
    ticking=true;
    requestAnimationFrame(()=>{
      render(nearestCardIndex());
      ticking=false;
    });
  };
  const scrollToCard=(index)=>{
    const target=cards[index];
    const trackRect=track.getBoundingClientRect();
    const targetRect=target.getBoundingClientRect();
    const paddingLeft=parseFloat(getComputedStyle(track).paddingLeft)||0;
    const desired=track.scrollLeft+(targetRect.left-trackRect.left)-paddingLeft;
    const left=Math.max(0,Math.min(maxScroll(),desired));
    render(index);
    track.scrollTo({left,behavior:reducedMotion()?'auto':'smooth'});
    // Re-render after the browser has clamped the final card to the end.
    if(index===cards.length-1) setTimeout(()=>render(cards.length-1),reducedMotion()?0:420);
  };
  prev?.addEventListener('click',()=>scrollToCard(activeIndex-1));
  next?.addEventListener('click',()=>scrollToCard(activeIndex+1));
  track.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  sliderInstances.push({slider,cards,render,scrollToCard,get activeIndex(){return activeIndex;}});
  render(0);
});

/* In-page screenshot lightbox: keeps the visitor on the guide page. */
const lightbox=document.getElementById('screenshotLightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxTitle=document.getElementById('lightboxTitle');
const lightboxCounter=document.getElementById('lightboxCounter');
const lightboxDescription=document.getElementById('lightboxDescription');
const lightboxPrev=document.getElementById('lightboxPrev');
const lightboxNext=document.getElementById('lightboxNext');
let lightboxItems=[];
let lightboxIndex=0;
let lastFocusedElement=null;
const showLightboxItem=(index)=>{
  if(!lightboxItems.length)return;
  lightboxIndex=(index+lightboxItems.length)%lightboxItems.length;
  const card=lightboxItems[lightboxIndex];
  const img=card.querySelector('img');
  const title=card.querySelector('figcaption b')?.textContent||'Screenshot preview';
  const description=card.querySelector('figcaption span')?.textContent||'';
  lightboxImage.src=img.currentSrc||img.src;
  lightboxImage.alt=img.alt||title;
  lightboxTitle.textContent=title;
  lightboxCounter.textContent=`${String(lightboxIndex+1).padStart(2,'0')} / ${String(lightboxItems.length).padStart(2,'0')}`;
  lightboxDescription.textContent=description;
  lightboxPrev.disabled=lightboxItems.length<2;
  lightboxNext.disabled=lightboxItems.length<2;
};
const openLightbox=(card)=>{
  const slider=card.closest('[data-slider]');
  lightboxItems=[...slider.querySelectorAll('.capturer-shot')];
  lastFocusedElement=document.activeElement;
  showLightboxItem(lightboxItems.indexOf(card));
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.classList.add('lightbox-open');
  document.querySelector('.lightbox-close')?.focus();
};
const closeLightbox=()=>{
  if(!lightbox.classList.contains('is-open'))return;
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden','true');
  document.body.classList.remove('lightbox-open');
  lightboxImage.removeAttribute('src');
  lastFocusedElement?.focus();
};
document.querySelectorAll('.capturer-shot a').forEach(link=>{
  link.addEventListener('click',event=>{
    event.preventDefault();
    const card=link.closest('.capturer-shot');
    if(card)openLightbox(card);
  });
});
lightboxPrev?.addEventListener('click',()=>showLightboxItem(lightboxIndex-1));
lightboxNext?.addEventListener('click',()=>showLightboxItem(lightboxIndex+1));
lightbox?.querySelectorAll('[data-lightbox-close]').forEach(el=>el.addEventListener('click',closeLightbox));
document.addEventListener('keydown',event=>{
  if(!lightbox?.classList.contains('is-open'))return;
  if(event.key==='Escape')closeLightbox();
  if(event.key==='ArrowLeft')showLightboxItem(lightboxIndex-1);
  if(event.key==='ArrowRight')showLightboxItem(lightboxIndex+1);
});
