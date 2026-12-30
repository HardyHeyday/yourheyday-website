const slides=[...document.querySelectorAll('.slide')];
const viewer=document.querySelector('#viewer');
const enlarged=document.querySelector('#enlarged');
let current=0;
function show(index){
  current=index;
  const slide=slides[index];
  const content=slide.querySelector('.project-content');
  if(content){
    enlarged.className=slide.classList.contains('estimate-slide')?'estimate-slide':'';
    enlarged.replaceChildren(content.cloneNode(true));
  }else{
    enlarged.className='';
    const image=slide.querySelector('img');
    enlarged.replaceChildren(image.cloneNode(true));
  }
  document.querySelector('#viewer-title').textContent=slide.closest('figure').querySelector('figcaption').textContent;
  document.querySelector('#position').textContent=`${index+1} of ${slides.length}`;
  document.querySelector('#previous').disabled=index===0;
  document.querySelector('#next').disabled=index===slides.length-1;
  document.querySelector('.image-scroll').scrollTo(0,0);
}
function openSlide(index){show(index);viewer.showModal();document.body.style.overflow='hidden';}
slides.forEach((slide,index)=>{
  slide.addEventListener('click',()=>openSlide(index));
  if(slide.tagName!=='BUTTON') slide.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();openSlide(index);}
  });
});
document.querySelector('#close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('close',()=>{document.body.style.overflow='';slides[current].focus({preventScroll:true});});
document.querySelector('#previous').addEventListener('click',()=>{if(current>0)show(current-1);});
document.querySelector('#next').addEventListener('click',()=>{if(current<slides.length-1)show(current+1);});
viewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'&&current>0){event.preventDefault();show(current-1);}if(event.key==='ArrowRight'&&current<slides.length-1){event.preventDefault();show(current+1);}});

const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.pricing-nav');menu.addEventListener('click',()=>{menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));});