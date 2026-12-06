// ===== Mozakarty i18n: Arabic (default) + English =====
var LANG = 'ar';
var EN = {};          // exact string map, filled by en.js
var EN_RULES = [];    // [[regexp, replacement], ...] for composed strings
var AR_DIGITS = /[\u0660-\u0669]/g;

function i18nDigits(s) {
  return s.replace(AR_DIGITS, function (d) { return String(d.charCodeAt(0) - 0x0660); });
}
function i18nPart(tp) {
  tp = tp.replace(/^[\s\u00b7\u2014]+|[\s\u00b7\u2014]+$/g, '');
  if (!tp) return null;
  var v = EN[tp];
  if (v !== undefined) return v;
  for (var j = 0; j < EN_RULES.length; j++) if (EN_RULES[j][0].test(tp)) return tp.replace(EN_RULES[j][0], EN_RULES[j][1]);
  var m = tp.match(/^(.*\))$/);
  if (m) { var inner = i18nPart(m[1].slice(0, -1).trim()); if (inner !== null) return inner + ')'; }
  return null;
}
function i18nCore(core) {
  var v = EN[core];
  if (v !== undefined) return v;
  var parts = core.split(/( \u00b7 | \u2014 | \(|\) |\u2190 |\u2192)/);
  if (parts.length > 1) {
    var any = false;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i], tp = p.trim();
      if (!tp || tp === '\u00b7' || tp === '\u2014' || tp === '(' || tp === ')' || tp === '\u2190' || tp === '\u2192') continue;
      var q = i18nPart(tp);
      if (q !== null) { parts[i] = p.replace(tp, q); any = true; }
    }
    if (any) return parts.join('');
  }
  for (var j = 0; j < EN_RULES.length; j++) {
    if (EN_RULES[j][0].test(core)) {
      return core.replace(EN_RULES[j][0], EN_RULES[j][1]).replace(/\u00ab([^\u00bb]+)\u00bb/g, function (m0, inner) {
        var q = i18nPart(inner);
        return q === null ? m0 : '\u201c' + q + '\u201d';
      });
    }
  }
  return null;
}
function i18nIso(s) {
  return s.replace(/[\u0600-\u06FF\u0660-\u0669]+(?:[\s\u060C\u061B\u061F]+[\u0600-\u06FF\u0660-\u0669]+)*/g, function (m) {
    return '\u2067' + m + '\u2069';
  });
}
function i18nT(s) {
  if (LANG !== 'en' || !s) return s;
  var out = i18nDigits(s);
  var lead = out.match(/^\s*/)[0], trail = out.match(/\s*$/)[0];
  var core = out.trim();
  if (!core) return out;
  var r = i18nCore(core);
  return r === null ? out : lead + i18nIso(r) + trail;
}
function i18nAttrs(el) {
  var list = ['placeholder', 'aria-label', 'title', 'alt'];
  for (var i = 0; i < list.length; i++) {
    var v = el.getAttribute && el.getAttribute(list[i]);
    if (v) { var t = i18nT(v); if (t !== v) el.setAttribute(list[i], t); }
  }
}
function i18nNode(n) {
  if (!n) return;
  if (n.nodeType === 3) {
    var s = n.nodeValue;
    if (s && /[\u0600-\u06FF\u0660-\u0669]/.test(s)) { var t = i18nT(s); if (t !== s) n.nodeValue = t; }
    return;
  }
  if (n.nodeType !== 1) return;
  i18nAttrs(n);
  for (var i = 0; i < n.childNodes.length; i++) i18nNode(n.childNodes[i]);
}
function applyLang() {
  var html = document.documentElement;
  html.lang = LANG === 'en' ? 'en' : 'ar';
  html.dir = LANG === 'en' ? 'ltr' : 'rtl';
  document.body.classList.toggle('lang-en', LANG === 'en');
}
var i18nObserver = null;
function i18nWatch() {
  if (i18nObserver || typeof MutationObserver === 'undefined') return;
  i18nObserver = new MutationObserver(function (muts) {
    if (LANG !== 'en') return;
    i18nObserver.disconnect();
    try {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') i18nNode(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) i18nNode(m.addedNodes[j]);
      }
    } finally { i18nObserver.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  });
  i18nObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
}
function i18nPass() { if (LANG === 'en') i18nNode(document.body); }
