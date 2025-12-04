import './styles/styles.css';
import './chatbot/chatbot.css';
import { initChatbot } from './chatbot/chatbot.js';
import './script.js';

// Renderiza la landing page en #app

document.querySelector('#app').innerHTML = `
  <header>
    <nav>
      <ul>
        <li><a href="#bienvenida">Bienvenida</a></li>
        <li><a href="#proposito">Propósito</a></li>
        <li><a href="#mision">Misión</a></li>
        <li><a href="#vision">Visión</a></li>
        <li><a href="#producto">Producto</a></li>
        <li><a href="#impacto">Impacto</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <section id="bienvenida">
      <h1>Una flor. Una causa. Una solución ecológica.</h1>
    </section>
    <section id="historia" class="historia-cuadros">
      <h2>NUESTRA HISTORIA</h2>
      <p class="historia-intro">
        20 Pétalos nace del corazón de la región Mixteca con el compromiso de transformar lo que antes era desperdicio en una solución ecológica para la agricultura.
      </p>
      <div class="cuadros-historia-grid">
        <div class="cuadro-historia" style="--color:#FFB347;">
          <img src="/images/productores.jpg" alt="Productores locales">
          <h3>Alianzas con productores</h3>
          <p>Colaboramos con agricultores de la Mixteca para aprovechar la flor excedente de cempasúchil.</p>
        </div>
        <div class="cuadro-historia" style="--color:#FF7518;">
          <img src="/images/ambiente.jpg" alt="Respeto ambiental">
          <h3>Solución ecológica</h3>
          <p>Desarrollamos un insecticida natural y biodegradable que protege cultivos sin dañar la salud.</p>
        </div>
        <div class="cuadro-historia" style="--color:#FFA76C;">
          <img src="/images/acuerdo.jpg" alt="Saberes agrícolas">
          <h3>Tradición y ciencia</h3>
          <p>Rescatamos saberes tradicionales y los combinamos con innovación sustentable.</p>
        </div>
      </div>
    </section>
    <section id="proposito" class="tarjeta fila">
      <div class="tarjeta-imagen">
        <img src="/images/image2.png" alt="Propósito">
      </div>
      <div class="tarjeta-texto">
        <h2>Propósito</h2>
        <p>Nuestro propósito es claro: transformar residuos en oportunidades, proteger la salud de las personas y del medio ambiente, y generar un impacto social positivo en las comunidades agrícolas.</p>
      </div>
    </section>
    <section id="mision" class="tarjeta fila">
      <div class="tarjeta-imagen">
        <img src="/images/image3.png" alt="Misión">
      </div>
      <div class="tarjeta-texto">
        <h2>Misión</h2>
        <p>Producir y ofrecer soluciones ecológicas, efectivas y seguras para el control de plagas, revalorizando el trabajo agrícola local y protegiendo la salud de las personas y el medio ambiente.</p>
      </div>
    </section>
    <section id="vision" class="tarjeta fila">
      <div class="tarjeta-imagen">
        <img src="/images/image4.png" alt="Visión">
      </div>
      <div class="tarjeta-texto">
        <h2>Visión</h2>
        <p>Ser reconocidos como una empresa líder en bioinsecticidas naturales en México, comprometida con la sustentabilidad, la innovación y el bienestar de las comunidades rurales.</p>
      </div>
    </section>
    <section id="producto" class="tarjeta fila">
      <div class="tarjeta-imagen">
        <img src="/images/image5.png" alt="Producto">
      </div>
      <div class="tarjeta-texto">
        <h2>Nuestro Producto</h2>
        <p>20 pétalos es un insecticida natural formulado a partir de extracto de flor de cempasúchil (Tagetes erecta)...</p>
        <ul>
          <li>Ingredientes principales: extracto de flor de cempasúchil, agua destilada, aceite esencial vegetal.</li>
          <li>Apto para cultivos orgánicos.</li>
          <li>Seguro para niños, mascotas y polinizadores.</li>
          <li>Presentaciones: 250 ml, 500 ml y 1 L.</li>
        </ul>
        <a href="/producto.html" class="btn-producto">Conocer más</a>
      </div>
    </section>
    <section id="impacto" class="tarjeta fila">
      <div class="tarjeta-imagen">
        <img src="/images/image6.png" alt="Impacto">
      </div>
      <div class="tarjeta-texto">
        <h2>Impacto</h2>
        <p>En 20 Pétalos, nuestro impacto va más allá del producto:</p>
        <ul>
          <li>Economía circular...</li>
          <li>Alianzas locales...</li>
          <li>Agricultura limpia...</li>
        </ul>
        <a href="#contador" class="btn-leer-mas">Leer más</a>
      </div>
    </section>
    <section id="contador" class="contador-seccion">
      <div class="contador-grid">
        <div class="contador-item">
          <span class="contador-numero" data-numero="50">0</span>
          <p>Familias agricultoras beneficiadas</p>
        </div>
        <div class="contador-item">
          <span class="contador-numero" data-numero="20">0</span>
          <p>Tipos de plagas controladas</p>
        </div>
        <div class="contador-item">
          <span class="contador-numero" data-numero="100">0</span>
          <p>De porcentaje natural</p>
        </div>
        <div class="contador-item">
          <span class="contador-numero" data-numero="25">0</span>
          <p>Toneladas de flor rescatada</p>
        </div>
      </div>
    </section>
    <section id="faq" class="faq-section">
      <h2>Preguntas frecuentes</h2>
      <div class="faq-container">
        <div class="faq-item">
          <button class="faq-question">¿Qué es 20 Pétalos?</button>
          <div class="faq-answer">Es un insecticida natural elaborado a base de flor de cempasúchil recuperada, diseñado para proteger plantas y cultivos sin afectar la salud ni el medio ambiente.</div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Es seguro para niños y mascotas?</button>
          <div class="faq-answer">Sí. 20 Pétalos está formulado con ingredientes naturales, no tóxicos y biodegradables. Puede usarse en jardines familiares sin riesgos.</div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿En qué tipo de plantas se puede usar?</button>
          <div class="faq-answer">Puede utilizarse en plantas ornamentales, hortalizas, frutales y cultivos pequeños. Ideal para huertos urbanos y jardines domésticos.</div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Tiene olor fuerte?</button>
          <div class="faq-answer">No. Tiene un aroma suave y floral, característico del cempasúchil, sin olores químicos intensos ni molestos.</div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Apoyan a productores locales?</button>
          <div class="faq-answer">Sí. Compramos flor excedente de cempasúchil a productores de la región Mixteca, evitando su desperdicio y generando un impacto económico positivo.</div>
        </div>
        <div class="faq-item">
          <button class="faq-question">¿Qué plagas controla?</button>
          <div class="faq-answer">Es eficaz contra pulgones, mosca blanca, ácaros, trips y otros insectos comunes en jardinería y agricultura urbana.</div>
        </div>
      </div>
    </section>
    <section id="video" class="video-presentacion">
      <h2>Conoce más sobre nuestro origen</h2>
      <div class="video-container">
        <iframe src="https://www.youtube.com/embed/eUpU9aRf0M8" title="20 Pétalos Video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    </section>
    <section id="resenas" class="resenas-section">
      <h2 class="resenas-titulo">Reseñas de clientes</h2>
      <div class="resena">
        <div class="resena-header">
          <span class="resena-nombre">Andrea L.</span>
          <span class="resena-fecha">03/05/2025</span>
        </div>
        <div class="resena-estrellas">★★★★☆</div>
        <p class="resena-texto">Me encanta cómo huele y lo fácil que es de aplicar. Lo uso en mi jardín y he visto menos plagas en solo una semana. Totalmente recomendable.</p>
      </div>
      <div class="resena">
        <div class="resena-header">
          <span class="resena-nombre">Miguel R.</span>
          <span class="resena-fecha">02/18/2025</span>
        </div>
        <div class="resena-estrellas">★★★★★</div>
        <p class="resena-texto">Al principio dudé, pero después de probarlo en mis hortalizas noté el cambio. El hecho de que sea natural me da tranquilidad con mis hijos cerca.</p>
      </div>
      <div class="resena">
        <div class="resena-header">
          <span class="resena-nombre">Valeria M.</span>
          <span class="resena-fecha">01/27/2025</span>
        </div>
        <div class="resena-estrellas">★★★☆☆</div>
        <p class="resena-texto">El aroma me sorprendió, suave y agradable. Aunque no eliminó todas las plagas, sí las redujo bastante. Volveré a comprar.</p>
      </div>
    </section>
  </main>
  <footer>
    <p>&copy; 2025 20 Pétalos. Todos los derechos reservados.</p>
  </footer>
  <div id="chatbot-root"></div>
`;

// Inicializar el chatbot flotante
initChatbot();
