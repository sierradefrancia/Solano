(function () {
  'use strict';
  const script = document.currentScript;
  const form = document.getElementById('search-form');
  const q = document.getElementById('q');
  const genero = document.getElementById('genero');
  const tema = document.getElementById('tema');
  const status = document.getElementById('search-status');
  const results = document.getElementById('search-results');
  let corpus = null;
  const normalize = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-_]/g,' ');
  const p = new URLSearchParams(location.search);
  q.value = p.get('q') || '';
  genero.value = p.get('genero') || '';
  tema.value = p.get('tema') || '';
  const render = () => {
    if (!corpus) return;
    const tokens = normalize(q.value).trim().split(/\s+/).filter(Boolean);
    const matches = corpus.filter(a => (!genero.value || a.genre === genero.value) && (!tema.value || (a.themes || []).includes(tema.value)) && tokens.every(t => a.all.includes(t)));
    matches.sort((a,b) => {
      const score = x => tokens.reduce((n,t) => n + (x.head.includes(t) ? 5 : 0) + (x.meta.includes(t) ? 2 : 0),0);
      return score(b) - score(a) || a.title.localeCompare(b.title,'es');
    });
    results.replaceChildren();
    status.textContent = matches.length === 0 ? 'No hay resultados. Prueba otras palabras o filtros.' : matches.length + (matches.length === 1 ? ' lectura encontrada' : ' lecturas encontradas');
    for (const a of matches) {
      const li = document.createElement('li');
      const h = document.createElement('h2');
      const link = document.createElement('a');
      link.href = a.url; link.textContent = a.title; h.append(link);
      const desc = document.createElement('p'); desc.textContent = a.description;
      const meta = document.createElement('p'); meta.className = 'work-meta'; meta.textContent = [a.genreLabel,a.narrator].filter(Boolean).join(' · ');
      li.append(h,desc,meta); results.append(li);
    }
  };
  const submit = e => {
    e.preventDefault();
    const params = new URLSearchParams();
    if(q.value.trim()) params.set('q',q.value.trim());
    if(genero.value) params.set('genero',genero.value);
    if(tema.value) params.set('tema',tema.value);
    history.replaceState(null,'',location.pathname+(params.toString()?'?'+params.toString():''));
    render();
  };
  form.addEventListener('submit',submit);
  genero.addEventListener('change',submit); tema.addEventListener('change',submit);
  fetch(script.dataset.index).then(r => {if(!r.ok) throw Error('Index'); return r.json();}).then(data => {
    corpus = data.map(a => {
      const head = normalize(a.title);
      const meta = normalize([a.description,a.narrator,a.place,a.genreLabel,...(a.entities || []),...(a.themes || [])].join(' '));
      return {...a,head,meta,all:head+' '+meta+' '+normalize(a.body)};
    }); render();
  }).catch(() => {status.textContent = 'No se ha podido cargar el buscador. Consulta el catálogo de Artículos o vuelve a intentarlo.';});
}());
