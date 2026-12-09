
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('nav');
 if(toggle&&nav) toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
 document.querySelectorAll('form[data-demo-form]').forEach(form=>{
   form.addEventListener('submit',e=>{
     e.preventDefault();
     const status=form.querySelector('.form-status');
     if(!form.reportValidity()) return;
     status.textContent='Thank you! This demonstration form has validated your inquiry. Before publishing, connect it to the school’s approved email or form service so submissions are delivered.';
     status.hidden=false; status.scrollIntoView({behavior:'smooth',block:'nearest'});
     form.reset();
   });
 });
});
