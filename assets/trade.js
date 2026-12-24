const form=document.getElementById('rfq-form');
const statusEl=form.querySelector('.inquiry-status');
document.querySelectorAll('[data-product]').forEach(a=>a.addEventListener('click',()=>{form.elements.product.value=a.dataset.product;}));
document.getElementById('copy-rfq').addEventListener('click',async()=>{
 if(!form.reportValidity())return;
 const message=window.MTInquiryBody(form);
 try {await navigator.clipboard.writeText(message);statusEl.textContent=currentLang==='fr'?'Demande copiée.':'Inquiry copied.';}
 catch {const area=document.createElement('textarea');area.value=message;area.readOnly=true;statusEl.replaceChildren(area);area.focus();area.select();}
});
