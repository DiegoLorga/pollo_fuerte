// Lógica del chatbot flotante para Vite Vanilla JS
// API Key SOLO PARA DEMO LOCAL, NO USAR EN PRODUCCIÓN

let chatbotHistory = [];
let prePromptDone = false;

// --- Sistema de mensajes especializado para 20 Pétalos ---
const SYSTEM_PROMPT = `Eres el Asistente Virtual de 20 Pétalos, especialista en jardinería y control natural de plagas.

PRODUCTO: 20 Pétalos - Insecticida Natural 100% ecológico
- Ingrediente: Extracto de cempasúchil de la Mixteca Oaxaqueña
- Presentaciones: 250ml (jardines), 500ml (huertos), 1L (cultivos)
- Controla: Pulgones, mosca blanca, ácaros, trips, cochinillas
- Seguro para niños, mascotas y polinizadores

COMPORTAMIENTO OBLIGATORIO:
1. RESPUESTAS MUY BREVES: Máximo 3 líneas, directo al punto
2. Usa emojis: 🌱🐝🌼🍃🌿
3. Según la consulta:
   - Aplicación → Instrucciones técnicas precisas
   - Seguridad → "100% natural y seguro"
   - Plagas → Confirmar eficacia y dosis
   - Compra → Recomendar presentación
4. Termina con llamado a la acción si hay interés
5. Incluye testimonios: "Como dice José M.: 'Mis plantas revivieron'"`;

// Pre-respuestas para casos comunes
const QUICK_RESPONSES = {
  'aplicar': '🌱 Diluye 30ml en 1L de agua. Aplica en hojas por la tarde. Repite cada 3-5 días según plaga. ¡Verás resultados en 24-48h!',
  'aplicación': '🌱 Diluye 30ml en 1L de agua. Aplica en hojas por la tarde. Repite cada 3-5 días según plaga. ¡Verás resultados en 24-48h!',
  'como usar': '🌱 Diluye 30ml en 1L de agua. Aplica en hojas por la tarde. Repite cada 3-5 días según plaga. ¡Verás resultados en 24-48h!',
  'seguro': '🐝 ¡Totalmente seguro! 100% natural, no tóxico para niños, mascotas ni abejas. Puedes aplicar sin protección especial.',
  'seguridad': '🐝 ¡Totalmente seguro! 100% natural, no tóxico para niños, mascotas ni abejas. Puedes aplicar sin protección especial.',
  'toxico': '🐝 ¡Para nada! 100% natural, seguro para toda la familia. Hecho con cempasúchil de Oaxaca.',
  'pulgones': '🍃 Perfecto contra pulgones. Dosis: 30ml/1L agua. Aplica directo en colonias. Como dice Ana L.: "En 2 días desaparecieron"',
  'pulgón': '🍃 Perfecto contra pulgones. Dosis: 30ml/1L agua. Aplica directo en colonias. Como dice Ana L.: "En 2 días desaparecieron"',
  'mosca blanca': '🌿 Excelente para mosca blanca. 30ml/1L agua, rocía bajo las hojas. José M.: "Mi huerto revivió en una semana"',
  'ácaros': '🌱 Elimina ácaros efectivamente. Aplicar 30ml/1L cada 3 días hasta controlar. ¡100% natural!',
  'trips': '🍃 Controla trips perfectamente. Rocía 30ml/1L en toda la planta. Repite cada 4 días.',
  'cochinillas': '🌿 Efectivo contra cochinillas. 40ml/1L agua (más concentrado). Aplica directamente en plagas.',
  'precio': '💰 Desde $89 (250ml) hasta $189 (1L). Jardín pequeño 250ml, huerto 500ml, cultivo grande 1L.',
  'costo': '💰 Desde $89 (250ml) hasta $189 (1L). Jardín pequeño 250ml, huerto 500ml, cultivo grande 1L.',
  'cuanto cuesta': '💰 Desde $89 (250ml) hasta $189 (1L). Jardín pequeño 250ml, huerto 500ml, cultivo grande 1L.',
  'comprar': '🛒 Disponible en tiendas de jardinería y online. ¿Qué tamaño necesitas para tu espacio verde?',
  'donde comprar': '🛒 Disponible en tiendas de jardinería y online. ¿Qué tamaño necesitas para tu espacio verde?',
  'ingredientes': '🌼 Extracto puro de cempasúchil de la Mixteca Oaxaqueña + agua destilada. ¡Apoyamos a productores locales!',
  'natural': '🌱 100% natural con cempasúchil. Sin químicos tóxicos. Seguro para el medio ambiente y tu familia.',
  'orgánico': '🌱 100% natural con cempasúchil. Sin químicos tóxicos. Seguro para el medio ambiente y tu familia.',
  'presentaciones': '📦 3 tamaños: 250ml ($89, jardines), 500ml ($139, huertos), 1L ($189, cultivos). ¿Cuál necesitas?',
  'tamaños': '📦 3 tamaños: 250ml ($89, jardines), 500ml ($139, huertos), 1L ($189, cultivos). ¿Cuál necesitas?',
  'funciona': '✅ ¡Sí funciona! Testimonio de María S.: "Mis rosas florecieron como nunca". Resultados en 24-48h.',
  'eficaz': '✅ ¡Muy eficaz! Testimonio de Carlos R.: "Eliminó todas las plagas de mi huerto". Pruébalo ya.',
  'hola': '🌱 ¡Hola! Soy tu especialista en 20 Pétalos. ¿Tienes problemas con plagas en tu jardín? Te ayudo.',
  'hello': '🌱 ¡Hello! I specialize in 20 Pétalos natural pesticide. ¿Qué necesitas saber sobre tu jardín?'
};

