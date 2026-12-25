# 🪞 Confere Agachamento — el ojo de tu entrenador en el video de tu celular

[![Confere Agachamento](guia/assets/banner-es.jpg)](https://inematds.github.io/confere-agachamento/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Un kit gratuito para quienes entrenan en casa y quieren saber si hacen bien la sentadilla. Grabas el entrenamiento con el
celular, pausas en el punto más bajo y marcas tres puntos: cadera, rodilla y tobillo. El medidor muestra el ángulo de la
rodilla (de lado) o si la rodilla se movió hacia adentro (de frente). Es el mismo cálculo que hace un espejo con
inteligencia artificial, sin equipos costosos y sin enviar tu video a ningún lado. Solo necesitas un celular y un
navegador.

## 📖 Guía de uso

Guía completa (página de presentación + instrucciones paso a paso): **https://inematds.github.io/confere-agachamento/guia/es/**

🎬 Video: https://youtube.com/shorts/PeuMRwf9BhI

🧰 Medidor en línea (se abre en el navegador, sin instalar nada): **https://inematds.github.io/confere-agachamento/kit/medidor.html?lang=es**

## Para empezar: pega este pedido en tu IA (Claude Code o Codex)

```
Lee el repositorio https://github.com/inematds/confere-agachamento (el README, kit/medidor.html, kit/angulos.js y kit/checklist-espelho-ou-app.es.md). Explícame en palabras sencillas qué mide el medidor y qué no mide. No instales ni cambies nada hasta que yo te dé el visto bueno. Cuando te lo dé, descarga el kit en una carpeta mía, ejecuta las pruebas, muéstrame que pasaron y abre el medidor en mi navegador. Después, guíame para grabar mi sentadilla de lado y de frente, y revisa el resultado conmigo. Si estoy pensando en comprar un espejo o una app de entrenamiento con cámara, revisa conmigo la lista de verificación punto por punto y calcula el costo total a 12 y 24 meses. Recuerda que esto no sustituye a un profesional de la educación física o de la salud.
```

## Cómo usarlo sin instalar y dónde descargarlo

- **¿Solo quieres usarlo, sin instalar nada?** Abre el [medidor en línea](https://inematds.github.io/confere-agachamento/kit/medidor.html?lang=es).
  El cálculo se hace en tu navegador y el video se queda en tu dispositivo. Verificado el 15/12/2026.
- **¿Dónde descargarlo?** El kit es una página que se abre en el navegador. Puedes descargarlo desde el repositorio:
  https://github.com/inematds/confere-agachamento

## Qué no promete el kit

- **Dar un diagnóstico.** El medidor sirve para tomar medidas. Si tienes dolor, una lesión o dudas, consulta a un profesional de la educación física o de la salud.
- **Detectar los puntos automáticamente.** Tú marcas la cadera, la rodilla y el tobillo. El medidor funciona sin IA.
- **Contar repeticiones o avisarte durante el entrenamiento.** Revisas la sentadilla después, en el video.

## Cuánto cuesta

Nada: la guía, el medidor y la lista de verificación son gratuitos y no se cobra por usarlos. Solo necesitas un celular que grabe video y un navegador. La ayuda de la IA es opcional: si quieres, usa tu suscripción de Claude o de Codex. Consulta el precio en el sitio oficial.

- **🧠 IA:** Opcional: con la solicitud lista, la IA te explica el kit, te guía en la grabación, lee el resultado y repasa la lista de verificación contigo. Esto consume el límite de tu plan.
- **⚙️ Programa, sin IA:** El medidor calcula el ángulo y la desviación de la rodilla en tu navegador, sin IA. El video no se envía. La prueba del cálculo también se ejecuta en la computadora.

## Qué incluye el kit

Este kit te ayuda a revisar tu sentadilla en casa con un video o una foto y a saber qué preguntar antes de pagar por un espejo o una app de entrenamiento con cámara. Para eso, recibes lo siguiente:

**Las partes principales**

- **[Medidor de lado](kit/medidor.html)**: muestra el ángulo de la rodilla a partir de los tres puntos que marcas y te dice si alcanzaste el ángulo objetivo o si te faltó bajar un poco más.
- **[Medidor de frente](kit/medidor.html)**: muestra cuánto se desvió la rodilla de la línea entre la cadera y el tobillo y te avisa si el desvío hacia adentro supera el 5% del largo de la pierna.
- **[Lista de verificación antes de comprar](kit/checklist-espelho-ou-app.es.md)**: te dice qué revisar antes de comprar un espejo o una app: cómo corrige tu postura, cómo usa la cámara en casa, cuánto cuesta y cuánto espacio necesitas. Está disponible en portugués, inglés y español.

**Qué más incluye**

- **[Cálculo del medidor](kit/angulos.js)**: calcula el ángulo y el desvío de la rodilla en un archivo separado que puedes leer y usar en otra página.
- **[Pruebas del cálculo](kit/teste.cjs)**: comprueba el cálculo con 15 casos cuyos resultados ya se conocen. Solo esta parte requiere Node.js, un programa gratuito.
- **[Playbook (en portugués)](PLAYBOOK.md)**: te enseña a armar el kit desde cero e incluye un texto listo para pedirle a tu IA que cree la página del medidor.

---

## Instalación técnica

### Requisitos
- Un navegador moderno (Chrome, Edge, Firefox o Safari) para usar el medidor.
- Node.js 18 o posterior, solo para ejecutar las pruebas de los cálculos.

### Archivos
| Archivo | Qué hace |
|---|---|
| `kit/medidor.html` | La página del medidor carga un video o una foto, congela el cuadro, registra los 3 puntos que marcas y muestra el resultado. Todo sucede en el navegador. |
| `kit/angulos.js` | Los cálculos del medidor: `anguloJoelho(quadril, joelho, tornozelo)`, `avaliaProfundidade(angulo, alvo=90, folga=10)` y `desvioJoelho(quadril, joelho, tornozelo, perna, limite=5)`. Funciona en el navegador y en Node. |
| `kit/teste.cjs` | 15 pruebas de los cálculos. |
| `kit/checklist-espelho-ou-app.es.md` | La lista de verificación para revisar antes de pagar por un espejo o una app de entrenamiento con cámara. |
| `guia/` | La página de la guía (PT, `en/`, `es/`). |
| `PLAYBOOK.md` | Los pasos para pasar de una carpeta vacía a un kit que funciona (en portugués). |

### Cómo funciona por dentro
- **De lado:** se calcula el ángulo de la rodilla entre los vectores rodilla→cadera y rodilla→tobillo (`acos` del producto escalar).
  180° corresponde a la pierna estirada y 90° al muslo paralelo al piso. Se alcanza la profundidad cuando el ángulo es ≤ al objetivo + 10°.
- **De frente:** se traza la línea cadera→tobillo y se mide, a la altura de la rodilla, la distancia horizontal entre la rodilla y esa línea.
  La desviación se expresa como porcentaje de la distancia entre la cadera y el tobillo. Es positiva cuando la rodilla se mueve hacia el centro del cuerpo.
  Indicas la pierna según el lado de la imagen (izquierda o derecha). Se activa una alerta por encima del 5%. Si la rodilla se mueve hacia afuera, no se activa la alerta.

### Pruebas
```bash
node kit/teste.cjs
```
Las pruebas cubren la pierna estirada (180°), el muslo paralelo al piso (90°), la media sentadilla (135°), el orden de los puntos,
un punto repetido, un punto faltante, la profundidad alcanzada, la profundidad insuficiente, un objetivo de profundidad personalizado,
la rodilla alineada, la desviación hacia adentro en ambas piernas, la desviación hacia afuera, los pies separados (línea inclinada)
y una selección de pierna no válida. El 15/12/2026 pasaron 15 de 15 pruebas.

### Ejecutar el medidor localmente
```bash
git clone https://github.com/inematds/confere-agachamento
cd confere-agachamento
xdg-open kit/medidor.html   # en Mac: open kit/medidor.html · en Windows: start kit\medidor.html
```

## El proceso, de principio a fin

| # | Paso | Comando | Quién lo hace |
|---|---|---|---|
| 1 | Grabar 5 sentadillas de lado (y de frente) con el celular fijo | — | 🧠 tú |
| 2 | Abrir el medidor y elegir el video | abrir `kit/medidor.html` o el medidor en línea | 🧠 tú |
| 3 | Pausar en el punto más bajo y marcar la cadera, la rodilla y el tobillo | — | 🧠 tú |
| 4 | Calcular el ángulo o la desviación y mostrar el resultado | `kit/angulos.js` (en el navegador) | ⚙️ script |
| 5 | Verificar los cálculos antes de cambiar el código | `node kit/teste.cjs` | ⚙️ script |
| 6 | Revisar la lista de verificación antes de comprar un espejo o una app | `kit/checklist-espelho-ou-app.es.md` | 🧠 tú (o 🤖 la IA, con el pedido de arriba) |
| 7 | Publicar los cambios | `git push` (GitHub Pages publica la guía y el medidor) | ⚙️ GitHub Actions |

---

Kit abierto y gratuito de [INEMA.CLUB](https://inema.club).