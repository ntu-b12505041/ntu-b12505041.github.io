(() => {
  const root = document.documentElement;
  const titles = { zh: '余子安 Zi-An Yu | AI、軟體工程、量化', en: 'Zi-An Yu | AI, software engineering, quant' };
  const setLang = en => {
    root.classList.toggle('en', en);
    root.lang = en ? 'en' : 'zh-Hant';
    document.title = titles[en ? 'en' : 'zh'];
  };
  setLang(root.classList.contains('en'));
  document.querySelector('#lang').addEventListener('click', () => {
    const en = !root.classList.contains('en');
    setLang(en);
    try { localStorage.setItem('borton-lang', en ? 'en' : 'zh'); } catch {}
  });

  const demo = document.querySelector('#demo');
  const reveal = document.querySelector('#reveal');
  const mark = on => { demo.classList.toggle('marked', on); reveal.setAttribute('aria-pressed', String(on)); };
  const layouts = [...demo.querySelectorAll('[data-set]')];
  layouts.forEach(button => button.addEventListener('click', () => {
    demo.dataset.layout = button.dataset.set;
    layouts.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    mark(false);
  }));
  reveal.addEventListener('click', () => mark(!demo.classList.contains('marked')));
})();