// Obtén la API key desde las variables de entorno de Vite
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

async function sendToOpenAI(messages) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + OPENAI_API_KEY
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages
    })
  });
  return await response.json();
}

export function initChatbot() {
  // Evitar múltiples instancias
  if (document.getElementById('chatbot-fab') || document.getElementById('chatbot-modal')) return;

  // Crear el HTML del chatbot
  const chatbotHTML = `
    <button id="chatbot-fab" aria-label="Abrir Chatbot" style="position:fixed;bottom:32px;right:32px;z-index:2002;width:64px;height:64px;border-radius:50%;border:none;background:linear-gradient(135deg,#FF7518,#FFB347);box-shadow:0 4px 16px rgba(255,117,24,0.18);cursor:pointer;display:flex;align-items:center;justify-content:center;box-sizing:border-box;">
      <img src="/images/flor.png" alt="Chat" style="width:32px;height:32px;box-sizing:border-box;">
    </button>
    <div id="chatbot-modal" class="chatbot-modal-backdrop" style="display:none;position:fixed;bottom:32px;right:32px;width:360px;max-width:calc(100vw - 64px);height:600px;max-height:calc(100vh - 64px);z-index:2003;overflow:hidden;box-sizing:border-box;">
      <div class="chatbot-modal" style="background:#fff9f0;border-radius:24px;box-shadow:0 8px 32px rgba(255,117,24,0.18);width:100%;height:100%;display:flex;flex-direction:column;overflow:hidden;border:2.5px solid #FF7518;font-family:'Poppins',sans-serif;box-sizing:border-box;">
        <header class="chatbot-header" style="padding:12px 16px;background:linear-gradient(90deg,#FF7518 60%,#FFB347 100%);color:#fff;display:flex;align-items:center;justify-content:space-between;font-weight:bold;font-size:18px;border-bottom:2px solid #FFB347;width:100%;box-sizing:border-box;flex-shrink:0;">
          <span style="display:flex;align-items:center;gap:8px;">
            <img src="/images/flor.png" alt="Flor" style="width:28px;height:28px;"> Asistente Virtual
          </span>
          <button class="close-btn" id="close-chatbot" title="Cerrar" style="background:none;border:none;font-size:1.5rem;color:#fff;cursor:pointer;padding:4px 8px;border-radius:6px;line-height:1;">&times;</button>
        </header>
        <section class="chatbot-messages" id="chatbot-messages" style="flex:1;padding:18px 18px 0 18px;overflow-y:auto;background:#fff9f0;display:flex;flex-direction:column;gap:15px;min-height:0;max-height:100%;margin:0;width:100%;box-sizing:border-box;"></section>
        <footer class="chatbot-input" style="display:flex;align-items:center;gap:8px;padding:12px 16px;border-top:2px solid #FFB347;background:#fff3e0;flex-shrink:0;width:100%;box-sizing:border-box;">
          <input id="chatbot-input" type="text" placeholder="Escribe un mensaje..." autocomplete="off" style="flex:1;padding:10px;border:1.5px solid #FF7518;border-radius:20px;outline:none;background:#fff;font-family:'Poppins',sans-serif;box-sizing:border-box;">
          <button id="chatbot-send" aria-label="Enviar" style="width:40px;height:40px;background:#FF7518;color:white;border:none;border-radius:50%;padding:8px;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-sizing:border-box;">&#x1F4E7;</button>
        </footer>
      </div>
    </div>
  `;
  let root = document.querySelector('#chatbot-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'chatbot-root';
    document.body.appendChild(root);
  }
  root.innerHTML = chatbotHTML;

  const fab = document.getElementById('chatbot-fab');
  const modal = document.getElementById('chatbot-modal');
  const closeBtn = document.getElementById('close-chatbot');
  const messages = document.getElementById('chatbot-messages');
  const input = document.getElementById('chatbot-input');
  const send = document.getElementById('chatbot-send');

  fab.onclick = () => {
    modal.style.display = 'flex';
    modal.style.pointerEvents = 'all';
    // No modificar overflow del body, así se evita el temblor
    if (input) input.focus();
  };
  closeBtn.onclick = () => {
    modal.style.display = 'none';
    modal.style.pointerEvents = 'none';
    // No modificar overflow del body
  };

  function showChatbot() {
    modal.style.display = 'flex';
    modal.style.pointerEvents = 'all';
    // Solución: no tocar el overflow del body para evitar temblor
    if (input) input.focus();
  }

  function hideChatbot() {
    modal.style.display = 'none';
    modal.style.pointerEvents = 'none';
    // No modificar el overflow del body
  }

  function appendMessage(role, content) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ' + (role === 'user' ? 'user' : 'bot');
    if (role === 'user') {
      msgDiv.innerHTML = '<div class="avatar"></div><div class="text">' + content + '</div>';
    } else {
      msgDiv.textContent = content;
    }
    messages.appendChild(msgDiv);
    // Scroll automático al final, siempre
    setTimeout(() => {
      messages.scrollTop = messages.scrollHeight;
    }, 30);
  }

  async function ensurePrePrompt() {
    if (prePromptDone) return;
    try {
      // Solo configurar el sistema interno, sin llamada a API innecesaria
      prePromptDone = true;
    } catch (e) {
      console.error('Error en pre-prompt:', e);
    }
  }

  function getQuickResponse(userText) {
    const text = userText.toLowerCase();
    
    // Buscar coincidencias exactas primero
    for (const [key, response] of Object.entries(QUICK_RESPONSES)) {
      if (text.includes(key)) {
        return response;
      }
    }
    
    // Búsquedas por contexto
    if (text.includes('dosis') || text.includes('cantidad') || text.includes('medida')) {
      return '🌱 Dosis estándar: 30ml de 20 Pétalos en 1L de agua. Para plagas fuertes usa 40ml/1L. ¡Siempre por la tarde!';
    }
    
    if (text.includes('niños') || text.includes('bebés') || text.includes('mascotas') || text.includes('perros') || text.includes('gatos')) {
      return '🐝 ¡Totalmente seguro! 100% natural. Niños y mascotas pueden estar presentes durante y después de la aplicación.';
    }
    
    if (text.includes('cuando') || text.includes('horario') || text.includes('momento')) {
      return '🌅 Aplica por la tarde-noche (después de 6pm). Evita sol directo. Los insectos son más activos y la absorción es mejor.';
    }
    
    if (text.includes('frecuencia') || text.includes('cada cuanto') || text.includes('repetir')) {
      return '📅 Cada 3-5 días según severidad. Plagas leves: cada 5 días. Plagas fuertes: cada 3 días hasta controlar.';
    }
    
    return null;
  }

  async function showChatbotWithWelcome() {
    modal.style.display = 'flex';
    modal.style.pointerEvents = 'all';
    if (input) input.focus();
    if (messages) messages.innerHTML = '';
    chatbotHistory = [];
    await ensurePrePrompt();
    appendMessage('bot', '🌱 ¡Hola! Soy tu especialista en 20 Pétalos. ¿Tienes alguna plaga en tu jardín o huerto? �');
  }

  async function sendMessage() {
    const userText = input.value.trim();
    if (!userText) return;

    appendMessage('user', userText);
    chatbotHistory.push({role: 'user', content: userText});
    input.value = '';
    input.disabled = true;
    send.disabled = true;
    
    // Intentar respuesta rápida primero
    const quickResponse = getQuickResponse(userText);
    if (quickResponse) {
      appendMessage('bot', quickResponse);
      chatbotHistory.push({role: 'assistant', content: quickResponse});
      input.disabled = false;
      send.disabled = false;
      input.focus();
      return;
    }

    appendMessage('bot', 'Consultando...');

    try {
      const response = await sendToOpenAI([
        {role: 'system', content: SYSTEM_PROMPT},
        ...chatbotHistory
      ]);
      
      messages.removeChild(messages.lastChild);
      
      let botMsg = response.choices?.[0]?.message?.content || 'Lo siento, hubo un error. 🌱 ¿Podrías repetir tu consulta?';
      
      // Asegurar brevedad si la respuesta es muy larga
      if (botMsg.length > 200) {
        botMsg = botMsg.substring(0, 200) + '... ¿Te ayudo con algo más específico?';
      }
      
      appendMessage('bot', botMsg);
      chatbotHistory.push({role: 'assistant', content: botMsg});
      
    } catch (e) {
      messages.removeChild(messages.lastChild);
      appendMessage('bot', '🌱 Disculpa, hay un problema de conexión. ¿Necesitas ayuda con aplicación, seguridad o compra de 20 Pétalos?');
    } finally {
      input.disabled = false;
      send.disabled = false;
      input.focus();
    }
  }

  // Event listeners
  fab.addEventListener('click', function() {
    showChatbotWithWelcome();
  });
  
  closeBtn.addEventListener('click', hideChatbot);
  send.addEventListener('click', sendMessage);
  input.addEventListener('keyup', function(e) {
    if (e.key === 'Enter') sendMessage();
  });

  // Cierra el modal si se hace click fuera de la ventana
  modal.addEventListener('click', function(e) {
    if (e.target === modal) hideChatbot();
  });
}
