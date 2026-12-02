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
