
// =====================================
// RAÍZA | PANTALLA EXPLORAR
// =====================================

// Recuperar la categoría seleccionada
const params = new URLSearchParams(window.location.search);
const category = params.get("categoria") || "";


// Elementos de la página
const welcomeTitle = document.getElementById("welcomeTitle");
const welcomeDescription = document.getElementById("welcomeDescription");

const needForm = document.getElementById("needForm");
const needDescription = document.getElementById("needDescription");
const characterCount = document.getElementById("characterCount");

const formError = document.getElementById("formError");
const resultPanel = document.getElementById("resultPanel");

const summaryCategory = document.getElementById("summaryCategory");
const summarySupport = document.getElementById("summarySupport");
const summaryDescription = document.getElementById("summaryDescription");

const editButton = document.getElementById("editButton");


// =====================================
// PERSONALIZAR SEGÚN LA CATEGORÍA
// =====================================

const welcomeMessages = {
  "Bienestar emocional": {
    title: "¿Cómo te has estado sintiendo?",
    description: "Este es un espacio para expresar lo que estás viviendo, sin juicios y a tu propio ritmo.",
    placeholder: "Quiero compartir cómo me he sentido..."
  },

  "Orientación y apoyo": {
    title: "¿Qué tipo de orientación necesitas?",
    description: "Podemos ayudarte a explorar información, acompañamiento y alternativas de apoyo.",
    placeholder: "Estoy buscando orientación sobre..."
  },

  "Prevención y hábitos": {
    title: "¿Qué te gustaría mejorar?",
    description: "Pequeños cambios pueden abrir nuevas posibilidades para cuidar diferentes aspectos de tu bienestar.",
    placeholder: "Me gustaría trabajar en mis hábitos porque..."
  },

  "No sé por dónde empezar": {
    title: "Podemos comenzar por escucharte.",
    description: "No necesitas tener claro qué buscas. Cuéntanos lo que está pasando y encontraremos un punto de partida.",
    placeholder: "No sé exactamente qué necesito, pero..."
  }
};


// Comprobar que la categoría exista
if (!welcomeMessages[category]) {

  window.location.replace("index.html#explorar");

} else {

  welcomeTitle.textContent = welcomeMessages[category].title;

  welcomeDescription.textContent =
    welcomeMessages[category].description;

  needDescription.placeholder =
    welcomeMessages[category].placeholder;
}


// =====================================
// CONTADOR DE CARACTERES
// =====================================

needDescription.addEventListener("input", () => {

  characterCount.textContent = needDescription.value.length;

});


// =====================================
// ENVIAR RESPUESTAS
// =====================================

needForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const description = needDescription.value.trim();

  const selectedSupport = document.querySelector(
    'input[name="supportType"]:checked'
  );

  // Validar información
  if (!description || !selectedSupport) {

    formError.hidden = false;
    return;

  }

  formError.hidden = true;

  // Mostrar resumen
  summaryCategory.textContent = category;

  summarySupport.textContent = selectedSupport.value;

  summaryDescription.textContent = description;

  // Ocultar formulario y mostrar resultado
  needForm.hidden = true;
  resultPanel.hidden = false;

  // Mostrar resultado
  resultPanel.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});


// =====================================
// MODIFICAR RESPUESTAS
// =====================================

editButton.addEventListener("click", () => {

  resultPanel.hidden = true;
  needForm.hidden = false;

  needForm.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});
