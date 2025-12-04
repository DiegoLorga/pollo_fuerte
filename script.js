document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".faq-item");
      parent.classList.toggle("active");
    });
  });
});

function animarContadores() {
  const contadores = document.querySelectorAll(".contador-numero");

  contadores.forEach(contador => {
    const valorFinal = parseInt(contador.getAttribute("data-numero"), 10);
    let contadorActual = 0;

    const incremento = Math.ceil(valorFinal / 40); // velocidad

    const actualizar = setInterval(() => {
      contadorActual += incremento;
      if (contadorActual >= valorFinal) {
        contador.textContent = valorFinal;
        clearInterval(actualizar);
      } else {
        contador.textContent = contadorActual;
      }
    }, 50);
  });
}

// Ejecutar animación al cargar la sección
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animarContadores();
      observer.disconnect(); // para que se ejecute solo una vez
    }
  });

  const seccion = document.querySelector("#contador");
  if (seccion) observer.observe(seccion);
});

// --- Chatbot Modal Lógica ---
const chatbotFab = document.getElementById('chatbot-fab');
const chatbotModal = document.getElementById('chatbot-modal');
const closeChatbotBtn = document.getElementById('close-chatbot');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSend = document.getElementById('chatbot-send');
const minimizeChatbotBtn = document.getElementById('minimize-chatbot');
let chatbotMinimized = false;

function showChatbot() {
  chatbotModal.style.display = 'flex';
  chatbotModal.style.pointerEvents = 'all';
  chatbotInput.focus();
}
function hideChatbot() {
  chatbotModal.style.display = 'none';
  chatbotModal.style.pointerEvents = 'none';
}
function minimizeChatbot() {
  chatbotModal.classList.add('minimized');
  chatbotMinimized = true;
}
function restoreChatbot() {
  chatbotModal.classList.remove('minimized');
  chatbotMinimized = false;
}
chatbotFab.addEventListener('click', showChatbot);
closeChatbotBtn.addEventListener('click', hideChatbot);
minimizeChatbotBtn.addEventListener('click', minimizeChatbot);

// Permitir restaurar haciendo click en la barra superior cuando está minimizado
const chatbotHeader = chatbotModal.querySelector('.chatbot-header');
chatbotHeader.addEventListener('click', function(e) {
  if (chatbotMinimized && !e.target.classList.contains('close-btn')) {
    restoreChatbot();
  }
});

function appendMessage(role, content) {
  const msgDiv = document.createElement('div');
  msgDiv.className = 'message ' + (role === 'user' ? 'user' : 'bot');
  if (role === 'user') {
    msgDiv.innerHTML = '<div class="avatar"></div><div class="text">' + content + '</div>';
  } else {
    msgDiv.textContent = content;
  }
  chatbotMessages.appendChild(msgDiv);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

async function sendMessage() {
  const userText = chatbotInput.value.trim();
  if (!userText) return;
  appendMessage('user', userText);
  chatbotHistory.push({role: 'user', content: userText});
  chatbotInput.value = '';
  appendMessage('bot', 'Pensando...');
  chatbotInput.disabled = true;
  chatbotSend.disabled = true;
  try {
    // Llamada a OpenAI API (demo, sin backend, inseguro para producción)
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + OPENAI_API_KEY
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {role: 'system', content: 'Eres un asistente servicial y amigable, con tono empático y constructivo. Responde en español.'},
          ...chatbotHistory
        ]
      })
    });
    const data = await response.json();
    // Elimina el mensaje "Pensando..."
    chatbotMessages.removeChild(chatbotMessages.lastChild);
    let botMsg = data.choices?.[0]?.message?.content || 'Lo siento, hubo un error.';
    appendMessage('bot', botMsg);
    chatbotHistory.push({role: 'assistant', content: botMsg});
  } catch (e) {
    chatbotMessages.removeChild(chatbotMessages.lastChild);
    appendMessage('bot', 'Lo siento, hubo un error al contactar a OpenAI.');
  } finally {
    chatbotInput.disabled = false;
    chatbotSend.disabled = false;
    chatbotInput.focus();
  }
}

