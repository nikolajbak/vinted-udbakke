// Kun til afproevning af layoutet lokalt: rigtige raekker, ingen netvaerk.
(function(){
  var now = Math.floor(Date.now()/1000) + 86400;
  localStorage.setItem('sb-gjycsqshkvkcupdnvgvf-auth-token', JSON.stringify({
    access_token: 'proeve.proeve.proeve', refresh_token: 'proeve', token_type: 'bearer',
    expires_in: 86400, expires_at: now, user: { id: '00000000-0000-0000-0000-000000000000', aud: 'authenticated', role: 'authenticated', email: 'proeve@local' }
  }));
  var data = {};
  ['drafts','listings','price_events','puls','forbrug','laerdomme','annoncering'].forEach(function(t){
    var x = new XMLHttpRequest(); x.open('GET', 'proeve/' + t + '.json', false); x.send();
    data[t] = JSON.parse(x.responseText || '[]');
  });
  // Til at lave en opgave fra konsollen, fx en koeberbesked:
  // __proeveData.koeber_beskeder = [{ id: 1, kilde: 'mail', item_title: '…', buyer_message: '…' }]
  window.__proeveData = data;

  function gr(navn, dom, solgt, vb, varer, ekstra){
    return Object.assign({ navn: navn, dom: dom, solgt: solgt, vurderbare: vb, varer: varer,
      medianDageTilSalg: solgt ? 4 : null, medianSalgspris: solgt ? 149 : null, medianAfNypris: solgt ? 46 : null,
      hjerterPrDag: 0.6, sikkerhed: vb >= 3 ? 'bygger på ' + vb + ' bedømte varer' : 'et fingerpeg, ikke et mønster',
      nr: [12, 19, 23] }, ekstra || {});
  }
  var INDKOB = {
    regler: { stilleDage: 14, hurtigDage: 7 },
    helhed: gr('Alle', 'saelger', 5, 9, 14),
    sammenligning: gr('Brugte', 'traeg', 3, 20, 31),
    anbefaling: { overblik: 'Nye jakker og skjorter fra Teeshoppen sælger hurtigt og tæt på halvdelen af nyprisen. Børnetøj går trægt.',
      koebIgen: [{ navn: 'Teeshoppen · Jakker', hvorfor: 'tre af fire solgt på under en uge' }],
      ladVaere: [{ navn: 'Børnetøj', hvorfor: 'intet solgt af fem bedømte' }] },
    kategorier: [gr('Jakker', 'let', 3, 4, 5), gr('Skjorter', 'saelger', 2, 3, 4), gr('Børnetøj', 'traeg', 0, 5, 5), gr('Kjoler', 'tidligt', 0, 0, 2)],
    produkter: [gr('Teeshoppen · Jakker', 'let', 3, 4, 4), gr('Teeshoppen · Skjorter', 'saelger', 2, 3, 3), gr('Nike · Børnetøj', 'traeg', 0, 3, 3), gr('Name It · Børnetøj', 'lovende', 0, 1, 2)]
      .map(function(g){ g.enkelte = [{ nr: 54, titel: 'Teeshoppen Hooded Let Puffer Jakke', udfald: 'solgt efter 3 dage', hjerter: 4, nypris: 1000, andelAfNypris: 45, nedsaettelser: 0 },
        { nr: 56, titel: 'Roly softshell jakke str. L', udfald: 'ude i 16 dage', hjerter: 1, nedsaettelser: 1 }]; return g; })
  };
  var ægte = window.fetch;
  window.fetch = function(url, opt){
    url = String(url && url.url || url);
    if(url.indexOf('supabase.co') < 0) return ægte.apply(this, arguments);
    var m = url.match(/\/rest\/v1\/([a-z_]+)\??(.*)$/), body = [];
    var method = (opt && opt.method) || 'GET';
    // Til fejltest fra konsollen: window.__proeveFejl = { url: /listings/, method: 'GET', status: 0 }
    // (status 0 = netvaerket svarer ikke). once: true rammer kun det foerste kald.
    // Hver skrivning noteres, saa en test kan taelle dem.
    if(method !== 'GET' || window.__proeveAlle) (window.__proeveKald = window.__proeveKald || []).push(method + ' ' + url.replace(/^.*\/rest\/v1\//, ''));
    var f = window.__proeveFejl;
    if(f && f.url.test(url) && (!f.method || f.method === method)){
      if(f.once) window.__proeveFejl = null;
      if(!f.status) return Promise.reject(new TypeError('Failed to fetch'));
      return Promise.resolve(new Response(JSON.stringify({ message: 'prøvefejl' }), { status: f.status, headers: { 'Content-Type': 'application/json' } }));
    }
    // Klientnoeglen hentes efter login (app.js, hentNoegle).
    if(/\/rest\/v1\/rpc\/klientnoegle/.test(url)) return Promise.resolve(new Response('"proeve"', { status: 200, headers: { 'Content-Type': 'application/json' } }));
    // »Køb igen« regnes af serveren (og kalder en model) - her et fast
    // eksempel i samme form, saa skaermen kan ses uden at koste noget.
    var mode = ''; try { mode = JSON.parse(opt && opt.body || '{}').mode || ''; } catch(e){}
    if(/\/functions\//.test(url) && mode === 'indkob') body = INDKOB;
    // »Tag dit eget som dette«: serveren optimerer billedet - her bare ok.
    // Fejl proeves med __proeveFejl = { url: /vinted-fill-script/, method: 'POST', status: 502 }.
    if(/\/functions\//.test(url) && mode === 'nytFoto'){
      var nb = JSON.parse(opt.body), dd = (data.drafts || []).find(function(r){ return r.id === nb.id; });
      if(dd){ dd.photos = (dd.photos || []).concat([{ path: nb.path, url: 'proeve/' + nb.path, kind: nb.kind, optimized: true }]); }
      body = { ok: true, photo: dd ? dd.photos.length - 1 : 0, photos: dd ? dd.photos : [] };
    }
    // Et billede fjernet eller lagt tilbage (fjernFoto), som serveren goer det.
    if(/\/functions\//.test(url) && mode === 'fjernFoto'){
      var fb = JSON.parse(opt.body), fd = (data.drafts || []).find(function(r){ return r.id === fb.id; });
      var rodAf = function(p){ return String((p && (p.org || p.path)) || ''); };
      if(!fd) body = { error: 'ikke_klar' };
      else if(fb.fortryd){
        fd.photos = fd.photos.slice(); fd.photos.splice(fb.fortryd.plads, 0, fb.fortryd.foto);
        body = { ok: true, photos: fd.photos };
      } else {
        var fi = fd.photos.findIndex(function(p){ return rodAf(p) === fb.rod; });
        if(fi < 0 || fd.photos.length < 2) body = { error: 'ikke_klar' };
        else { var fo = fd.photos[fi]; fd.photos = fd.photos.filter(function(_, k){ return k !== fi; });
          body = { ok: true, plads: fi, foto: fo, photos: fd.photos }; }
      }
      if(body.error) return Promise.resolve(new Response(JSON.stringify(body), { status: 409, headers: { 'Content-Type': 'application/json' } }));
    }
    // En beskaering erstatter billedet paa dets sti (erstatFoto).
    if(/\/functions\//.test(url) && mode === 'erstatFoto'){
      var eb = JSON.parse(opt.body), ed = (data.drafts || []).find(function(r){ return r.id === eb.id; });
      var ei = ed ? ed.photos.findIndex(function(p){ return p.path === eb.sti; }) : -1;
      if(ei < 0) return Promise.resolve(new Response(JSON.stringify({ error: 'vaek' }), { status: 409, headers: { 'Content-Type': 'application/json' } }));
      ed.photos = ed.photos.slice();
      ed.photos[ei] = { path: eb.path, url: ed.photos[ei].url, kind: eb.kind, optimized: true, org: eb.org || eb.sti };
      body = { ok: true, photos: ed.photos };
    }
    // Maerkaterne (Storage-mappen »maerkater«): links peger paa et fast
    // proevemaerkat med en QR-kode (proeve/maerkat.pdf, laves ikke her),
    // og et upload lader, som om det lykkedes.
    if(/\/storage\/v1\/object\/sign\/maerkater$/.test(url) && method === 'POST'){
      body = JSON.parse(opt.body).paths.map(function(p){ return { path: p, signedURL: '/object/sign/maerkater/' + p + '?token=proeve', error: null }; });
    }
    if(/\/storage\/v1\/object\/sign\/maerkater\//.test(url) && method === 'GET') return ægte('proeve/maerkat.pdf');
    if(/\/storage\/v1\/object\/maerkater\//.test(url) && method === 'POST') body = { Key: url.replace(/^.*\/object\//, '') };
    // En raekke lagt til (POST) eller slettet (DELETE) i annoncering huskes ogsaa.
    if(m && m[1] === 'annoncering' && method === 'POST'){
      var ny = JSON.parse(opt.body || '{}'); ny = Array.isArray(ny) ? ny[0] : ny;
      ny.id = Date.now(); ny.tal = null; ny.dom = null;
      (data.annoncering = data.annoncering || []).unshift(ny); body = [ny];
    }
    if(m && m[1] === 'annoncering' && method === 'DELETE'){
      var did = (m[2].match(/id=eq\.(\d+)/) || [])[1];
      data.annoncering = (data.annoncering || []).filter(function(r){ return String(r.id) !== did; });
    }
    // En ny raekke i en anden tabel (fx listings fra »Solgt her for det«)
    // huskes ogsaa, med et id, saa .single() faar den tilbage.
    if(m && m[1] !== 'annoncering' && method === 'POST'){
      var nr = JSON.parse(opt.body || '{}'); nr = Array.isArray(nr) ? nr[0] : nr;
      if(nr.id == null) nr.id = m[1] === 'listings' ? 'proeve-' + Date.now() : Date.now();
      (data[m[1]] = data[m[1]] || []).unshift(nr); body = [nr];
      var ph = opt && opt.headers; var pacc = ph && (ph.get ? ph.get('Accept') : ph.Accept || ph.accept);
      if(pacc && /pgrst\.object/.test(pacc)) body = nr;
    }
    // En PATCH laegges ind i hukommelsen, saa en genhentning ser den (intet sendes).
    if(m && method === 'PATCH'){
      var ret = {}; try { ret = JSON.parse(opt.body || '{}'); } catch(e){}
      var filt = []; new URLSearchParams(m[2]).forEach(function(v, k){ var e = v.match(/^eq\.(.*)$/); if(e) filt.push([k, e[1]]); });
      (data[m[1]] || []).forEach(function(r){ if(filt.length && filt.every(function(f){ return String(r[f[0]]) === f[1]; })) Object.assign(r, ret); });
    }
    if(m && method === 'GET'){
      body = (data[m[1]] || []).slice();
      new URLSearchParams(m[2]).forEach(function(v, k){
        var e = v.match(/^eq\.(.*)$/);
        if(e && k !== 'select') body = body.filter(function(r){ return String(r[k]) === e[1]; });
      });
      // drafts hentes med listings(...) indlejret; det kan mock'en ikke af
      // sig selv, saa annoncerne laegges paa ud fra draft_id.
      if(m[1] === 'drafts' && /listings%28|listings\(/.test(m[2])){
        body = body.map(function(d){
          // Kun de felter, appen beder om - ellers skjuler mock'en et
          // manglende felt (19. oktober: draft_id manglede i appen).
          var felter = (decodeURIComponent(m[2]).match(/listings\(([^)]*)\)/) || [])[1];
          felter = felter ? felter.split(',').map(function(f){ return f.trim(); }) : null;
          return Object.assign({}, d, { listings: (data.listings || []).filter(function(l){ return l.draft_id === d.id; })
            .map(function(l){ if(!felter) return l; var u = {}; felter.forEach(function(f){ if(f in l) u[f] = l[f]; }); return u; }) });
        });
      }
      var h = opt && opt.headers; var acc = h && (h.get ? h.get('Accept') : h.Accept || h.accept);
      if(acc && /pgrst\.object/.test(acc)) body = body[0] || null;
    }
    // Langsomt net: window.__proeveVent = { url: /listings/, ms: 1500, once: true }
    // - eller localStorage 'proeveVent' = '{"url":"listings","ms":1500}' til en genindlaesning.
    var v = window.__proeveVent; try { if(!v && localStorage.getItem('proeveVent')){ v = JSON.parse(localStorage.getItem('proeveVent')); v.url = new RegExp(v.url); } } catch(e){}
    var svar = new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json', 'Content-Range': '0-0/' + (Array.isArray(body) ? body.length : 1) } });
    if(v && v.url.test(url) && method === 'GET'){
      if(v.once) window.__proeveVent = null;
      return new Promise(function(r){ setTimeout(function(){ r(svar); }, v.ms); });
    }
    return Promise.resolve(new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json', 'Content-Range': '0-0/' + (Array.isArray(body) ? body.length : 1) } }));
  };
})();
