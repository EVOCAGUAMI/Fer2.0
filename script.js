/* =========================================================
   EDITA ESTE BLOQUE: el texto de la carta y el momento de desbloqueo
   ========================================================= */
const CONFIG = {
  // Lunes 7 de diciembre de 2026, 7:00 pm en Ciudad de México (UTC-6, sin horario de verano)
  // = martes 8 de diciembre de 2026, 01:00 UTC. En Date.UTC los meses empiezan en 0 (11 = diciembre).
  unlockAt: Date.UTC(2026, 11, 6, 1, 0, 0),

  to: "Fer",
  lines: [
    "Si en algún momento vuelves a leer esto y crees que hay un minimo chance de hacer las cosas bien, por favor márcame. Sinceramente quiero disculparme con tus papás y hacer las cosas bien, por nosotros y por ti, por tu paz y por todo lo que siento por ti. Si lees creo que piensas lo mismo que yo, y quiero que sepas que de verdad quiero elegirte, pero esto es algo que los dos tenemos que hacer. No quiero que dejes de lado a tu familia, pero se que yo todavía puedo hacer algo más por nosotros. Te amo Chinos <3",
    "Fernanda, te escribo esto desde el viernes, no quiero interrumpir en lo que tuvieras que hacer este fin. Me quedé pensando toda la semana el por qué no quieres que hablemos… la semana pasada sentí mucho y no me lo saco de la cabeza todavía.",
    "Creo que entiendo el por qué no quieres que hablemos o que nos veamos, pero me gustaría escucharlo directamente de ti, no solo intuir que es lo que piensas.",
    "He reflexionado mucho sobre mí mismo estos últimos meses, y quiero pedirte perdón. Me he dado cuenta de que yo tampoco me interesé tanto en las cosas que a ti te gustan o gustaban, en que me cerré mucho en ser yo y aferrarme a esa idea.",
    "Tengo que confesarte que no te dejo de querer ni de amar, que cada vez que dejamos de hablar me duele, que quisiera haber hecho las cosas diferentes y que incluso tengo ideas cada poco tiempo de que podría hacer para enmendar algunas cosas. Así como te pido perdón a ti, quisiera que le hicieras llegar mi perdón a tus papás por lo que pasó a principios de año. Es uno de mis mayores arrepentimientos de los últimos años y me hace enojarme conmigo mismo el pensar que en un día tan delicado no pude más con mi propia mente. La semana pasada pensé de verdad en cuán en paz me siento contigo, la verdad es que no estaba tan lejos de hablar contigo, de nosotros.",
    "No te voy a negar que la historia con las flores me partió el corazón, pero al mismo tiempo me hizo pensar en si de verdad el intentarlo de nuevo juntos era lo mejor para ti. Sé que hay cosas que siempre buscaste que yo no tenía, cuando me propuse cambiar el contexto de la relación y mi orgullo y falta de empatía en hablar con tus papás hicieron las cosas mucho más difíciles.",
    "Quiero que realmente sepas que te amo todavía, y lo haré por un buen rato. Y por más que quiera arreglar ciertas cosas y intentarlo de forma más seria, no quiero ni presionarte ni frenar lo que sea que puedas tener en marcha con otra persona.",
    "No me urge una respuesta, quiero que las cosas sean con más calma si no te molesta. Más tiempo para pensar, más comunicación y más de lo que sea necesario. Si crees que intentarlo de nuevo no es lo mejor agradecería que me lo dejaras saber, aunque también entendería el silencio como una respuesta totalmente entendible."
  ],
  from: ""   // firma opcional (déjala vacía para no mostrar nada)
};
/* ========================================================= */

const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");
const params = new URLSearchParams(location.search);
const previewing = params.get("preview") === "1";   // agrega ?preview=1 a la URL para probar la carta

/* Show the unlock time in the visitor's own time zone, only if it differs */
(function showLocalTime() {
  try {
    const when = new Date(CONFIG.unlockAt);
    const fmt = (tz) => new Intl.DateTimeFormat("es-MX", {
      weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit",
      ...(tz ? { timeZone: tz } : {})
    }).format(when);
    const mine = fmt();
    if (mine !== fmt("America/Mexico_City")) {
      const el = $("local");
      el.textContent = "En tu zona horaria: " + mine;
      el.hidden = false;
    }
  } catch (e) { /* older browsers: skip */ }
})();

/* Build the card */
function buildCard() {
  const letter = $("letter");
  letter.innerHTML = "";

  const heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  heart.setAttribute("viewBox", "0 0 32 29");
  heart.setAttribute("class", "heart");
  heart.setAttribute("aria-hidden", "true");
  heart.innerHTML = '<path d="M16 28C-9 11 5-5 16 6 27-5 41 11 16 28Z"/>';
  letter.appendChild(heart);

  const h = document.createElement("h2");
  h.textContent = CONFIG.to;
  letter.appendChild(h);

  CONFIG.lines.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    letter.appendChild(p);
  });

  if (CONFIG.from) {
    const sign = document.createElement("p");
    sign.className = "sign";
    sign.textContent = CONFIG.from;
    letter.appendChild(sign);
  }

  const rule = document.createElement("div");
  rule.className = "rule";
  letter.appendChild(rule);
}

function startPetals() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = $("petals");
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "vw";
    p.style.setProperty("--s", (10 + Math.random() * 12).toFixed(1) + "px");
    p.style.setProperty("--d", (9 + Math.random() * 9).toFixed(1) + "s");
    p.style.setProperty("--delay", (-Math.random() * 14).toFixed(1) + "s");
    p.style.setProperty("--x", (Math.random() * 160 - 80).toFixed(0) + "px");
    box.appendChild(p);
  }
}

let unlocked = false;
function showCard(animate) {
  if (unlocked) return;
  unlocked = true;
  clearInterval(timer);
  buildCard();
  document.title = "Para ti";

  const reveal = () => {
    $("vault").hidden = true;
    $("stage").hidden = false;
    if (animate) $("stage").classList.add("reveal");
    startPetals();
  };

  if (animate) {
    $("vault").classList.add("leaving");   // seal cracks, screen fades
    setTimeout(reveal, 950);
  } else {
    reveal();
  }
}

function tick() {
  const left = CONFIG.unlockAt - Date.now();
  if (left <= 0) { showCard(true); return; }
  const total = Math.floor(left / 1000);
  $("d").textContent = pad(Math.floor(total / 86400));
  $("h").textContent = pad(Math.floor((total % 86400) / 3600));
  $("m").textContent = pad(Math.floor((total % 3600) / 60));
  $("s").textContent = pad(total % 60);
}

let timer;
if (previewing || Date.now() >= CONFIG.unlockAt) {
  showCard(false);
} else {
  tick();
  timer = setInterval(tick, 250);
}
