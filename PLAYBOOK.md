# Playbook — Confere Agachamento, da pasta vazia ao medidor no ar

Para quem quer construir o kit do zero (ou adaptar para outro exercício: flexão, avanço, remada).

## 1. Árvore de pastas

```
confere-agachamento/
├── kit/
│   ├── angulos.js                     # a conta (navegador + Node)
│   ├── teste.cjs                      # testes da conta
│   ├── medidor.html                   # a página: vídeo → quadro → 3 toques → resultado
│   └── checklist-espelho-ou-app.md    # antes de pagar por aparelho
├── guia/                              # landing + guia (PT, en/, es/)
├── .github/workflows/pages.yml        # publica no GitHub Pages
└── README.md · README.en.md · README.es.md · PLAYBOOK.md
```

## 2. A conta (`kit/angulos.js`)

Três funções puras, sem dependência:

1. `anguloJoelho(q, j, t)`: vetores `j→q` e `j→t`, ângulo = `acos(produto escalar / (|a|·|b|))`, em graus.
   Limite o cosseno a [-1, 1] e recuse ponto repetido.
2. `avaliaProfundidade(angulo, alvo=90, folga=10)`: "chegou" se `angulo − alvo ≤ folga`.
3. `desvioJoelho(q, j, t, perna, limite=5)`: x da reta `q→t` na altura do joelho; desvio = distância horizontal do
   joelho até ela ÷ comprimento `q–t` × 100; o sinal vira "para dentro" conforme a perna (lado da imagem).

Embrulhe num IIFE que exporta `module.exports` no Node e `window.Angulos` no navegador.

## 3. Os testes (`kit/teste.cjs`)

Casos de geometria com resposta conhecida: 180°, 90°, 135°; joelho na linha (0%), 10% para dentro nas duas pernas,
para fora (negativo, sem alerta), reta inclinada (pés afastados) e entradas erradas.

```bash
node kit/teste.cjs    # esperado: "15 casos passaram."
```

## 4. A página (`kit/medidor.html`)

- `<input type=file accept="video/*,image/*">` → `URL.createObjectURL` (nada sai do aparelho).
- Vídeo: `<video controls>` + botão "Usar este quadro" que copia o quadro atual para um `<canvas>`.
- Toques no canvas convertidos para a escala da imagem: `(clientX − rect.left) × canvas.width / rect.width`.
- 3 toques na ordem quadril → joelho → tornozelo; desenha a coxa e a canela; chama `Angulos`.
- Modo "de lado" (alvo ajustável) e "de frente" (escolha da perna). Botões Desfazer e Limpar.
- Aviso fixo: régua, não diagnóstico.

Prompt para Claude Code ou Codex construir a página:

```
Crie kit/medidor.html, uma página única sem build que usa kit/angulos.js. Carrega vídeo ou foto local (sem upload),
deixa pausar o vídeo e congelar o quadro num canvas, recebe 3 toques (quadril, joelho, tornozelo) e mostra:
de lado, o ângulo do joelho e "chegou"/"faltou descer" contra um alvo ajustável (padrão 90°, folga 10°);
de frente, o desvio do joelho em % e alerta acima de 5%, com a escolha da perna pelo lado da imagem.
Funciona no celular (toque). Teste no Chromium headless com uma imagem sintética e confira os dois resultados.
```

## 5. Teste no navegador

Com Playwright: gere uma imagem cinza (`ffmpeg -f lavfi -i color=c=gray:s=640x480 -frames:v 1 teste.png`), carregue no
`#arq`, clique em (100,200), (300,200), (300,400) → "Chegou: joelho a 90°". No modo frente, (300,50), (340,250),
(300,450) com a perna da esquerda → alerta de ~10%.

## 6. Publicar

`.github/workflows/pages.yml` (build + deploy separados, `upload-pages-artifact` com `path: '.'`), depois
`gh api -X POST repos/<owner>/<repo>/pages -f build_type=workflow`. O medidor fica em `…/kit/medidor.html` e o guia em
`…/guia/`.

```mermaid
flowchart LR
  A[vídeo do celular] --> B[quadro congelado]
  B --> C[3 toques]
  C --> D[angulos.js]
  D --> E{de lado?}
  E -- sim --> F[ângulo × alvo]
  E -- não --> G[desvio × 5%]
```
