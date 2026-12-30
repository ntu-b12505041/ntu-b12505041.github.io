(() => {
 const entries = [...document.querySelectorAll('[data-en]')].map(el => ({el, zh: el.hasAttribute('data-html') ? el.innerHTML : el.textContent}));
 const lang = document.querySelector('#lang');
 let current = 'zh';
 try { if(localStorage.getItem('borton-lang')==='en') current='en'; } catch {}
 function render() {
   document.documentElement.lang = current === 'en' ? 'en' : 'zh-Hant';
   for(const {el,zh} of entries) {
     const value = current === 'en' ? el.dataset.en : zh;
     if(el.hasAttribute('data-html')) el.innerHTML=value; else el.textContent=value;
   }
   lang.textContent=current==='en'?'中文':'EN';
   lang.setAttribute('aria-label',current==='en'?'切換至中文':'Switch to English');
 }
 lang.addEventListener('click',()=>{ current=current==='zh'?'en':'zh'; try{localStorage.setItem('borton-lang',current)}catch{} render(); });
 render();
 const filters=[...document.querySelectorAll('[data-filter]')], cards=[...document.querySelectorAll('[data-category]')];
 filters.forEach(btn => btn.addEventListener('click',()=> {
   filters.forEach(b=>{const selected=b===btn;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected))});
   cards.forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter});
 }));
})();