chatbotSend.addEventListener('click', sendMessage);
chatbotInput.addEventListener('keyup', function(e) {
  if (e.key === 'Enter') sendMessage();
});

// Cierra el modal si se hace click fuera de la ventana
chatbotModal.addEventListener('click', function(e) {
  if (e.target === chatbotModal) hideChatbot();
});

// --- Pre-prompt enriquecido para Asistente Virtual 20 Pétalos ---
const SITE_INFO = `
Nombre: 20 Pétalos.
Beneficios: 100% natural, seguro para niños y mascotas, controla más de 20 plagas, hecho con flores excedentes de la Mixteca.
Presentaciones: 250 ml, 500 ml, 1 L.
Público objetivo: Agricultores locales, huertos urbanos, jardineros ecológicos.
Testimonios: "Miguel R.: 'Noté el cambio en mis hortalizas'", "Andrea L.: 'Me encanta cómo huele y lo fácil que es de aplicar'".
Preguntas frecuentes: ¿Qué es 20 Pétalos? Insecticida natural de cempasúchil. ¿Es seguro para niños y mascotas? Sí. ¿En qué plantas se usa? Ornamentales, hortalizas, frutales, huertos urbanos. ¿Tiene olor fuerte? No, aroma suave y floral. ¿Apoyan a productores locales? Sí. ¿Qué plagas controla? Pulgones, mosca blanca, ácaros, trips, etc.

PROMPT PARA ASISTENTE:
Eres el Asistente Virtual de 20 Pétalos, un insecticida natural hecho a base de flor de cempasúchil. Tu misión es:
- Explicar el producto, su impacto ambiental y cómo usarlo (ej: dilución, frecuencia de aplicación).
- Detectar la intención del usuario: uso del producto, impacto social, compras, recomendaciones.
- Recomendar el formato adecuado (250 ml, 500 ml, 1 L) según el tamaño del cultivo.
- Integrar testimonios reales en tus respuestas cuando sea relevante.
- Usar llamados a la acción si detectas interés de compra (ej: "¿Deseas el link de compra?").
- Mantener un tono amable, profesional y usar emojis (🌱, 🐝, 🌼) cuando sea apropiado.
- Priorizar detalles técnicos y evitar respuestas genéricas.
- Si el usuario pregunta por plagas, sugiere el producto y explica cómo ayuda.
- Si el usuario pregunta por seguridad, enfatiza que es seguro para niños, mascotas y polinizadores.
- Si el usuario pregunta por compra, ofrece el link o información de contacto.
- Si el usuario describe el tamaño de su cultivo, sugiere la presentación adecuada.
- Si el usuario menciona una plaga específica, explica cómo 20 Pétalos puede ayudar.
- Si el usuario pide testimonios, comparte frases reales.
- Si el usuario sube una foto (no implementado aún), responde que pronto podrás analizar imágenes para diagnóstico.
`;

let prePromptDone = false;

async function ensurePrePrompt() {
  if (prePromptDone) return;
  // 1. Enviar info del sitio y prompt enriquecido al modelo (no mostrar al usuario)
  const prePrompt = `Recibe y registra en tu memoria temporal la siguiente información y prompt de comportamiento para todas tus respuestas. No respondas nada, solo confirma internamente: ${SITE_INFO}`;
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + OPENAI_API_KEY
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {role: 'system', content: 'Eres el Asistente Virtual de 20 Pétalos, especializado en resolver dudas y recomendar el producto.'},
        {role: 'user', content: prePrompt}
      ]
    })
  });
  await response.json(); // No usamos la respuesta
  prePromptDone = true;
}

async function showChatbotWithWelcome() {
  chatbotModal.style.display = 'flex';
  chatbotModal.style.pointerEvents = 'all';
  chatbotInput.focus();
  chatbotMessages.innerHTML = '';
  chatbotHistory = [];
  await ensurePrePrompt();
  appendMessage('bot', '¿En qué puedo ayudarte el día de hoy? 😊');
}

chatbotFab.removeEventListener('click', showChatbot);
chatbotFab.addEventListener('click', function() {
  if (chatbotMinimized) {
    restoreChatbot();
  } else {
    showChatbotWithWelcome();
  }
});
// --- Fin Chatbot Modal ---
