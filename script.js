// mobile dropdown menu
(function () {
  var btn = document.querySelector('.navtoggle');
  var nav = document.getElementById('paavalikko');
  if (!btn || !nav) return;
  function setOpen(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('header')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();


  // ============================================================
  // CONSENT + PRIVACY POLICY
  // ============================================================
  (function(){
    const KEY='nt_consent';           // 'all' or 'necessary'
    const banner=document.getElementById('cookie-banner');
    const overlay=document.getElementById('policy-overlay');
    const igBox=document.getElementById('ig-embeds');
    const igPlaceholder=document.getElementById('ig-placeholder');
    let igLoaded=false;

    function getConsent(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
    function setConsent(v){ try{ localStorage.setItem(KEY,v); }catch(e){} }
    function clearConsent(){ try{ localStorage.removeItem(KEY); }catch(e){} }

    function loadInstagram(){
      if(igLoaded || !igBox) return;
      igLoaded=true;
      igPlaceholder.style.display='none';
      igBox.hidden=false; igBox.style.display='flex';
      const sc=document.createElement('script');
      sc.async=true; sc.src='https://www.instagram.com/embed.js';
      sc.onload=function(){ if(window.instgrm) window.instgrm.Embeds.process(); };
      document.body.appendChild(sc);
    }
    function hideInstagram(){
      if(!igBox) return;
      igBox.hidden=true; igBox.style.display='none';
      igPlaceholder.style.display='block';
    }
    function apply(){
      const c=getConsent();
      if(c==='all'){ banner.classList.remove('show'); loadInstagram(); }
      else if(c==='necessary'){ banner.classList.remove('show'); hideInstagram(); }
      else { if(igBox) banner.classList.add('show'); hideInstagram(); }
    }

    document.querySelectorAll('[data-consent-accept]').forEach(b=>b.addEventListener('click',()=>{ setConsent('all'); apply(); }));
    document.querySelectorAll('[data-consent-decline]').forEach(b=>b.addEventListener('click',()=>{
      const wasAll = getConsent()==='all';
      setConsent('necessary'); apply();
      if(wasAll) location.reload();   // unloads already-loaded third-party scripts/cookies' source
    }));
    document.querySelectorAll('[data-open-cookie-settings]').forEach(b=>b.addEventListener('click',()=>{
      banner.classList.add('show');
    }));

    // privacy policy overlay (also opens via #tietosuojaseloste link)
    function openPolicy(){ overlay.classList.add('show'); document.body.style.overflow='hidden'; overlay.scrollTop=0; }
    function closePolicy(){
      overlay.classList.remove('show'); document.body.style.overflow='';
      if(location.hash==='#tietosuojaseloste') history.replaceState(null,'',location.pathname+location.search);
    }
    document.querySelectorAll('[data-open-policy]').forEach(a=>a.addEventListener('click',e=>{ e.preventDefault(); openPolicy(); }));
    document.getElementById('policy-close').addEventListener('click',closePolicy);
    document.addEventListener('keydown',e=>{ if(e.key==='Escape' && overlay.classList.contains('show')) closePolicy(); });
    window.addEventListener('hashchange',()=>{ if(location.hash==='#tietosuojaseloste') openPolicy(); });
    if(location.hash==='#tietosuojaseloste') openPolicy();

    apply();
  })();

  // category toggle (Sound / Light)
  document.querySelectorAll('.cat-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.cat-btn').forEach(b=>b.classList.remove('active'));
      document.querySelectorAll('.cat-panel').forEach(p=>p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('panel-'+btn.dataset.cat).classList.add('active');
    });
  });

  // scroll reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));


  // terms popups (sopimusehdot / vuokrausehdot)
  (function(){
    const ids=['sopimusehdot','vuokrausehdot'];
    function closeAll(){
      document.querySelectorAll('[id$="-overlay"].show').forEach(o=>{
        if(ids.includes(o.id.replace('-overlay',''))) o.classList.remove('show');
      });
      document.body.style.overflow='';
      if(ids.includes(location.hash.slice(1))) history.replaceState(null,'',location.pathname+location.search);
    }
    function open(id){
      closeAll();
      const o=document.getElementById(id+'-overlay');
      if(!o) return;
      o.classList.add('show'); document.body.style.overflow='hidden'; o.scrollTop=0;
    }
    document.querySelectorAll('[data-open-terms]').forEach(a=>a.addEventListener('click',e=>{
      e.preventDefault(); open(a.getAttribute('href').slice(1));
    }));
    document.querySelectorAll('[data-close-terms]').forEach(b=>b.addEventListener('click',closeAll));
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeAll(); });
    window.addEventListener('hashchange',()=>{ if(ids.includes(location.hash.slice(1))) open(location.hash.slice(1)); });
    if(ids.includes(location.hash.slice(1))) open(location.hash.slice(1));
  })();