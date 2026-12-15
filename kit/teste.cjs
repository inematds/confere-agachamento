// Testes do angulos.js — rode com: node kit/teste.cjs
const assert = require('assert');
const A = require('./angulos.js');

let n = 0;
function caso(nome, fn) { fn(); n++; console.log('ok  ' + nome); }
const perto = (a, b, tol = 0.5) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

caso('perna esticada dá 180°', () => perto(A.anguloJoelho({ x: 100, y: 0 }, { x: 100, y: 100 }, { x: 100, y: 200 }), 180));
caso('coxa paralela ao chão dá 90°', () => perto(A.anguloJoelho({ x: 0, y: 100 }, { x: 100, y: 100 }, { x: 100, y: 200 }), 90));
caso('meio agachamento dá 135°', () => perto(A.anguloJoelho({ x: 0, y: 0 }, { x: 100, y: 100 }, { x: 100, y: 200 }), 135));
caso('ordem quadril/tornozelo não muda o ângulo', () => {
  const q = { x: 30, y: 40 }, j = { x: 120, y: 160 }, t = { x: 90, y: 300 };
  perto(A.anguloJoelho(q, j, t), A.anguloJoelho(t, j, q), 1e-9);
});
caso('ponto repetido dá erro claro', () => assert.throws(() => A.anguloJoelho({ x: 1, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 2 }), /pontos repetidos/));
caso('ponto faltando dá erro', () => assert.throws(() => A.anguloJoelho(null, { x: 1, y: 1 }, { x: 2, y: 2 }), /inválido/));

caso('profundidade: 95° com alvo 90 e folga 10 chegou', () => assert.strictEqual(A.avaliaProfundidade(95).chegou, true));
caso('profundidade: 125° faltou 35°', () => {
  const r = A.avaliaProfundidade(125);
  assert.strictEqual(r.chegou, false); assert.strictEqual(r.falta, 35);
});
caso('profundidade: alvo próprio de 110°', () => assert.strictEqual(A.avaliaProfundidade(118, 110, 10).chegou, true));

// de frente: quadril (100,0), tornozelo (100,200); joelho na altura 100
caso('frente: joelho na linha = 0%', () => {
  const r = A.desvioJoelho({ x: 100, y: 0 }, { x: 100, y: 100 }, { x: 100, y: 200 }, 'esquerda');
  perto(r.desvio, 0); assert.strictEqual(r.entrou, false);
});
caso('frente, perna da esquerda da imagem: joelho para a direita = para dentro', () => {
  const r = A.desvioJoelho({ x: 100, y: 0 }, { x: 120, y: 100 }, { x: 100, y: 200 }, 'esquerda');
  perto(r.desvio, 10); assert.strictEqual(r.entrou, true);
});
caso('frente, perna da direita da imagem: joelho para a esquerda = para dentro', () => {
  const r = A.desvioJoelho({ x: 300, y: 0 }, { x: 280, y: 100 }, { x: 300, y: 200 }, 'direita');
  perto(r.desvio, 10); assert.strictEqual(r.entrou, true);
});
caso('frente: joelho para fora não dá alerta', () => {
  const r = A.desvioJoelho({ x: 100, y: 0 }, { x: 80, y: 100 }, { x: 100, y: 200 }, 'esquerda');
  assert.ok(r.desvio < 0); assert.strictEqual(r.entrou, false);
});
caso('frente: linha inclinada (pés afastados) mede a partir da linha, não da vertical', () => {
  // quadril (100,0) → tornozelo (60,200): na altura 100 a linha passa em x=80
  const r = A.desvioJoelho({ x: 100, y: 0 }, { x: 80, y: 100 }, { x: 60, y: 200 }, 'esquerda');
  perto(r.desvio, 0);
});
caso('frente: perna inválida dá erro', () => assert.throws(() => A.desvioJoelho({ x: 1, y: 0 }, { x: 1, y: 1 }, { x: 1, y: 2 }, 'meio'), /perna/));

console.log(`\n${n} casos passaram.`);
