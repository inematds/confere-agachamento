/* angulos.js — a conta que o "olho do personal" faz, sem IA.
 * Pontos = {x, y} em pixels da imagem (y cresce para baixo, como na tela).
 * Funciona no navegador (window.Angulos) e no Node (require).
 */
(function (root) {
  'use strict';

  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function validaPonto(p, nome) {
    if (!p || !isFinite(p.x) || !isFinite(p.y)) throw new Error('ponto inválido: ' + nome);
  }

  /* Ângulo do joelho (graus) entre a coxa (joelho→quadril) e a canela (joelho→tornozelo).
   * Perna esticada ≈ 180. Agachamento com a coxa paralela ao chão ≈ 90. */
  function anguloJoelho(quadril, joelho, tornozelo) {
    validaPonto(quadril, 'quadril'); validaPonto(joelho, 'joelho'); validaPonto(tornozelo, 'tornozelo');
    var ax = quadril.x - joelho.x, ay = quadril.y - joelho.y;
    var bx = tornozelo.x - joelho.x, by = tornozelo.y - joelho.y;
    var na = Math.hypot(ax, ay), nb = Math.hypot(bx, by);
    if (na === 0 || nb === 0) throw new Error('pontos repetidos: marque quadril, joelho e tornozelo em lugares diferentes');
    var cos = (ax * bx + ay * by) / (na * nb);
    cos = Math.max(-1, Math.min(1, cos));
    return Math.acos(cos) * 180 / Math.PI;
  }

  /* Vista de lado: chegou na profundidade-alvo?
   * alvo = ângulo do joelho que você quer alcançar (90 = coxa paralela ao chão).
   * folga = quantos graus acima do alvo ainda contam como "chegou". */
  function avaliaProfundidade(angulo, alvo, folga) {
    if (alvo === undefined) alvo = 90;
    if (folga === undefined) folga = 10;
    var falta = angulo - alvo;
    if (falta <= folga) {
      return { chegou: true, angulo: Math.round(angulo), falta: 0,
        mensagem: 'Chegou: joelho a ' + Math.round(angulo) + '° (alvo ' + alvo + '°).' };
    }
    return { chegou: false, angulo: Math.round(angulo), falta: Math.round(falta),
      mensagem: 'Faltou descer: joelho a ' + Math.round(angulo) + '°, uns ' + Math.round(falta) + '° acima do alvo de ' + alvo + '°.' };
  }

  /* Vista de frente: o joelho saiu da linha quadril–tornozelo para dentro?
   * perna = 'esquerda' ou 'direita' DA IMAGEM (o lado da foto, não o seu lado do corpo).
   * Devolve o desvio em % do comprimento da perna; positivo = para dentro (em direção ao meio do corpo).
   * limite = % a partir da qual vira alerta (padrão 5%). */
  function desvioJoelho(quadril, joelho, tornozelo, perna, limite) {
    validaPonto(quadril, 'quadril'); validaPonto(joelho, 'joelho'); validaPonto(tornozelo, 'tornozelo');
    if (perna !== 'esquerda' && perna !== 'direita') throw new Error("perna deve ser 'esquerda' ou 'direita' (lado da imagem)");
    if (limite === undefined) limite = 5;
    var comp = dist(quadril, tornozelo);
    if (comp === 0) throw new Error('quadril e tornozelo no mesmo ponto');
    var dy = tornozelo.y - quadril.y;
    var t = dy === 0 ? 0.5 : (joelho.y - quadril.y) / dy;
    var xLinha = quadril.x + (tornozelo.x - quadril.x) * t;
    // perna da esquerda da imagem: o meio do corpo fica à direita (+x); perna da direita: à esquerda (-x)
    var paraDentro = perna === 'esquerda' ? (joelho.x - xLinha) : (xLinha - joelho.x);
    var pct = paraDentro / comp * 100;
    var r = Math.round(pct * 10) / 10;
    var entrou = pct > limite;
    return { desvio: r, entrou: entrou,
      mensagem: entrou
        ? 'Alerta: o joelho entrou ' + r + '% do comprimento da perna (limite ' + limite + '%).'
        : 'Joelho na linha: desvio de ' + r + '% (limite ' + limite + '%).' };
  }

  var A = { dist: dist, anguloJoelho: anguloJoelho, avaliaProfundidade: avaliaProfundidade, desvioJoelho: desvioJoelho };
  if (typeof module !== 'undefined' && module.exports) module.exports = A;
  else root.Angulos = A;
})(typeof window !== 'undefined' ? window : this);
