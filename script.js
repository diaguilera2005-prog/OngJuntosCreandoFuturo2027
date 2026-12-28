const respuestas = {
  "hola": "Hola, soy el asistente de Juntos Creando Futuro 😊",
  "quienes son": "Somos una ONG fundada en 2017 enfocada en la protección de niños y adolescentes. 😊",
  "mision": "Nuestra misión es apoyar a niños y familias en situación vulnerable. 😊",
  "contacto": "Puedes escribirnos a ongjcfsb@gmail.com 😊",
  "que escribo para contactarlos": "Para contactarnos necesitas rellenar el formulario colocando tu nombre, tu correo personal y mencionando de qué forma quieres aportar 😊",
  "direccion": "Estamos en Los Ángeles, Biobío, Chile. 😊",
  "vision": "Como institución nuestra visión es garantizar que ningún niño quede atrás, promoviendo una infancia digna, segura y con igualdad de oportunidades. 😊"
};

const chatBtn = document.getElementById("chatBtn");
if (chatBtn) {
  chatBtn.onclick = () => {
    const box = document.getElementById("chatBox");
    if (!box) return;
    box.style.display = box.style.display === "block" ? "none" : "block";
  };
}

const userInput = document.getElementById("userInput");
if (userInput) {
  userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      const msg = this.value.toLowerCase().trim();
      if (!msg) return;

      const messages = document.getElementById("messages");
      const userMsg = document.createElement("p");
      userMsg.textContent = "Tú: " + msg;
      messages.appendChild(userMsg);

      let respuesta = "No tengo esa información aún.";
      for (const clave in respuestas) {
        if (msg.includes(clave)) {
          respuesta = respuestas[clave];
        }
      }

      const botMsg = document.createElement("p");
      botMsg.textContent = "IA: " + respuesta;
      messages.appendChild(botMsg);

      this.value = "";
      messages.scrollTop = messages.scrollHeight;
    }
  });
}

function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks) {
    navLinks.classList.toggle("active");
  }
}

function responder(clave) {
  const normalizada = clave.toLowerCase();
  const messages = document.getElementById("messages");
  if (!messages) return;

  const userMsg = document.createElement("p");
  userMsg.textContent = "Tú: " + clave;
  messages.appendChild(userMsg);

  const respuesta = respuestas[normalizada] || "No tengo esa información aún.";

  const botMsg = document.createElement("p");
  botMsg.textContent = "IA: " + respuesta;
  messages.appendChild(botMsg);

  messages.scrollTop = messages.scrollHeight;
}

let current = 0;

function moveSlide(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  if (!slides.length || !dots.length) return;

  slides[current]?.classList.remove("active");
  dots[current]?.classList.remove("active");

  current = index;

  slides[current]?.classList.add("active");
  dots[current]?.classList.add("active");
}

setInterval(() => {
  const slides = document.querySelectorAll(".slide");
  if (!slides.length) return;
  const next = (current + 1) % slides.length;
  moveSlide(next);
}, 5000);
