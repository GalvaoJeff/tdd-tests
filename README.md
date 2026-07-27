###########################

TDD - Red - Green - Refactor

Install: npm install --save-dev jest

Run: npx jest

Red (saudacao.test.js):

// saudacao.test.js
const { saudacao } = require('./saudacao');

test('deve saudar uma pessoa pelo nome', () => {
  // Arrange
  const nome = 'Jeferson';

  // Act
  const resultado = saudacao(nome);

  // Assert
  expect(resultado).toBe('Olá, Jeferson!');
});

#########################################

Green (saudacao.js):

// saudacao.js
function saudacao(nome) {
  return 'Olá, Jeferson!';
}

module.exports = { saudacao };

#########################################

Refactor (saudacao.js):

// saudacao.js
function saudacao(nome) {
  return `Olá, ${nome}!`;
}

module.exports = { saudacao };

#########################################

Repetindo o ciclo: adicionando um novo caso (não passar nenhum nome):

Red:


test('deve usar "visitante" quando nenhum nome for passado', () => {
  expect(saudacao()).toBe('Olá, visitante!');
});

#########################################

Green: 

function saudacao(nome) {
  if (!nome) {
    return 'Olá, visitante!';
  }
  return `Olá, ${nome}!`;
}

#########################################

Refactor:

function saudacao(nome = 'visitante') {
  return `Olá, ${nome}!`;
}