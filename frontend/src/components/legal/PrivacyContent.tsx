export default function PrivacyContent() {
  return (
    <>
      <p className="text-xs text-[#0D1522]/50 mb-4">Última actualización: 2 de enero de 2027</p>

      <h2>Responsable del tratamiento</h2>
      <p>Postty es una marca registrada, titularidad de Darío Soria, con domicilio en Manuel Basavilbaso 4103, Olivos (CP 1636), Partido de Vicente López, Provincia de Buenos Aires, Argentina. El responsable del tratamiento de tus datos personales es Darío Soria (Postty), con quien podés comunicarte para cualquier consulta al correo indicado a continuación.</p>
      <p>Correo electrónico de contacto: <a href="mailto:soporte@posttyai.com">soporte@posttyai.com</a></p>

      <h2>Datos que recopilamos</h2>
      <ul>
        <li><strong>Autenticación:</strong> identificador de tu cuenta de Google, email, nombre y foto (inicio de sesión con Google)</li>
        <li><strong>Tienda:</strong> URL, productos, precios, imágenes (scraping automático)</li>
        <li><strong>Marca:</strong> Colores, tipografías, tono, logo (análisis de tu sitio)</li>
        <li><strong>Campañas:</strong> Borradores, conversaciones con IA, piezas generadas</li>
        <li><strong>Pagos:</strong> ID de suscripción, plan, estado (MercadoPago)</li>
        <li><strong>Uso:</strong> Contadores, feedback, calificaciones</li>
        <li><strong>Contacto por WhatsApp (opcional):</strong> si nos escribís por WhatsApp, recibimos tu número de teléfono y tu nombre de perfil en nuestra bandeja de WhatsApp Business. No exportamos estos datos a ningún CRM ni los conservamos más allá de la conversación.</li>
        <li><strong>Cuentas publicitarias conectadas (opcional):</strong> cuando conectás tu cuenta de Meta Ads o Google Ads, almacenamos los tokens de acceso (cifrados con AES-256), los IDs de las cuentas publicitarias autorizadas, y metadatos de las campañas que gestionás desde Postty (estructura, presupuesto, métricas de rendimiento). Estos datos se procesan únicamente para operaciones que iniciás vos desde la plataforma.</li>
        <li><strong>Tiendanube conectada (opcional):</strong> productos y órdenes de tu tienda. El detalle está en la sección Integración con Tiendanube.</li>
        <li><strong>Cuentas de TikTok y YouTube conectadas (opcional):</strong> cuando conectás tu cuenta de TikTok o tu canal de YouTube, guardamos los permisos de acceso cifrados y los datos del perfil o del canal necesarios para mostrarte qué cuenta conectaste y publicar los videos que vos elegís. Lo que hacemos con los datos de YouTube está detallado en la sección Integración con YouTube.</li>
        <li><strong>Perfiles de Instagram y Meta conectados (opcional):</strong> si conectás tus cuentas de Instagram y Meta para personalizar el contenido y los anuncios, accedemos a la información de tu perfil necesaria para ese fin (datos de la cuenta y publicaciones). Si preferís no conectarlas, Postty genera a partir de la URL de tu sitio web, con un menor grado de personalización.</li>
      </ul>

      <h2>Finalidad del tratamiento</h2>
      <ul>
        <li>Prestar el servicio de creación y publicación de contenido, anuncios y videos</li>
        <li>Gestionar tu cuenta y suscripción</li>
        <li>Aplicar límites según tu plan</li>
        <li>Mejorar el servicio y corregir errores</li>
        <li>Comunicar actualizaciones y soporte</li>
      </ul>

      <h2>Base legal</h2>
      <ul>
        <li><strong>Ejecución de contrato:</strong> para prestarte el servicio</li>
        <li><strong>Consentimiento:</strong> al registrarte y aceptar los TyC</li>
        <li><strong>Interés legítimo:</strong> para mejorar el servicio y prevenir fraude</li>
      </ul>

      <h2>Servicios de terceros</h2>
      <ul>
        <li><strong>Google:</strong> Inicio de sesión con tu cuenta de Google</li>
        <li><strong>Gemini (Google):</strong> IA conversacional, análisis multimodal y generación de scripts</li>
        <li><strong>Nano Banana (Google):</strong> Generación de imágenes publicitarias</li>
        <li><strong>ElevenLabs:</strong> Generación de voz para videos</li>
        <li><strong>MercadoPago:</strong> Procesamiento de pagos y suscripciones</li>
        <li><strong>Meta (Facebook e Instagram):</strong> Publicación de campañas publicitarias (opcional, solo si conectás tu cuenta)</li>
        <li><strong>Google Ads:</strong> Publicación de campañas publicitarias (opcional, solo si conectás tu cuenta)</li>
        <li><strong>YouTube (Google):</strong> Publicación de videos en tu canal mediante los servicios de la API de YouTube (opcional, solo si conectás tu canal)</li>
        <li><strong>TikTok:</strong> Publicación de videos en tu cuenta (opcional, solo si conectás tu cuenta)</li>
        <li><strong>Tiendanube:</strong> Lectura de los productos y las órdenes de tu tienda (opcional, solo si la conectás)</li>
        <li><strong>Amazon Web Services (AWS):</strong> Alojamiento e infraestructura del servicio</li>
        <li><strong>Langfuse (ClickHouse, Inc.):</strong> Control de calidad del chat. El detalle está en la sección Control de calidad del chat</li>
        <li><strong>Google Analytics (Google):</strong> Analítica de uso del sitio web (cookies)</li>
        <li><strong>Meta Pixel (Meta):</strong> Medición de conversiones publicitarias (cookies)</li>
        <li><strong>WhatsApp Business (Meta):</strong> Canal de contacto y atención (opcional, solo si nos escribís)</li>
      </ul>

      <h2>Control de calidad del chat</h2>
      <p>Para revisar que Postty conteste bien y que una mejora no rompa algo que andaba, mandamos un registro de las conversaciones del chat a Langfuse, un servicio de ClickHouse, Inc. que lo guarda en Estados Unidos por cuenta nuestra. No lo usa para entrenar modelos de inteligencia artificial.</p>
      <ul>
        <li><strong>Qué recibe:</strong> lo que escribís en el chat, lo que Postty contesta, qué pasos siguió, cuánto tardó y cuánto costó. Va con un código en lugar de tu nombre y del correo de tu cuenta.</li>
        <li><strong>Qué sacamos antes de mandarlo:</strong> los correos, los teléfonos, las claves y los links, las imágenes y los archivos, y los números de lo que contesta Postty. El filtro es automático: si escribís en el chat otro dato personal, como un nombre o una dirección, puede quedar en el registro.</li>
        <li><strong>Tus cuentas conectadas:</strong> no mandamos lo que Postty lee de Meta, Instagram, TikTok, Tiendanube ni de otras cuentas que conectes. Una respuesta de Postty puede nombrar una campaña o una publicación tuya. Si en la conversación se usan datos de YouTube o de Google Ads, tampoco mandamos las respuestas de Postty.</li>
        <li><strong>Cómo pedir que lo borremos:</strong> cuando pedís que eliminemos tus datos, borramos también este registro. Si no querés que tus conversaciones se usen para esto, escribinos a <a href="mailto:soporte@posttyai.com">soporte@posttyai.com</a>.</li>
      </ul>

      <h2>Integración con Tiendanube</h2>
      <p>Cuando conectás tu Tiendanube, Postty lee tus productos y tus órdenes. No cambia tus precios, tu stock, tus órdenes ni el diseño de tu tienda.</p>
      <ul>
        <li><strong>Para qué los usamos:</strong> crear contenido y anuncios con tus productos reales, mostrarte qué productos se venden, calcular la ganancia de tus campañas y medir si un anuncio trajo una venta.</li>
        <li><strong>Qué guardamos de tu tienda:</strong> nombre, dirección web, productos con sus precios y costos, y el permiso de acceso, cifrado.</li>
        <li><strong>Qué guardamos de cada orden:</strong> fecha, productos, montos, estado y, si la orden lo trae, la página por la que llegó la visita y los identificadores de Meta de esa visita. Para reconocer las compras de una misma persona guardamos un código que no muestra quién es.</li>
        <li><strong>Qué no guardamos de tus compradores:</strong> nombre, correo, teléfono, dirección ni documento.</li>
        <li><strong>Tus compradores como audiencia, sólo si nos lo pedís:</strong> leemos el correo y el teléfono de las órdenes cobradas, los convertimos en un código (hash) y los mandamos a tu cuenta publicitaria de Meta para encontrar gente parecida.</li>
      </ul>
      <p><strong>Cómo cortar el acceso:</strong> desinstalá la aplicación desde tu administrador de Tiendanube. Cuando la desinstalás, eliminamos las órdenes, las ventas, los costos y el permiso de acceso de tu tienda. También podés desconectarla desde Postty: dejamos de leerla y esos datos se eliminan cuando la desinstalás. El contenido que creaste queda en tu cuenta de Postty hasta que lo borres.</p>
      <p><strong>Si sos comprador de una tienda:</strong> pedile a la tienda ver o borrar tus datos. Tiendanube nos transmite ese pedido y lo cumplimos.</p>

      <h2>Integración con Google Ads API</h2>
      <p>Cuando conectás tu cuenta de Google Ads a Postty mediante OAuth 2.0, accedemos únicamente a los datos necesarios para operar campañas publicitarias en tu nombre. Los datos que accedemos, escribimos y almacenamos son:</p>
      <ul>
        <li><strong>Datos que accedemos (lectura):</strong> información de las cuentas de Google Ads a las que autorizás acceso (identificadores de cliente, moneda, zona horaria), estructura de campañas existentes (nombres, estado, presupuesto, segmentación a nivel general), métricas de rendimiento (impresiones, clics, conversiones, costo, tasa de clics), y recursos creativos previamente cargados en tu cuenta.</li>
        <li><strong>Datos que escribimos:</strong> creamos campañas publicitarias, subimos como recursos creativos las imágenes y videos generados por inteligencia artificial que vos aprobás explícitamente en la interfaz de Postty, creamos anuncios dentro de esas campañas, y pausamos o reanudamos campañas cuando lo indicás vos.</li>
        <li><strong>Datos que almacenamos:</strong> los tokens OAuth (cifrados con AES-256 antes de escribirse en la base de datos), los IDs de las cuentas autorizadas, y una copia de los metadatos de las campañas que creaste desde Postty para poder mostrarte tu historial y métricas dentro de nuestra interfaz.</li>
      </ul>
      <p><strong>Finalidad exclusiva:</strong> los datos accedidos vía Google Ads API se usan únicamente para ejecutar las acciones que vos autorizás desde la interfaz de Postty. No leemos datos de otras cuentas, no cruzamos datos entre usuarios distintos, ni compartimos ni vendemos esta información a terceros.</p>
      <p><strong>Revocación del acceso:</strong> podés revocar la autorización en cualquier momento desde (a) la configuración de tu cuenta en Postty, o (b) directamente desde tu cuenta de Google en <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>. La revocación es efectiva de forma inmediata: dejamos de poder llamar al API en tu nombre y los tokens almacenados se invalidan.</p>
      <p>El uso que Postty hace de la información recibida de las APIs de Google se adhiere a la <a href="https://developers.google.com/terms/api-services-user-data-policy">Política de Datos de Usuario de los Servicios API de Google</a>, incluyendo los requisitos de Uso Limitado.</p>

      <h2>Integración con YouTube</h2>
      <p>Postty usa los servicios de la API de YouTube (YouTube API Services). Esta integración es opcional y solo se activa si conectás tu canal.</p>
      <ul>
        <li><strong>Datos que accedemos (lectura):</strong> cuando conectás tu canal, accedemos a su nombre, su foto y su identificador, y al estado de procesamiento de los videos que Postty subió, para avisarte si YouTube los aceptó. Si le preguntás a Postty en el chat por tu canal o tus videos, leemos en ese momento lo que hace falta para contestarte: suscriptores, vistas, listas, y los datos, los me gusta y los comentarios de tus videos.</li>
        <li><strong>Datos que escribimos:</strong> subimos los videos que vos elegís, con el título, la descripción, la privacidad y las declaraciones que confirmás. Si nos lo pedís, cambiamos la miniatura de un video tuyo. No borramos tus videos.</li>
        <li><strong>Datos que guardamos:</strong> los permisos de acceso, que ciframos antes de guardarlos en la base de datos; los datos del canal, que actualizamos al menos cada 30 días; y, de cada video que subimos, su identificador y su enlace. Lo que Postty te contesta sobre tu canal queda en la conversación. Estos datos viajan siempre cifrados (HTTPS) y solo puede acceder a ellos el personal de Postty que los necesita para operar el servicio.</li>
      </ul>
      <p><strong>Uso de los datos:</strong> solo los usamos para mostrarte qué canal conectaste, publicar los videos que vos confirmás y contestar lo que preguntás sobre tu canal. No los vendemos, no los compartimos con terceros ni los usamos para publicidad o para entrenar modelos de inteligencia artificial. La única excepción es nuestro proveedor de infraestructura, Amazon Web Services (AWS), que los aloja por cuenta nuestra y no puede usarlos para nada más. No generamos datos agregados ni anónimos a partir de los datos de YouTube.</p>
      <p><strong>Desconexión y borrado:</strong> cuando desconectás tu canal desde Postty, borramos en el momento los permisos, los datos del canal y el identificador y el enlace de cada video; tus videos siguen en YouTube. También podés quitarle el permiso a Postty desde la configuración de seguridad de tu cuenta de Google (<a href="https://security.google.com/settings/security/permissions">https://security.google.com/settings/security/permissions</a>): en ese caso borramos los datos dentro de los 30 días. Para pedir que borremos tus datos, escribinos a <a href="mailto:soporte@posttyai.com">soporte@posttyai.com</a> y los borramos dentro de los 7 días.</p>
      <p>Al usar esta integración aceptás los <a href="https://www.youtube.com/t/terms">Términos de Servicio de YouTube</a> y la <a href="https://www.google.com/policies/privacy">Política de Privacidad de Google</a>. El uso que Postty hace de la información recibida de los servicios de la API de YouTube se adhiere a la <a href="https://developers.google.com/terms/api-services-user-data-policy">Política de Datos de Usuario de los Servicios API de Google</a>, incluyendo los requisitos de Uso Limitado.</p>

      <h2>Cookies y tecnologías de seguimiento</h2>
      <p>Nuestro sitio web utiliza cookies y tecnologías similares para analítica y medición publicitaria:</p>
      <ul>
        <li><strong>Google Analytics:</strong> mide el uso del sitio (páginas visitadas, origen del tráfico, dispositivo) mediante cookies.</li>
        <li><strong>Meta Pixel:</strong> mide las conversiones de nuestras campañas publicitarias. Puede almacenar en tu navegador un identificador de clic (fbclid) por hasta 90 días.</li>
        <li><strong>Medición propia de Postty:</strong> registra cómo se usa este sitio (secciones que ves, hasta dónde bajás, en qué tocás y cuánto tiempo estás) con un identificador anónimo de tu navegador. Se guarda en nuestros servidores, no se comparte con terceros y la usamos solo para mejorar el sitio.</li>
      </ul>
      <p>Podés bloquear o eliminar las cookies desde la configuración de tu navegador; en ese caso, algunas funciones de medición dejarán de estar disponibles. Estas herramientas no afectan el funcionamiento de la aplicación ni la generación de contenido.</p>

      <h2>Almacenamiento y seguridad</h2>
      <ul>
        <li>Base de datos PostgreSQL con cifrado en tránsito</li>
        <li>Acceso restringido por roles</li>
        <li>No almacenamos datos de tarjetas (MercadoPago los gestiona)</li>
      </ul>

      <h2>Retención</h2>
      <ul>
        <li>Mientras tu cuenta esté activa</li>
        <li>30 días después de solicitar eliminación (para backup), salvo los datos obtenidos de YouTube, que se borran en los plazos de la sección Integración con YouTube</li>
        <li>Datos anonimizados pueden conservarse indefinidamente para análisis agregado</li>
      </ul>

      <h2>Transferencia internacional</h2>
      <p>Tus datos pueden procesarse en servidores de nuestros proveedores ubicados en Estados Unidos, Unión Europea y otras jurisdicciones donde operan Google (Gemini, Nano Banana, Google Ads, YouTube), Meta (Facebook, Instagram), TikTok, ElevenLabs, MercadoPago, Langfuse (ClickHouse, Inc.) y AWS. Todos estos proveedores cumplen con estándares reconocidos de protección de datos y contamos con las bases legales adecuadas para la transferencia internacional según la Ley 25.326 de Argentina.</p>

      <h2>Tus derechos (ARCO)</h2>
      <p>Tenés derecho a acceder, rectificar, suprimir y oponerte al tratamiento de tus datos.</p>

      <h3>Acceso</h3>
      <p>Podés solicitar qué datos personales tenemos sobre vos.</p>

      <h3>Rectificación</h3>
      <p>Podés pedir que corrijamos datos inexactos o incompletos.</p>

      <h3>Supresión (Cancelación)</h3>
      <p>Podés solicitar que eliminemos tus datos personales. Esto implica:</p>
      <ul>
        <li>Eliminación de tu cuenta</li>
        <li>Eliminación de campañas, borradores y piezas generadas</li>
        <li>Eliminación de tus conversaciones, también del registro que usamos para el control de calidad del chat</li>
        <li>Cancelación de suscripción activa (sin reembolso del período en curso)</li>
      </ul>
      <p>Excepciones: Podemos retener datos si existe obligación legal o para defensa en reclamos.</p>

      <h3>Oposición</h3>
      <p>Podés oponerte al tratamiento de tus datos para fines específicos (ej: comunicaciones de marketing).</p>

      <h3>Cómo ejercer tus derechos</h3>
      <ol>
        <li>Enviá un email a <a href="mailto:soporte@posttyai.com">soporte@posttyai.com</a> con asunto &quot;Solicitud ARCO&quot;</li>
        <li>Indicá: tu nombre, email de la cuenta, y qué derecho querés ejercer</li>
        <li>Te responderemos en un plazo máximo de 10 días hábiles</li>
        <li>Podemos pedirte verificación de identidad</li>
      </ol>

      <h2>Cambios</h2>
      <p>Notificaremos cambios por email o en la plataforma. El uso continuado implica aceptación.</p>

      <h2>Contacto</h2>
      <p>Correo electrónico: <a href="mailto:soporte@posttyai.com">soporte@posttyai.com</a></p>
      <p>Sitio web: <a href="https://posttyai.com">https://posttyai.com</a></p>

      <p className="mt-6 text-xs text-[#0D1522]/40">Autoridad de control: Si considerás que tus derechos no fueron respetados, podés reclamar ante la Agencia de Acceso a la Información Pública (AAIP) — <a href="https://www.argentina.gob.ar/aaip">https://www.argentina.gob.ar/aaip</a></p>
    </>
  );
}
