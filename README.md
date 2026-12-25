# 🪞 Confere Agachamento — o olho do personal, no vídeo do seu celular

[![Confere Agachamento](guia/assets/banner.jpg)](https://inematds.github.io/confere-agachamento/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Um kit gratuito para quem treina em casa e quer saber se o agachamento está certo. Você grava o treino com o
celular, pausa no ponto mais baixo e marca três pontos: quadril, joelho e tornozelo. O medidor mostra o ângulo do
joelho (de lado) ou se o joelho entrou para dentro (de frente). É a mesma conta que um espelho com inteligência
artificial faz, sem aparelho caro e sem enviar o seu vídeo para lugar nenhum. Precisa só de um celular e de um
navegador.

## 📖 Guia de uso

Guia completo (landing + passo a passo): **https://inematds.github.io/confere-agachamento/guia/**

🎬 Vídeo: https://youtube.com/shorts/PeuMRwf9BhI

🧰 Medidor online (abre no navegador, sem instalar): **https://inematds.github.io/confere-agachamento/kit/medidor.html**

## Para começar: cole este pedido na sua IA (Claude Code ou Codex)

```
Leia o repositório https://github.com/inematds/confere-agachamento (o README, o kit/medidor.html, o kit/angulos.js e o kit/checklist-espelho-ou-app.md). Me explique em linguagem simples o que o medidor mede e o que ele não mede. Não instale nem mude nada antes do meu sim. Com o meu sim: baixe o kit numa pasta minha, rode os testes e me mostre que passaram, e abra o medidor no meu navegador. Depois me guie para gravar o meu agachamento de lado e de frente, e leia comigo o resultado. Se eu estiver pensando em comprar um espelho ou app de treino com câmera, passe o checklist comigo, item por item, e some o custo em 12 e 24 meses. Lembre que isto não substitui um profissional de educação física ou de saúde.
```

## Usar sem instalar e onde baixar

- **Quer só usar, sem instalar?** Abra o [medidor online](https://inematds.github.io/confere-agachamento/kit/medidor.html).
  O vídeo não é enviado: a conta roda na sua tela. Conferido em 15/12/2026.
- **Onde baixar?** Não há instalador: o kit é uma página que abre no navegador. O repositório é
  https://github.com/inematds/confere-agachamento

## O que o kit não promete

- **Diagnóstico.** É uma régua. Dor, lesão ou dúvida: procure um profissional de educação física ou de saúde.
- **Achar os pontos sozinho.** Não tem IA: quem marca quadril, joelho e tornozelo é você.
- **Contar repetições ou avisar durante o treino.** Aqui você confere depois, no vídeo.

## Quanto custa

Nada: o guia, o medidor e o checklist são gratuitos e não há cobrança por uso. Você só precisa de um celular que grave vídeo e de um navegador. A ajuda da IA é opcional: se quiser, ela usa a sua assinatura do Claude ou do Codex. Confira o preço no site oficial.

- **🧠 IA:** Opcional: com o pedido pronto, a IA explica o kit, guia a gravação, lê o resultado e passa o checklist com você. Isso gasta o limite do seu plano.
- **⚙️ Programa, sem IA:** O medidor calcula o ângulo e o desvio do joelho no seu navegador, sem IA. O vídeo não é enviado. O teste da conta também roda no computador.

## O que vem no kit

Este kit serve para você conferir o seu agachamento num vídeo ou foto, em casa, e saber o que perguntar antes de pagar por um espelho ou app com câmera. Para isso, você recebe:

**As peças principais**

- **[Medidor de lado](kit/medidor.html)**: mostra o ângulo do joelho nos três pontos que você marca e diz se chegou ao alvo ou faltou descer.
- **[Medidor de frente](kit/medidor.html)**: mostra quanto o joelho saiu da linha entre quadril e tornozelo e alerta se entrou mais de 5% para dentro.
- **[Checklist antes de comprar](kit/checklist-espelho-ou-app.md)**: lista o que conferir num espelho ou app: correção, câmera em casa, custo e espaço; em português, inglês e espanhol.

**O que vem junto**

- **[A conta do medidor](kit/angulos.js)**: calcula o ângulo e o desvio do joelho num arquivo separado, que dá para ler e usar em outra página.
- **[Testes da conta](kit/teste.cjs)**: confere a conta em 15 casos de resposta conhecida; só esta peça precisa do Node.js, um programa gratuito.
- **[Playbook](PLAYBOOK.md)**: ensina a montar o kit do zero, com um pedido pronto para a sua IA criar a página do medidor.

---

## Instalação técnica

### Pré-requisitos
- Um navegador moderno (Chrome, Edge, Firefox ou Safari) para o medidor.
- Node.js 18 ou mais novo, só para rodar os testes da conta.

### Arquivos
| Arquivo | O que faz |
|---|---|
| `kit/medidor.html` | A página do medidor: carrega vídeo ou foto, congela o quadro, recebe os 3 toques e mostra o resultado. Tudo no navegador. Em 3 idiomas: `?lang=pt`, `?lang=en`, `?lang=es`. |
| `kit/angulos.js` | A conta: `anguloJoelho(quadril, joelho, tornozelo)`, `avaliaProfundidade(angulo, alvo=90, folga=10)` e `desvioJoelho(quadril, joelho, tornozelo, perna, limite=5)`. Funciona no navegador e no Node. |
| `kit/teste.cjs` | 15 testes da conta. |
| `kit/checklist-espelho-ou-app.md` | O checklist antes de pagar por espelho ou app de treino com câmera (versões `.en.md` e `.es.md`). |
| `guia/` | A página de guia (PT, `en/`, `es/`). |
| `PLAYBOOK.md` | Da pasta vazia ao kit funcionando. |

### Como funciona por dentro
- **De lado:** o ângulo no joelho entre os vetores joelho→quadril e joelho→tornozelo (`acos` do produto escalar).
  180° = perna esticada; 90° = coxa paralela ao chão. "Chegou" quando o ângulo ≤ alvo + 10°.
- **De frente:** a reta quadril→tornozelo é calculada na altura do joelho; o desvio horizontal do joelho até ela,
  em % da distância quadril–tornozelo, é positivo quando vai para o meio do corpo. Você informa a perna pelo lado
  da imagem (esquerda ou direita). Alerta acima de 5%. Joelho para fora não dispara alerta.

### Testes
```bash
node kit/teste.cjs
```
Cobrem: perna esticada (180°), coxa paralela (90°), meio agachamento (135°), ordem dos pontos, ponto repetido,
ponto faltando, profundidade que chegou, que faltou e com alvo próprio, joelho na linha, joelho para dentro nas duas
pernas, joelho para fora, pés afastados (linha inclinada) e perna inválida. Resultado em 15/12/2026: 15 de 15.

### Rodar o medidor localmente
```bash
git clone https://github.com/inematds/confere-agachamento
cd confere-agachamento
xdg-open kit/medidor.html   # no Mac: open kit/medidor.html · no Windows: start kit\medidor.html
```

## O processo, do início ao fim

| # | Passo | Comando | Quem faz |
|---|---|---|---|
| 1 | Gravar 5 agachamentos de lado (e de frente) com o celular parado | — | 🧠 você |
| 2 | Abrir o medidor e escolher o vídeo | abrir `kit/medidor.html` ou o medidor online | 🧠 você |
| 3 | Pausar no ponto mais baixo e marcar quadril, joelho e tornozelo | — | 🧠 você |
| 4 | Calcular ângulo ou desvio e mostrar o resultado | `kit/angulos.js` (no navegador) | ⚙️ script |
| 5 | Conferir a conta antes de mudar o código | `node kit/teste.cjs` | ⚙️ script |
| 6 | Antes de comprar espelho ou app: passar o checklist | `kit/checklist-espelho-ou-app.md` | 🧠 você (ou 🤖 a IA, pelo pedido acima) |
| 7 | Publicar mudanças | `git push` (o GitHub Pages publica guia e medidor) | ⚙️ GitHub Actions |

---

Kit aberto e grátis do [INEMA.CLUB](https://inema.club).
