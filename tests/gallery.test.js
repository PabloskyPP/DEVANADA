const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function setup() {
  const document = {
    activeElement: null,
    addEventListener() {},
    createElement(tag) {
      return {
        tag,
        attributes: {},
        listeners: {},
        children: [],
        setAttribute(name, value) { this.attributes[name] = value; },
        addEventListener(name, callback) { this.listeners[name] = callback; },
        append(...children) { this.children.push(...children); },
        appendChild(child) { this.children.push(child); },
        focus() { document.activeElement = this; },
        showModal() { this.open = true; this.children[0].focus(); },
        close() { this.open = false; this.listeners.close(); },
        remove() { document.body.children = []; },
        dispatch(name, event = {}) { this.listeners[name](event); },
      };
    },
  };
  document.body = document.createElement('body');
  const context = vm.createContext({ document });
  vm.runInContext(fs.readFileSync('script.js', 'utf8'), context);
  const image = document.createElement('img');
  image.src = 'print1.jpg';
  image.alt = 'Print 1';
  context.makeExpandable(image);
  return { document, image };
}

test('una imagen abre la galería con teclado y devuelve el foco al cerrar', () => {
  const { document, image } = setup();
  assert.equal(image.tabIndex, 0);
  assert.equal(image.attributes.role, 'button');
  let prevented = false;
  image.dispatch('keydown', { key: ' ', preventDefault() { prevented = true; } });
  const modal = document.body.children[0];
  assert.ok(prevented);
  assert.ok(modal.open);
  assert.equal(modal.children[1].src, image.src);
  modal.dispatch('keydown', { key: 'Escape', preventDefault() {} });
  assert.equal(document.body.children.length, 0);
  assert.equal(document.activeElement, image);
});

test('el botón de cerrar y el fondo cierran la imagen ampliada', () => {
  const { document, image } = setup();
  image.dispatch('click');
  let modal = document.body.children[0];
  modal.children[0].dispatch('click');
  assert.equal(document.body.children.length, 0);
  image.dispatch('click');
  modal = document.body.children[0];
  modal.dispatch('click', { target: modal });
  assert.equal(document.body.children.length, 0);
  assert.equal(document.activeElement, image);
});
