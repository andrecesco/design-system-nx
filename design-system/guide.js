/* Guia do design system Nexus: troca de ambiente, Toast de 7 s, validação de formulário e navegação. */
(function () {
  'use strict';

  var root = document.documentElement;
  var TOAST_MS = 7000;
  var MAX_TOASTS = 3;

  /* ---------- Ambiente ---------- */
  var envButtons = document.querySelectorAll('[data-env]');
  function setEnv(env) {
    root.setAttribute('data-environment', env);
    envButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.env === env)); });
    document.querySelectorAll('#env-table [data-col]').forEach(function (th) {
      th.style.background = th.dataset.col === env ? 'var(--nx-brand)' : '';
      th.style.color = th.dataset.col === env ? 'var(--nx-on-primary)' : '';
    });
    try { localStorage.setItem('nx-env', env); } catch (e) { /* sem armazenamento */ }
  }
  envButtons.forEach(function (b) { b.addEventListener('click', function () { setEnv(b.dataset.env); }); });
  var saved = null;
  try { saved = localStorage.getItem('nx-env'); } catch (e) { /* sem armazenamento */ }
  setEnv(saved === 'dev' || saved === 'hml' || saved === 'prd' ? saved : 'prd');

  /* ---------- Toast ---------- */
  var region = document.getElementById('toasts');
  var ICON = { success: 'i-check', danger: 'i-error', warning: 'i-warn', info: 'i-info' };
  var SAMPLE = {
    success: ['Concluído.', 'Transferência salva com sucesso.'],
    danger: ['Erro.', 'Não foi possível salvar a transferência. Tente novamente.'],
    warning: ['Ação necessária.', 'Revise os dados antes de continuar.'],
    info: ['Informação.', 'A importação continua em segundo plano.']
  };

  function closeToast(el) {
    if (!el || el.classList.contains('is-leaving')) return;
    clearTimeout(el._timer);
    el.classList.add('is-leaving');
    var done = function () { if (el.parentNode) el.parentNode.removeChild(el); };
    el.addEventListener('animationend', done, { once: true });
    setTimeout(done, 400);
  }

  function showToast(tone, title, text) {
    var el = document.createElement('div');
    el.className = 'nx-toast nx-toast--' + tone;
    el.setAttribute('role', tone === 'danger' ? 'alert' : 'status');
    el.innerHTML =
      '<svg class="i" aria-hidden="true"><use href="#' + ICON[tone] + '"/></svg>' +
      '<p><b></b> <span></span></p>' +
      '<button class="nx-toast__close" type="button" aria-label="Fechar mensagem"><svg class="i" aria-hidden="true"><use href="#i-close"/></svg></button>' +
      '<span class="nx-toast__timer" aria-hidden="true"></span>';
    el.querySelector('b').textContent = title;
    el.querySelector('p span').textContent = text;
    el.querySelector('.nx-toast__close').addEventListener('click', function () { closeToast(el); });

    // 7 segundos, com pausa no hover e no foco
    var remaining = TOAST_MS;
    var started = Date.now();
    function start() { started = Date.now(); el._timer = setTimeout(function () { closeToast(el); }, remaining); }
    function pause() { clearTimeout(el._timer); remaining -= Date.now() - started; }
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', start);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', function (e) { if (!el.contains(e.relatedTarget)) start(); });

    region.insertBefore(el, region.firstChild);
    while (region.children.length > MAX_TOASTS) closeToast(region.lastElementChild);
    start();
    return el;
  }
  window.nxToast = showToast;

  document.querySelectorAll('[data-toast]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.dataset.toast;
      showToast(t, SAMPLE[t][0], SAMPLE[t][1]);
    });
  });

  /* ---------- Formulário: borda vermelha + mensagem abaixo ---------- */
  var form = document.getElementById('demo-form');
  if (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('.nx-field[data-rule]'));
    var ERROR_ICON = '<svg class="i" aria-hidden="true"><use href="#i-error"/></svg>';

    function todayISO() {
      var d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().slice(0, 10);
    }
    function parseMoney(v) {
      var n = Number(String(v).replace(/\s|R\$/g, '').replace(/\./g, '').replace(',', '.'));
      return isFinite(n) ? n : NaN;
    }
    function validate(field) {
      var input = field.querySelector('input, select');
      var v = input.value.trim();
      var rule = field.dataset.rule;
      var msg = '';
      if (!v) msg = field.dataset.msg;
      else if (rule === 'date' && v < todayISO()) msg = 'Informe uma data igual ou posterior a hoje.';
      else if (rule === 'money') {
        var n = parseMoney(v);
        if (isNaN(n)) msg = 'Valor inválido. Use o formato 1.234,56.';
        else if (n <= 0) msg = 'Informe um valor maior que R$ 0,00.';
      } else if (rule === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'E-mail inválido. Confira o endereço, como nome@nexus.com.br.';
      setError(field, input, msg);
      return !msg;
    }
    function setError(field, input, msg) {
      var out = field.querySelector('.nx-field__message');
      field.classList.toggle('nx-field--error', !!msg);
      if (msg) {
        input.setAttribute('aria-invalid', 'true');
        out.innerHTML = ERROR_ICON;
        out.appendChild(document.createTextNode(msg));
        out.hidden = false;
      } else {
        input.removeAttribute('aria-invalid');
        out.textContent = '';
        out.hidden = true;
      }
    }

    fields.forEach(function (field) {
      var input = field.querySelector('input, select');
      // valida ao sair do campo
      input.addEventListener('blur', function () { validate(field); });
      // limpa o erro assim que o valor fica válido (sem acusar erro novo a cada tecla)
      input.addEventListener('input', function () { if (field.classList.contains('nx-field--error')) validate(field); });
      input.addEventListener('change', function () { if (field.classList.contains('nx-field--error')) validate(field); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      fields.forEach(function (f) {
        if (!validate(f) && !firstInvalid) firstInvalid = f.querySelector('input, select');
      });
      if (firstInvalid) { firstInvalid.focus(); return; }
      showToast('success', 'Concluído.', 'Transferência salva com sucesso.');
      form.reset();
      fields.forEach(function (f) { delete f.dataset.touched; });
    });
    form.addEventListener('reset', function () {
      fields.forEach(function (f) { setError(f, f.querySelector('input, select'), ''); delete f.dataset.touched; });
    });
  }

  /* ---------- Dropdown com filtro (seleção única e multisseleção) ---------- */
  var uid = 0;
  var openSelect = null;
  function norm(t) { return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function highlight(label, q) {
    if (!q) return esc(label);
    var i = norm(label).indexOf(norm(q));
    if (i < 0) return esc(label);
    return esc(label.slice(0, i)) + '<mark>' + esc(label.slice(i, i + q.length)) + '</mark>' + esc(label.slice(i + q.length));
  }

  function NxSelect(el) {
    var id = el.id || ('nxs' + (++uid));
    var multiple = el.hasAttribute('data-multiple');
    var options = JSON.parse(el.dataset.options || '[]').map(function (o) { return { label: o[0], hint: o[1] || '' }; });
    var value = JSON.parse(el.dataset.value || '[]');
    var visible = options.slice();
    var active = -1;

    el.innerHTML =
      '<button type="button" class="nx-input nx-select__trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + id + '-panel">' +
        '<span class="nx-select__value" id="' + id + '-value"></span><span class="nx-select__count" hidden></span>' +
        '<svg class="i" aria-hidden="true"><use href="#i-down"/></svg></button>' +
      '<div class="nx-select__panel" id="' + id + '-panel" hidden>' +
        '<label class="nx-select__search"><svg class="i" aria-hidden="true"><use href="#i-search"/></svg>' +
          '<input type="text" autocomplete="off" placeholder="Filtrar" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="' + id + '-list" aria-label="Filtrar opções" /></label>' +
        '<div style="min-height:0;overflow:auto;display:grid">' +
          '<ul class="nx-select__list" role="listbox" id="' + id + '-list"' + (multiple ? ' aria-multiselectable="true"' : '') + '></ul>' +
          '<p class="nx-select__empty" hidden></p></div>' +
        (multiple ? '<div class="nx-select__foot"><span aria-live="polite"></span><button type="button" class="nx-btn nx-btn--text" data-clear>Limpar</button></div>' : '') +
      '</div>';

    var trigger = el.querySelector('.nx-select__trigger');
    var valueEl = el.querySelector('.nx-select__value');
    var countEl = el.querySelector('.nx-select__count');
    var panel = el.querySelector('.nx-select__panel');
    var search = el.querySelector('.nx-select__search input');
    var list = el.querySelector('.nx-select__list');
    var empty = el.querySelector('.nx-select__empty');
    var footCount = el.querySelector('.nx-select__foot span');

    var lbl = el.dataset.labelledby;
    trigger.setAttribute('aria-labelledby', (lbl ? lbl + ' ' : '') + id + '-value');
    if (lbl) list.setAttribute('aria-labelledby', lbl);
    if (el.dataset.describedby) trigger.setAttribute('aria-describedby', el.dataset.describedby);
    if (el.hasAttribute('data-invalid')) trigger.setAttribute('aria-invalid', 'true');
    if (el.hasAttribute('data-disabled')) trigger.disabled = true;

    function renderTrigger() {
      if (!value.length) {
        valueEl.textContent = 'Selecione';
        valueEl.classList.add('is-placeholder');
      } else {
        valueEl.textContent = value[0];
        valueEl.classList.remove('is-placeholder');
      }
      countEl.hidden = value.length < 2;
      countEl.textContent = '+' + (value.length - 1);
      countEl.setAttribute('aria-label', 'e mais ' + (value.length - 1));
      if (footCount) footCount.textContent = value.length === 1 ? '1 selecionada' : value.length + ' selecionadas';
    }
    function renderList() {
      var q = search.value.trim();
      visible = options.filter(function (o) { return !q || norm(o.label + ' ' + o.hint).indexOf(norm(q)) >= 0; });
      list.innerHTML = visible.map(function (o, i) {
        var sel = value.indexOf(o.label) >= 0;
        return '<li class="nx-select__opt" role="option" id="' + id + '-o' + i + '" aria-selected="' + sel + '" data-i="' + i + '">' +
          (multiple ? '<span class="nx-select__box" aria-hidden="true"><svg class="i"><use href="#i-tick"/></svg></span>' : '') +
          '<span>' + highlight(o.label, q) + (o.hint ? '<br><small>' + esc(o.hint) + '</small>' : '') + '</span>' +
          (multiple ? '' : '<svg class="i tick" aria-hidden="true"><use href="#i-tick"/></svg>') + '</li>';
      }).join('');
      empty.hidden = visible.length > 0;
      empty.textContent = 'Nenhuma opção para “' + q + '”.';
      if (active >= visible.length) active = visible.length - 1;
      if (active < 0 && visible.length) active = 0;
      setActive(active);
    }
    function setActive(i) {
      active = i;
      var opts = list.children;
      for (var k = 0; k < opts.length; k++) opts[k].classList.toggle('is-active', k === i);
      if (opts[i]) { search.setAttribute('aria-activedescendant', opts[i].id); opts[i].scrollIntoView({ block: 'nearest' }); }
      else search.removeAttribute('aria-activedescendant');
    }
    function place() {
      var r = trigger.getBoundingClientRect();
      var below = window.innerHeight - r.bottom - 12;
      var h = Math.min(multiple ? 360 : 320, Math.max(below, r.top - 12));
      panel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - Math.max(r.width, 260) - 8)) + 'px';
      panel.style.width = Math.max(r.width, 260) + 'px';
      panel.style.maxHeight = h + 'px';
      if (below >= 220 || below >= r.top) { panel.style.top = (r.bottom + 4) + 'px'; panel.style.bottom = ''; }
      else { panel.style.top = ''; panel.style.bottom = (window.innerHeight - r.top + 4) + 'px'; }
    }
    function open() {
      if (openSelect && openSelect !== api) openSelect.close(false);
      openSelect = api;
      search.value = '';
      active = -1;
      var firstSel = options.findIndex(function (o) { return value.indexOf(o.label) >= 0; });
      renderList();
      if (firstSel >= 0) setActive(firstSel);
      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      place();
      search.focus();
    }
    function close(returnFocus) {
      if (panel.hidden) return;
      panel.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (openSelect === api) openSelect = null;
      if (returnFocus) trigger.focus();
    }
    function choose(i) {
      var o = visible[i];
      if (!o) return;
      if (multiple) {
        var at = value.indexOf(o.label);
        if (at >= 0) value.splice(at, 1); else value.push(o.label);
        value.sort(function (a, b) { return options.findIndex(function (x) { return x.label === a; }) - options.findIndex(function (x) { return x.label === b; }); });
        renderList();
        setActive(i);
      } else {
        value = [o.label];
        close(true);
      }
      renderTrigger();
      el.dispatchEvent(new CustomEvent('nx-change', { bubbles: true, detail: value.slice() }));
    }

    trigger.addEventListener('click', function () { if (panel.hidden) open(); else close(true); });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); }
    });
    search.addEventListener('input', function () { active = 0; renderList(); });
    search.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(active + 1, visible.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(active - 1, 0)); }
      else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
      else if (e.key === 'End') { e.preventDefault(); setActive(visible.length - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') { close(false); }
    });
    list.addEventListener('mousedown', function (e) { e.preventDefault(); });
    list.addEventListener('click', function (e) {
      var li = e.target.closest('.nx-select__opt');
      if (li) choose(Number(li.dataset.i));
    });
    list.addEventListener('mousemove', function (e) {
      var li = e.target.closest('.nx-select__opt');
      if (li && Number(li.dataset.i) !== active) setActive(Number(li.dataset.i));
    });
    var clear = el.querySelector('[data-clear]');
    if (clear) clear.addEventListener('click', function () {
      value = []; renderList(); renderTrigger(); search.focus();
      el.dispatchEvent(new CustomEvent('nx-change', { bubbles: true, detail: [] }));
    });

    var api = {
      el: el, close: close, panel: panel, trigger: trigger, place: place,
      get value() { return value.slice(); },
      set value(v) { value = v.slice(); renderTrigger(); }
    };
    el.nxSelect = api;
    renderTrigger();
    return api;
  }
  document.querySelectorAll('.nx-select').forEach(NxSelect);
  document.addEventListener('mousedown', function (e) {
    if (openSelect && !openSelect.el.contains(e.target)) openSelect.close(false);
  });
  window.addEventListener('resize', function () { if (openSelect) openSelect.place(); });
  document.addEventListener('scroll', function (e) {
    if (openSelect && !openSelect.panel.contains(e.target)) openSelect.place();
  }, true);

  /* ---------- Modal em steps ---------- */
  var stepper = document.getElementById('stepper');
  if (stepper) {
    var STEP_NAMES = ['Operação e origem', 'Destino e detalhes', 'Revisão'];
    var step = 1;
    var sub = document.getElementById('m-sub');
    var stepItems = stepper.querySelectorAll('.nx-step');
    var panels = stepper.querySelectorAll('.nx-step-panel');
    var back = stepper.querySelector('[data-step-back]');
    var next = stepper.querySelector('[data-step-next]');
    var body = stepper.querySelector('.nx-modal__body');
    var TICK = '<svg class="i" aria-hidden="true"><use href="#i-tick"/></svg>';

    function fieldValue(f) {
      var s = f.querySelector('.nx-select');
      if (s) return s.nxSelect.value.join(', ');
      return f.querySelector('input').value.trim();
    }
    function fieldError(f, msg) {
      var out = f.querySelector('.nx-field__message');
      var ctrl = f.querySelector('.nx-select__trigger') || f.querySelector('input');
      f.classList.toggle('nx-field--error', !!msg);
      if (msg) {
        ctrl.setAttribute('aria-invalid', 'true');
        out.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-error"/></svg>';
        out.appendChild(document.createTextNode(msg));
        out.hidden = false;
      } else { ctrl.removeAttribute('aria-invalid'); out.hidden = true; out.textContent = ''; }
    }
    function checkField(f) {
      var v = fieldValue(f);
      var msg = '';
      if (!v) msg = f.dataset.req;
      else if (f.dataset.kind === 'money') {
        var n = Number(v.replace(/\./g, '').replace(',', '.'));
        if (!isFinite(n)) msg = 'Valor inválido. Use o formato 1.234,56.';
        else if (n <= 0) msg = 'Informe um valor maior que R$ 0,00.';
      }
      fieldError(f, msg);
      return !msg;
    }
    stepper.querySelectorAll('.nx-field[data-req]').forEach(function (f) {
      f.addEventListener('nx-change', function () { if (f.classList.contains('nx-field--error')) checkField(f); });
      var inp = f.querySelector('input');
      if (inp) {
        inp.addEventListener('blur', function () { checkField(f); });
        inp.addEventListener('input', function () { if (f.classList.contains('nx-field--error')) checkField(f); });
      }
    });

    function money(v) {
      var n = Number(String(v).replace(/\./g, '').replace(',', '.'));
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(n);
    }
    function dateBR(v) { var p = v.split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : v; }
    function renderReview() {
      var rows = [
        ['Operação', document.getElementById('m-op').nxSelect.value.join(', ')],
        ['Origem', document.getElementById('m-orig').nxSelect.value.join(', ')],
        ['Controles gerenciais', document.getElementById('m-ctrl').nxSelect.value.join(', ') || '—'],
        ['Destino', document.getElementById('m-dest').nxSelect.value.join(', ')],
        ['Valor', money(document.getElementById('m-valor').value)],
        ['Data', dateBR(document.getElementById('m-data').value)]
      ];
      var dl = document.getElementById('m-review');
      dl.innerHTML = '';
      rows.forEach(function (r) {
        var dt = document.createElement('dt'); dt.textContent = r[0];
        var dd = document.createElement('dd'); dd.textContent = r[1];
        dl.appendChild(dt); dl.appendChild(dd);
      });
    }
    function go(n) {
      step = n;
      sub.textContent = 'Etapa ' + n + ' de 3 · ' + STEP_NAMES[n - 1];
      stepItems.forEach(function (li, i) {
        var k = i + 1;
        li.classList.toggle('is-done', k < n);
        if (k === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        li.querySelector('.nx-step__n').innerHTML = k < n ? TICK + '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Concluída: </span>' : String(k);
      });
      panels.forEach(function (p) { p.hidden = Number(p.dataset.step) !== n; });
      back.hidden = n === 1;
      next.textContent = n === 3 ? 'Confirmar' : 'Continuar';
      if (n === 3) renderReview();
      body.scrollTop = 0;
    }
    function resetAll() {
      stepper.querySelectorAll('.nx-field[data-req]').forEach(function (f) { fieldError(f, ''); });
      document.getElementById('m-op').nxSelect.value = ['Entre contas'];
      ['m-orig', 'm-ctrl', 'm-dest'].forEach(function (k) { document.getElementById(k).nxSelect.value = []; });
      document.getElementById('m-valor').value = '';
      document.getElementById('m-data').value = '';
      go(1);
    }
    next.addEventListener('click', function () {
      if (step === 3) {
        showToast('success', 'Concluído.', 'Transferência salva com sucesso.');
        resetAll();
        return;
      }
      var panel = stepper.querySelector('.nx-step-panel[data-step="' + step + '"]');
      var bad = null;
      panel.querySelectorAll('.nx-field[data-req]').forEach(function (f) {
        if (!checkField(f) && !bad) bad = f;
      });
      if (bad) { (bad.querySelector('.nx-select__trigger') || bad.querySelector('input')).focus(); return; }
      go(step + 1);
    });
    back.addEventListener('click', function () { go(step - 1); });
    stepper.querySelectorAll('[data-step-cancel]').forEach(function (b) { b.addEventListener('click', resetAll); });
    stepper.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !openSelect) resetAll(); });
    go(1);
  }

  /* ---------- Navegação: item ativo ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.g-nav a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)); });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  }
})();
