const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav a')];

function closeMenu(){
  if(!nav || !toggle) return;
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Open navigation');
}

toggle?.addEventListener('click',()=>{
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
navLinks.forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeMenu();});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');
if(reduceMotion){reveals.forEach(el=>el.classList.add('is-visible'));}
else{
  const io = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target);}});
  },{threshold:.12,rootMargin:'0px 0px -30px'});
  reveals.forEach(el=>io.observe(el));
}

document.querySelectorAll('.prototype-form').forEach(form=>{
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const status = form.querySelector('.form-status');
    if(!form.checkValidity()){
      form.reportValidity();
      if(status) status.textContent='Please complete the required fields.';
      return;
    }
    if(status) status.textContent='Thanks. This concept form is ready to connect to your campaign email or CRM.';
  });
});
