/* @ds-bundle: {"format":4,"namespace":"DS","components":[{"name":"Button"},{"name":"Input"},{"name":"Card"},{"name":"Badge"},{"name":"Alert"}]} */
(function () {
  'use strict';
  var React = window.React;
  var h = React.createElement;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(' ');
  }
  function omit(obj, keys) {
    var out = {};
    for (var k in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) === -1) out[k] = obj[k];
    }
    return out;
  }
  function svg(children, extra) {
    return h('svg', Object.assign({
      viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false'
    }, extra || {}), children);
  }
  var ICONS = {
    info: function () { return svg([h('circle', { key: 1, cx: 12, cy: 12, r: 9 }), h('path', { key: 2, d: 'M12 11v5' }), h('path', { key: 3, d: 'M12 8h.01' })]); },
    success: function () { return svg([h('circle', { key: 1, cx: 12, cy: 12, r: 9 }), h('path', { key: 2, d: 'M8 12.5l2.5 2.5L16 9.5' })]); },
    warning: function () { return svg([h('path', { key: 1, d: 'M10.3 4.2L2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z' }), h('path', { key: 2, d: 'M12 10v4' }), h('path', { key: 3, d: 'M12 17h.01' })]); },
    danger: function () { return svg([h('circle', { key: 1, cx: 12, cy: 12, r: 9 }), h('path', { key: 2, d: 'M9 9l6 6M15 9l-6 6' })]); },
    close: function () { return svg([h('path', { key: 1, d: 'M6 6l12 12M18 6L6 18' })], { width: 16, height: 16 }); }
  };

  /* Button */
  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    var rest = omit(props, ['variant', 'size', 'className', 'children', 'iconStart', 'iconEnd', 'loading', 'fullWidth']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('ds-btn', 'ds-btn--' + variant, 'ds-btn--' + size, props.fullWidth && 'ds-btn--block', props.loading && 'ds-btn--loading', props.className),
      disabled: props.disabled || props.loading,
      'aria-busy': props.loading ? true : undefined
    }),
      props.loading ? h('span', { className: 'ds-spinner', 'aria-hidden': true }) : props.iconStart,
      h('span', null, props.children),
      props.iconEnd
    );
  }

  /* Input */
  function Input(props) {
    var autoId = React.useId();
    var id = props.id || autoId;
    var msgId = id + '-msg';
    var msg = props.error || props.helperText;
    var size = props.size || 'md';
    var rest = omit(props, ['label', 'helperText', 'error', 'className', 'id', 'size']);
    return h('div', { className: cx('ds-field', props.error && 'ds-field--error', props.disabled && 'ds-field--disabled', props.className) },
      props.label && h('label', { className: 'ds-field__label', htmlFor: id },
        props.label,
        props.required && h('span', { className: 'ds-field__req', 'aria-hidden': true }, ' *')
      ),
      h('input', Object.assign({}, rest, {
        id: id,
        className: cx('ds-input', 'ds-input--' + size),
        'aria-invalid': props.error ? true : undefined,
        'aria-describedby': msg ? msgId : undefined
      })),
      msg && h('p', { id: msgId, className: props.error ? 'ds-field__error' : 'ds-field__help' }, msg)
    );
  }

  /* Card */
  function Card(props) {
    var variant = props.variant || 'outlined';
    var rest = omit(props, ['variant', 'title', 'subtitle', 'actions', 'footer', 'className', 'children', 'headerAction']);
    var hasHeader = props.title || props.subtitle || props.headerAction;
    return h('section', Object.assign({}, rest, { className: cx('ds-card', 'ds-card--' + variant, props.className) }),
      hasHeader && h('header', { className: 'ds-card__header' },
        h('div', null,
          props.title && h('h3', { className: 'ds-card__title' }, props.title),
          props.subtitle && h('p', { className: 'ds-card__subtitle' }, props.subtitle)
        ),
        props.headerAction
      ),
      props.children && h('div', { className: 'ds-card__body' }, props.children),
      props.actions && h('footer', { className: 'ds-card__footer' }, props.actions)
    );
  }

  /* Badge */
  function Badge(props) {
    var tone = props.tone || 'neutral';
    var rest = omit(props, ['tone', 'dot', 'className', 'children']);
    return h('span', Object.assign({}, rest, { className: cx('ds-badge', 'ds-badge--' + tone, props.className) }),
      props.dot && h('span', { className: 'ds-badge__dot', 'aria-hidden': true }),
      props.children
    );
  }

  /* Alert */
  function Alert(props) {
    var tone = props.tone || 'info';
    var rest = omit(props, ['tone', 'title', 'actions', 'onClose', 'className', 'children', 'closeLabel']);
    var role = tone === 'danger' || tone === 'warning' ? 'alert' : 'status';
    return h('div', Object.assign({ role: role }, rest, { className: cx('ds-alert', 'ds-alert--' + tone, props.className) }),
      h('span', { className: 'ds-alert__icon' }, ICONS[tone] ? ICONS[tone]() : ICONS.info()),
      h('div', { className: 'ds-alert__content' },
        props.title && h('p', { className: 'ds-alert__title' }, props.title),
        props.children && h('div', { className: 'ds-alert__body' }, props.children),
        props.actions && h('div', { className: 'ds-alert__actions' }, props.actions)
      ),
      props.onClose && h('button', { type: 'button', className: 'ds-alert__close', onClick: props.onClose, 'aria-label': props.closeLabel || 'Fechar' }, ICONS.close())
    );
  }

  window.DS = window.DS || {};
  Object.assign(window.DS, { Button: Button, Input: Input, Card: Card, Badge: Badge, Alert: Alert });
})();
