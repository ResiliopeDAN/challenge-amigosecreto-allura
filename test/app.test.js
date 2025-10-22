const test = require('node:test');
const assert = require('node:assert/strict');

const {
  agregarAmigo,
  sortearAmigo,
  actualizarListaVisual,
  obtenerAmigos,
  limpiarAmigos
} = require('../app.js');

class FakeElement {
  constructor(tagName, id = null) {
    this.tagName = tagName;
    this.id = id;
    this.value = '';
    this._innerHTML = '';
    this.textContent = '';
    this.children = [];
    this.listeners = {};
    this.focused = false;
  }

  appendChild(child) {
    this.children.push(child);
  }

  set innerHTML(value) {
    this._innerHTML = value;
    if (value === '') {
      this.children = [];
    }
  }

  get innerHTML() {
    return this._innerHTML;
  }

  focus() {
    this.focused = true;
  }

  addEventListener(event, handler) {
    this.listeners[event] = handler;
  }
}

class FakeDocument {
  constructor() {
    this.elements = new Map();
  }

  registerElement(id, element) {
    element.id = id;
    this.elements.set(id, element);
    return element;
  }

  getElementById(id) {
    return this.elements.get(id) || null;
  }

  createElement(tagName) {
    return new FakeElement(tagName);
  }
}

function prepararDOM() {
  const document = new FakeDocument();
  document.registerElement('amigo', new FakeElement('input'));
  document.registerElement('listaAmigos', new FakeElement('ul'));
  document.registerElement('resultado', new FakeElement('ul'));
  global.document = document;
  return document;
}

test('agregarAmigo agrega un nombre válido y refresca la lista', () => {
  const document = prepararDOM();
  limpiarAmigos();

  const input = document.getElementById('amigo');
  input.value = '  Ana  ';

  const alertas = [];
  global.alert = (mensaje) => alertas.push(mensaje);

  agregarAmigo();

  assert.deepEqual(obtenerAmigos(), ['Ana']);
  assert.equal(alertas.length, 0);

  const lista = document.getElementById('listaAmigos');
  assert.equal(lista.children.length, 1);
  assert.equal(lista.children[0].textContent, 'Ana');
  assert.equal(input.value, '');
  assert.equal(input.focused, true);
});

test('agregarAmigo impide nombres vacíos o repetidos', () => {
  const document = prepararDOM();
  limpiarAmigos();

  const input = document.getElementById('amigo');
  const alertas = [];
  global.alert = (mensaje) => alertas.push(mensaje);

  input.value = 'Ana';
  agregarAmigo();

  input.value = '';
  agregarAmigo();

  input.value = 'ana';
  agregarAmigo();

  assert.equal(alertas.length, 2);
  assert.match(alertas[0], /Por favor, ingrese un nombre/);
  assert.match(alertas[1], /Este nombre ya ha sido agregado/);
  assert.deepEqual(obtenerAmigos(), ['Ana']);
});

test('sortearAmigo alerta si hay menos de dos participantes', () => {
  prepararDOM();
  limpiarAmigos();

  const alertas = [];
  global.alert = (mensaje) => alertas.push(mensaje);

  sortearAmigo();

  assert.equal(alertas.length, 1);
  assert.match(alertas[0], /al menos 2 amigos/);
});

test('sortearAmigo muestra el ganador en el DOM', () => {
  const document = prepararDOM();
  limpiarAmigos();

  const input = document.getElementById('amigo');
  global.alert = () => {};

  input.value = 'Ana';
  agregarAmigo();
  input.value = 'Luis';
  agregarAmigo();

  const originalRandom = Math.random;
  Math.random = () => 0.75; // Selecciona el segundo elemento cuando hay dos participantes.

  sortearAmigo();

  const resultado = document.getElementById('resultado');
  assert.equal(
    resultado.innerHTML,
    '<li>¡El amigo sorteado es: <strong>Luis</strong>!</li>'
  );

  Math.random = originalRandom;
});

test('actualizarListaVisual refleja los nombres existentes', () => {
  const document = prepararDOM();
  limpiarAmigos();

  const lista = document.getElementById('listaAmigos');
  global.alert = () => {};

  // Añadimos amigos directamente para probar solo la renderización.
  const input = document.getElementById('amigo');
  input.value = 'Ana';
  agregarAmigo();
  input.value = 'Luis';
  agregarAmigo();

  actualizarListaVisual();

  assert.equal(lista.children.length, 2);
  assert.equal(lista.children[0].textContent, 'Ana');
  assert.equal(lista.children[1].textContent, 'Luis');
});
