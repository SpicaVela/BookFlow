(() => {
  const list = document.querySelector('.tabs'), box = document.querySelector('.panels');
  const tabs = [...list.querySelectorAll('a')], panels = tabs.map(a => document.getElementById(a.hash.slice(1)));
  if (!panels.every(Boolean)) return;
  list.setAttribute('role','tablist'); box.classList.add('enhanced');
  function activate(i, focus=false) {
    tabs.forEach((a,j) => {
      a.setAttribute('role','tab'); a.setAttribute('aria-controls',panels[j].id);
      a.setAttribute('aria-selected',String(j===i)); a.tabIndex=j===i?0:-1;
      panels[j].setAttribute('role','tabpanel'); panels[j].setAttribute('aria-labelledby',a.id);
      panels[j].tabIndex=0; panels[j].hidden=j!==i;
    });
    if(focus) tabs[i].focus();
  }
  tabs.forEach((a,i) => {
    a.addEventListener('click',e=>{ e.preventDefault(); activate(i); });
    a.addEventListener('keydown',e=>{
      const n=tabs.length, next={ArrowDown:(i+1)%n, ArrowRight:(i+1)%n, ArrowUp:(i+n-1)%n, ArrowLeft:(i+n-1)%n, Home:0, End:n-1}[e.key];
      if(next!==undefined){ e.preventDefault(); activate(next,true); }
    });
  });
  const fromHash=()=>{ const i=panels.findIndex(p=>'#'+p.id===location.hash); if(i>=0)activate(i); };
  activate(0); fromHash(); window.addEventListener('hashchange',fromHash);
})();