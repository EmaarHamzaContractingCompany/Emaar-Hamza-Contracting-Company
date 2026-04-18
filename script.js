// Loader
window.addEventListener('load',()=>{
  setTimeout(()=>{
    const l=document.getElementById('loader');
    l.classList.add('out');
    setTimeout(()=>l.remove(),1000);
  },2900);
});

// Scroll reveal
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}
  });
},{threshold:.1});
document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el=>io.observe(el));