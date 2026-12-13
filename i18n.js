/* APC 2.7 – Grundlage für Sprachen.
   Der Code bleibt auf Deutsch (deutscher Text = Schlüssel). Für andere Sprachen gibt es eine Textliste
   (lang/en.js: window.APC_TEXT_EN = { 'Deutscher Text':'English text', 'Noch {0} Tage':'{0} days left' }).
   Ist eine andere Sprache gewählt, ersetzt dieses Skript die sichtbaren Texte (Textknoten, title, aria-label,
   placeholder) sowie alert/confirm, bevor der Browser sie anzeigt. Fehlt ein Text in der Liste, bleibt der deutsche.
   Die Sprache gilt pro Gerät (apc.lang.v1, nicht in der Cloud) und wird im Eltern-Bereich gewählt. */
(function(){
  'use strict';
  var lang = 'de';
  try { lang = (JSON.parse(localStorage.getItem('apc.lang.v1') || '"de"') === 'en') ? 'en' : 'de'; } catch(e){}
  window.APC_LANG = lang;
  window.APC_LOCALE = lang === 'en' ? 'en-GB' : 'de-CH';
  document.documentElement.lang = lang;
  window.APC_t = function(s){ return s; };
  if (lang === 'de') return;

  var exact = Object.create(null), buckets = Object.create(null), loose = [];
  var norm = function(s){ return s.replace(/\s+/g, ' ').trim(); };
  var esc = function(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  function compile(src){
    var T = window['APC_TEXT_' + lang.toUpperCase()] || {};
    Object.keys(T).forEach(function(k){
      var v = T[k], key = norm(k);
      if (!/\{\d\}/.test(key)){ exact[key] = v; return; }
      var lit = key.replace(/\{\d\}/g, '');   // kurze Muster wie «{0} von {1}»: Platzhalter nur für Zahlen, damit normale Sätze unberührt bleiben
      var ph = lit.trim().length <= 5 ? '([0-9][0-9.,:/\'’%×x+–-]*)' : '(.+?)';
      var re = new RegExp('^' + esc(key).replace(/\\\{(\d)\\\}/g, ph) + '$');
      var pre = key.split(/\{\d\}/)[0];
      var p = { re:re, v:v, n:lit.length };
      if (pre.length >= 2){ var b = pre.slice(0, 2); (buckets[b] = buckets[b] || []).push(p); } else loose.push(p);
    });
  }
  compile();
  // Spezifischere Muster (mehr fester Text) zuerst prüfen, z. B. «{0}× {1} Sek · Pause {2} Sek» vor «{0}× {1} Sek»
  var byLen = function(a, b){ return b.n - a.n; };
  loose.sort(byLen);
  Object.keys(buckets).forEach(function(b){ buckets[b] = buckets[b].concat(loose).sort(byLen); });
  function trOne(s){
    if (s in exact) return exact[s];
    var L = buckets[s.slice(0, 2)] || loose;
    for (var i = 0; i < L.length; i++){
      var m = L[i].re.exec(s);
      if (m) return L[i].v.replace(/\{(\d)\}/g, function(_, n){ var x = m[+n + 1]; if (x === undefined) return ''; var tx = trOne(x); return tx === null ? x : tx; });
    }
    return null;
  }
  function tr(raw){
    if (!raw || !/[A-Za-zÄÖÜäöü]/.test(raw)) return raw;
    var s = norm(raw); if (!s) return raw;
    var out = trOne(s); if (out === null || out === s) return raw;
    var lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
    return lead + out + tail;
  }
  window.APC_t = function(s){ return typeof s === 'string' ? tr(s) : s; };
  var SKIP = { SCRIPT:1, STYLE:1, TEXTAREA:1, NOSCRIPT:1 };
  var ATTRS = ['title', 'aria-label', 'placeholder', 'data-lock', 'alt'];
  function skipEl(el){ for (var e = el; e && e.nodeType === 1; e = e.parentNode){ if (SKIP[e.nodeName] || (e.hasAttribute && (e.hasAttribute('data-noi18n') || e.isContentEditable))) return true; } return false; }
  var done = new WeakMap();   // schon übersetzte Knoten: nicht ein zweites Mal übersetzen (sonst z. B. Trainings → Training → Session)
  function doText(n){ if (n.parentNode && skipEl(n.parentNode)) return; var v = n.nodeValue; if (done.get(n) === v) return; var t = tr(v); if (t !== v){ n.nodeValue = t; } done.set(n, n.nodeValue); }
  var doneA = new WeakMap();
  function doAttr(el, name){ var a = el.getAttribute(name); if (!a) return; var m = doneA.get(el) || {}; if (m[name] === a) return; var t = tr(a); if (t !== a) el.setAttribute(name, t); m[name] = el.getAttribute(name); doneA.set(el, m); }
  function doEl(el){
    if (skipEl(el)) return;
    for (var i = 0; i < ATTRS.length; i++) doAttr(el, ATTRS[i]);
    if (el.nodeName === 'INPUT' && (el.type === 'button' || el.type === 'submit') && el.value){ var tv = tr(el.value); if (tv !== el.value) el.value = tv; }
    var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), n;
    while ((n = w.nextNode())){
      if (n.nodeType === 3) doText(n);
      else { if (SKIP[n.nodeName] || n.hasAttribute('data-noi18n')) continue;
        for (var j = 0; j < ATTRS.length; j++) doAttr(n, ATTRS[j]); }
    }
  }
  var mo = new MutationObserver(function(list){
    for (var i = 0; i < list.length; i++){
      var r = list[i];
      if (r.type === 'childList') r.addedNodes.forEach(function(n){ if (n.nodeType === 1) doEl(n); else if (n.nodeType === 3) doText(n); });
      else if (r.type === 'characterData') doText(r.target);
      else if (r.type === 'attributes' && r.target.nodeType === 1 && !skipEl(r.target)) doAttr(r.target, r.attributeName);
    }
    if (document.title){ var dt = tr(document.title); if (dt !== document.title) document.title = dt; }
  });
  mo.observe(document.documentElement, { childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:ATTRS });
  ['alert', 'confirm', 'prompt'].forEach(function(f){ var o = window[f]; if (o) window[f] = function(msg){ var a = [].slice.call(arguments); a[0] = tr(String(msg == null ? '' : msg)); return o.apply(window, a); }; });
  document.addEventListener('DOMContentLoaded', function(){ doEl(document.body); });
})();
