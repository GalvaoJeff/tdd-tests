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