(() => {
  const cfg = window.MT_SITE || {};
  const formId = /^[a-zA-Z0-9_-]{6,64}$/.test(cfg.formId || '') ? cfg.formId : '';
  const email = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cfg.email || '') ? cfg.email : 'mt.multiservices.llc@gmail.com';
  const tr = (en, fr) => document.documentElement.lang === 'fr' ? fr : en;
  function data(form) {
    const fields = new FormData(form);
    fields.set('inquiry_type', form.dataset.kind);
    fields.set('language', document.documentElement.lang);
    fields.set('_subject', 'MT Multiservices LLC — ' + form.dataset.kind);
    return fields;
  }
  function body(form) {
    return Array.from(data(form)).filter(([k])=>!k.startsWith('_')).map(([key,value])=>key.replaceAll('_',' ')+': '+value).join('\n');
  }
  function draft(form, status) {
    if (!form.reportValidity()) return;
    status.textContent = tr('Email draft prepared. Send it from your email app.','Brouillon préparé. Envoyez-le depuis votre messagerie.');
    location.href = 'mailto:'+email+'?subject='+encodeURIComponent('MT Multiservices LLC — '+form.dataset.kind)+'&body='+encodeURIComponent(body(form));
  }
  for (const form of document.querySelectorAll('.online-inquiry')) {
    const submit = form.querySelector('button[type=submit]');
    const fallback = form.querySelector('.email-fallback');
    const status = form.querySelector('.inquiry-status');
    if (!formId) {
      submit.querySelector('[data-en]').textContent='Open email draft';
      submit.querySelector('[data-fr]').textContent='Ouvrir le brouillon';
      fallback.hidden=true;
    }
    fallback.addEventListener('click',()=>draft(form,status));
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity() || submit.disabled) return;
      if (!formId) return draft(form,status);
      submit.disabled=true;
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),15000);
      status.textContent=tr('Sending…','Envoi en cours…');
      try {
        const response=await fetch('https://formspree.io/f/'+formId,{method:'POST',body:data(form),headers:{Accept:'application/json'},signal:controller.signal});
        if (response.ok) {
          status.textContent=tr('Your inquiry was accepted. Thank you.','Votre demande a été acceptée. Merci.');
          form.reset();
        } else if (response.status===429) {
          status.textContent=tr('Too many requests. Please wait and retry, or use email.','Trop de demandes. Patientez puis réessayez, ou utilisez le courriel.');
        } else {
          status.textContent=tr('Unable to confirm submission. Please use the email draft or retry later.','Envoi non confirmé. Utilisez le brouillon ou réessayez plus tard.');
        }
      } catch {
        status.textContent=tr('Submission could not be confirmed. Check before retrying to avoid duplicates.','Envoi non confirmé. Vérifiez avant de réessayer pour éviter les doublons.');
      } finally {clearTimeout(timeout);submit.disabled=false;}
    });
  }
  if (/^[1-9]\d{7,14}$/.test(cfg.whatsappNumber || '')) {
    const a=document.createElement('a');
    a.className='whatsapp-business';
    a.href='https://wa.me/'+cfg.whatsappNumber;
    a.target='_blank';a.rel='noopener noreferrer';
    a.textContent='WhatsApp';a.setAttribute('aria-label','WhatsApp');
    document.body.append(a);
  }
  window.MTInquiryBody=body;
})();
