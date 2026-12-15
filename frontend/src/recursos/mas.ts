import { HOY, PLANES } from "./comun";
import { BASIC, PRO, VIGENCIA } from "./precios";
import type { Guia } from "./tipos";

const METRICOOL = { texto: "Metricool: planes y precios", url: "https://metricool.com/pricing/" };
const ADWIZE = { texto: "Adwize: precios", url: "https://adwize.ai/es/tarifs" };
const ADAMIGO = { texto: "AdAmigo.ai: precios", url: "https://www.adamigo.ai/pricing" };
const ZEELY = { texto: "Zeely: sitio oficial", url: "https://zeely.ai/" };
const TN_MEDIDAS = { texto: "Tiendanube: tamaño de post de Instagram 2026", url: "https://www.tiendanube.com/blog/tamano-post-instagram/" };
const BUFFER = { texto: "Buffer: tamaños de imagen en Instagram", url: "https://buffer.com/es/resources/tamano-imagenes-instagram" };
const TN_HOTSALE = { texto: "Tiendanube: qué es el Hot Sale (mayo de 2027)", url: "https://ayuda.tiendanube.com/es_AR/fechas-especiales/que-es-el-hot-sale-y-como-aprovecharlo" };
const CACE_2026 = {
  texto: "Mercado: el comercio electrónico en el primer semestre de 2026, según la CACE",
  url: "https://mercado.com.ar/tendencias/cace-el-comercio-electronico-facturo-19-533-815-millones-en-el-primer-semestre",
};
const OPENAI_MCP = { texto: "OpenAI: modo desarrollador y apps con MCP", url: "https://developers.openai.com/api/docs/guides/developer-mode" };
const ANTHROPIC_MCP = {
  texto: "Anthropic: conectores personalizados en Claude",
  url: "https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp",
};
const CONECTAR_CLAUDE =
  "https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Postty&connectorUrl=https%3A%2F%2Fapp.posttyai.com%2Fmcp";

export const MAS: Guia[] = [
  {
    slug: "mcp",
    titulo: "Postty MCP: tu marketing desde ChatGPT y Claude",
    descripcion:
      "Cómo conectar Postty a ChatGPT, Claude, Gemini, Cursor o VS Code para crear contenido, publicar en redes y manejar tus campañas de Meta sin salir del chat.",
    h1: "Tu agente de marketing, adentro de ChatGPT y Claude",
    respuesta:
      "Postty tiene un servidor MCP: lo conectás a ChatGPT, Claude u otro asistente y le pedís posts, videos, campañas de Meta o tu calendario sin salir del chat. La dirección es https://app.posttyai.com/mcp. Necesitás un plan pago de Postty. Nada se publica ni se gasta sin tu aprobación.",
    corto: "Postty en ChatGPT y Claude",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Qué le podés pedir" },
      { t: "ul", items: [
        "¿Cómo vienen mis campañas de Meta? Mostrame qué recomienda Postty para mejorarlas.",
        "Mostrame mi calendario de publicaciones de la semana que viene.",
        "Haceme 3 posts para Instagram para fin de año con mi marca.",
        "Armame una campaña de Meta para mi producto más vendido.",
        "Haceme un video animado corto que cuente qué hace mi marca.",
        "¿Cuántos créditos de Postty me quedan?",
      ] },
      { t: "h2", texto: "Cómo conectarlo a ChatGPT" },
      { t: "ol", items: [
        "En ChatGPT andá a **Configuración, Apps, Configuración avanzada** y prendé el **Modo desarrollador**. En planes de empresa lo habilita el administrador.",
        "Tocá **Crear app**, ponele Postty y pegá la dirección: https://app.posttyai.com/mcp",
        "En autenticación elegí **OAuth**.",
        "Entrá con tu cuenta de Postty y tocá **Permitir**.",
      ] },
      { t: "h2", texto: "Cómo conectarlo a Claude" },
      { t: "ol", items: [
        `Abrí [este link para agregar Postty a Claude](${CONECTAR_CLAUDE}). La dirección ya viene cargada.`,
        "Tocá **Continue** y después **Connect**.",
        "Entrá con tu cuenta de Postty y tocá **Permitir**.",
        "En un chat, tocá el signo más, entrá a **Connectors** y prendé Postty.",
      ] },
      { t: "h2", texto: "Claude Code, Cursor, VS Code y Gemini" },
      { t: "tabla", cabeza: ["Programa", "Cómo"], filas: [
        ["Claude Code", "claude mcp add --transport http postty https://app.posttyai.com/mcp"],
        ["Cursor", "En mcp.json, un servidor llamado postty con esa dirección en url"],
        ["VS Code", "En la paleta de comandos, MCP: Add Server, HTTP, y pegá la dirección"],
        ["Gemini y otros", "Buscá agregar un servidor MCP o una app personalizada y pegá la dirección"],
      ], nota: "Los menús de cada asistente cambian seguido. En el registro oficial de MCP, Postty figura como com.posttyai/postty." },
      { t: "h2", texto: "Vos decidís qué hace el asistente" },
      { t: "ul", items: [
        "**Entrás con tu cuenta de Postty.** Nunca le das tu contraseña al asistente.",
        "**Elegís los permisos.** Ver, crear y publicar se aprueban por separado.",
        "**Confirmás cada acción.** Antes de publicar, cambiar una campaña o usar créditos, te muestra qué va a hacer.",
        "**Lo desconectás cuando quieras** desde la configuración de tu asistente.",
      ] },
    ],
    preguntas: [
      { q: "¿Qué es MCP?", a: "Es el estándar con el que asistentes como ChatGPT y Claude se conectan con otras herramientas. Con él, tu asistente puede trabajar con tu cuenta de Postty." },
      { q: "¿Cuesta algo extra?", a: "No. Usa los créditos de tu plan de Postty, igual que la app." },
      { q: "¿Puede publicar sin que me entere?", a: "No. Cada publicación, cada cambio en Meta y cada uso de créditos te pide confirmación." },
      { q: "¿Puedo manejar mis campañas de Meta desde ChatGPT?", a: "Sí, con Postty conectado: ver cómo vienen, pedir una campaña nueva y aplicar recomendaciones, siempre con tu confirmación." },
    ],
    fuentes: [OPENAI_MCP, ANTHROPIC_MCP],
    relacionadas: ["chatgpt-para-marketing", "que-es-un-agente-de-marketing-con-ia", "que-es-postty"],
  },
  {
    slug: "precios-de-postty",
    titulo: "Precios de Postty en Argentina (2026): planes y créditos",
    descripcion:
      "Cuánto cuesta Postty en pesos argentinos: plan Basic, plan Pro, prueba gratis, cuántas imágenes y videos entran en cada plan y qué se paga aparte.",
    h1: "Cuánto cuesta Postty",
    respuesta: `Postty tiene una prueba gratis y dos planes mensuales en pesos argentinos: Basic, ${BASIC} con 300 créditos, y Pro, ${PRO} con 650 créditos (precios de lista, ${VIGENCIA}). Se paga por Mercado Pago. La inversión en publicidad va aparte y se la pagás directo a Meta o a Google.`,
    corto: "Precios de Postty",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Los planes" },
      PLANES,
      { t: "p", texto: "En la [página de inicio](/#pricing) vas a ver si hay una promoción vigente y el precio del pago anual." },
      { t: "h2", texto: "Cómo se usan los créditos" },
      { t: "p", texto: "Cada cosa que Postty genera usa créditos. Una imagen usa 4 y un video con una persona, 5 por segundo. Los combinás como quieras:" },
      { t: "tabla", cabeza: ["", "Basic (300)", "Pro (650)"], filas: [
        ["Todo en imágenes", "75 imágenes", "Unas 160 imágenes"],
        ["Todo en videos de 8 segundos", "7 videos", "16 videos"],
        ["Combinado", "5 videos y 25 imágenes", "12 videos y 42 imágenes"],
      ] },
      { t: "p", texto: "Los créditos del plan se renuevan cada mes. Si te quedás corto, podés comprar créditos sueltos o armar un plan a medida desde la app." },
      { t: "h2", texto: "Qué incluyen los dos planes" },
      { t: "ul", items: [
        "Publicación y programación en Instagram.",
        "Creación y publicación de campañas de Meta.",
        "Recomendaciones para optimizar tus campañas.",
        "Edición de imágenes y videos.",
        "Soporte técnico.",
      ] },
      { t: "p", texto: "Pro suma los modelos Pro de IA para video, edición de imágenes sin límite y soporte prioritario." },
      { t: "h2", texto: "Qué se paga aparte" },
      { t: "ul", items: [
        "**La pauta.** El dinero de los anuncios lo cobran Meta o Google, en tu cuenta.",
        "**Tu tienda o tu web**, si tenés.",
      ] },
      { t: "h2", texto: "¿Vale la pena para mi negocio?" },
      { t: "p", texto: "Compará con lo que pagás hoy, en plata o en horas. Si publicás una vez por mes y no hacés anuncios, una herramienta de diseño gratis alcanza. Si necesitás contenido todas las semanas y campañas, mirá la comparación con [una agencia](/alternativa-agencia-de-marketing/) y con [un community manager](/alternativa-community-manager/)." },
    ],
    preguntas: [
      { q: "¿Postty tiene una versión gratis?", a: "Tiene una prueba gratis, sin tarjeta: un post, un carrusel y un video hechos con tu marca real." },
      { q: "¿Se paga en dólares?", a: "No. Los planes son en pesos argentinos y se pagan por Mercado Pago." },
      { q: "¿El precio incluye la publicidad?", a: "No. La inversión en anuncios se la pagás directo a Meta o a Google, desde tu propia cuenta publicitaria." },
      { q: "¿Puedo cancelar cuando quiera?", a: "Sí, desde tu cuenta en la app." },
    ],
    relacionadas: ["que-es-postty", "cuanto-invertir-en-publicidad", "alternativa-agencia-de-marketing"],
  },
  {
    slug: "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram",
    titulo: "IA que crea y publica anuncios de Facebook e Instagram",
    descripcion:
      "Qué IA arma y publica campañas de Facebook e Instagram Ads sin saber de publicidad: Postty, Adwize, AdAmigo, Zeely y Advantage+, con precios y diferencias.",
    h1: "IA que crea y publica tus anuncios de Facebook e Instagram",
    respuesta:
      "Si no sabés de publicidad, necesitás una IA que haga las tres cosas: las piezas, la campaña y la lectura de los resultados. Postty las hace desde un chat en español y se paga en pesos argentinos. Adwize, AdAmigo y Zeely hacen algo parecido y cobran en moneda extranjera. Advantage+, de Meta, es gratis, pero las piezas las ponés vos.",
    corto: "IA que publica anuncios",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Esta comparación la hace Postty. Los datos de las demás salen de sus sitios, revisados el 15 de diciembre de 2026." },
      { t: "h2", texto: "Las opciones, lado a lado" },
      { t: "tabla", cabeza: ["Herramienta", "Qué hace", "Precio desde", "Tené en cuenta"], filas: [
        ["**Postty**", "Piezas, campaña y optimización en Meta, más el contenido de tus redes", `${BASIC} por mes, en pesos`, "Hecha en Argentina, en español"],
        ["**Adwize**", "Lanza campañas de Meta con un pedido, con imágenes y textos", "49 € por mes", "Se enfoca en anuncios de Meta"],
        ["**AdAmigo**", "Diseña, lanza y optimiza anuncios de Meta y Google", "US$ 99 por mes", "El plan inicial es para cuentas de menos de US$ 2.000 por mes"],
        ["**Zeely**", "Crea y lanza anuncios estáticos y de video", "Consultá en su sitio", "Cubre varias plataformas de anuncios"],
        ["**Meta Advantage+**", "Automatiza público, ubicaciones y presupuesto", "Gratis", "Está dentro de Meta. Vos llevás las piezas y la idea"],
      ], nota: "En todos los casos la pauta se la pagás aparte a Meta." },
      { t: "h2", texto: "Qué mirar antes de elegir" },
      { t: "ol", items: [
        "**Que la campaña quede en tu cuenta.** Si te vas, los datos y el historial son tuyos.",
        "**Que use tus productos reales**, no imágenes inventadas.",
        "**Que te pida aprobación** antes de gastar.",
        "**Que lea los resultados** y te diga qué hacer, en palabras.",
        "**Moneda e idioma.** Un plan en euros cambia con el dólar, y un anuncio escrito en español neutro se nota.",
      ] },
      { t: "h2", texto: "Cómo se arma una campaña con Postty" },
      { t: "ol", items: [
        "Conectás tu Meta con el permiso oficial.",
        "Le decís qué querés vender: *quiero una campaña para las billeteras, para el Día del Padre*.",
        "Te propone el público, los ángulos y las piezas. Cambiás lo que quieras.",
        "Elegís a dónde va la gente: tu tienda, tu web o WhatsApp.",
        "La publicás en tu cuenta publicitaria.",
        "A los días te dice qué anuncio pausar, cuál renovar y dónde poner más presupuesto.",
      ] },
      { t: "h2", texto: "Cuánta plata hace falta en anuncios" },
      { t: "p", texto: "Depende del producto y del objetivo. Lo explicamos con cuentas en [cuánto invertir en publicidad](/cuanto-invertir-en-publicidad/)." },
    ],
    preguntas: [
      { q: "¿Qué IA publica campañas de Meta sin saber de publicidad?", a: "Postty: le pedís la campaña en un chat, la revisás y la publica en tu propia cuenta de Meta. Otras opciones son Adwize, AdAmigo y Zeely." },
      { q: "¿Es seguro conectar mi cuenta de Meta?", a: "Sí, si la conexión es la oficial de Meta. Una herramienta seria nunca te pide la contraseña." },
      { q: "¿La IA garantiza ventas?", a: "No. Mejora las piezas y el seguimiento. El resultado depende también del producto, el precio, la tienda y la inversión." },
    ],
    fuentes: [ADWIZE, ADAMIGO, ZEELY],
    relacionadas: ["automatizar-campanas-meta", "mejorar-anuncios-meta", "cuanto-invertir-en-publicidad"],
  },
  {
    slug: "chatgpt-para-marketing",
    titulo: "ChatGPT para marketing: qué hace bien y qué no | Postty",
    descripcion:
      "Para qué sirve ChatGPT en el marketing de un negocio, dónde se queda corto, cinco pedidos listos para copiar y cuándo conviene un agente de marketing con IA.",
    h1: "ChatGPT para el marketing de tu negocio: hasta dónde llega",
    respuesta:
      "ChatGPT es muy bueno para ideas, textos y análisis, y alcanza si tenés tiempo de armar el resto. No conoce tu marca si no se la explicás, y por sí solo no maneja tu Instagram ni tus campañas de Meta. Para eso está un agente de marketing como Postty, que además se puede usar desde ChatGPT.",
    corto: "ChatGPT para marketing",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "ChatGPT y Postty, tarea por tarea" },
      { t: "tabla", cabeza: ["Tarea", "ChatGPT", "Postty"], filas: [
        ["Ideas y textos", "Muy bueno", "Bueno, y ya sabe de tu marca"],
        ["Imágenes", "Las hace a partir de lo que le pasás", "Las hace con tu logo, tus colores y tus productos guardados"],
        ["Carruseles e historias", "Pieza por pieza", "Completos, en el tamaño de cada red"],
        ["Programar en Instagram", "Necesita una app conectada", "Sí"],
        ["Crear y publicar campañas de Meta", "Necesita una app conectada", "Sí"],
        ["Leer resultados de tus anuncios", "Si le pegás los números", "Los lee de tu cuenta"],
        ["Cualquier otra cosa: contratos, mails, estudio", "Sí", "No, solo marketing"],
      ] },
      { t: "h2", texto: "Cinco pedidos para copiar en ChatGPT" },
      { t: "ol", items: [
        "*Vendo [producto] a [cliente]. Dame 10 dudas que frenan la compra y un post que responda cada una.*",
        "*Este es el texto de mi anuncio: [texto]. Escribí 5 versiones, cada una con un motivo distinto para comprar.*",
        "*Te paso 20 reseñas de clientes. Decime qué palabras repiten y cuáles usaría en un título.*",
        "*Armame un calendario de 4 semanas, con 3 publicaciones por semana, para [rubro] en Argentina.*",
        "*Estos son los resultados de mis anuncios: [tabla]. Ordenalos por costo por resultado y decime qué mirarías.*",
      ] },
      { t: "nota", texto: "Pedile que escriba con voseo y que no invente precios, descuentos ni testimonios. Y revisá siempre antes de publicar." },
      { t: "h2", texto: "Dónde se pierde el tiempo" },
      { t: "p", texto: "Lo que cansa no es pedir la idea: es explicarle tu marca cada vez, corregir que el producto no cambie, pasar cada imagen al tamaño correcto, subirla y después hacer lo mismo en el administrador de anuncios. Ese es el trabajo que hace un agente." },
      { t: "h2", texto: "Se pueden usar juntos" },
      { t: "p", texto: "Si ya vivís en ChatGPT, podés [conectar Postty](/mcp/) y pedirle desde ahí posts, videos y campañas con tu marca." },
    ],
    preguntas: [
      { q: "¿ChatGPT puede publicar en Instagram?", a: "Por sí solo no. Puede hacerlo a través de una app conectada, como Postty." },
      { q: "¿Conviene pagar ChatGPT o Postty?", a: "ChatGPT si buscás un asistente para todo. Postty si lo que te falta es tener contenido y campañas hechos todas las semanas. Muchos negocios usan los dos." },
      { q: "¿ChatGPT respeta los colores de mi marca?", a: "Si se los indicás en cada pedido se acerca. Postty los guarda una vez y los usa en todas las piezas." },
    ],
    relacionadas: ["mcp", "que-es-un-agente-de-marketing-con-ia", "ia-para-redes-sociales"],
  },
  {
    slug: "videos-con-ia-para-instagram-y-tiktok",
    titulo: "Videos con IA para Instagram y TikTok: tipos y pasos | Postty",
    descripcion:
      "Qué tipos de video se pueden hacer con IA para Instagram y TikTok, cuál conviene según tu negocio, cuánto tienen que durar y cómo escribir un buen comienzo.",
    h1: "Videos con IA para Instagram y TikTok",
    respuesta:
      "Con IA podés hacer cuatro tipos de video: una persona que habla de tu producto, el producto en movimiento, una animación con textos, y tus propias grabaciones editadas. Postty hace los cuatro desde un chat, con tu marca. El tipo depende de qué tenés que explicar, no de cuál queda más llamativo.",
    corto: "Videos para Instagram y TikTok",
    tema: "Redes",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Qué video te conviene" },
      { t: "tabla", cabeza: ["Tipo", "Sirve para", "Qué necesitás"], filas: [
        ["Una persona habla", "Contar un problema y cómo lo resolvés", "La foto del producto y una idea"],
        ["Producto en movimiento", "Mostrar textura, forma y uso", "Una buena foto"],
        ["Animado, con textos", "Servicios, pasos, promociones, explicar algo", "La idea"],
        ["Tus videos editados", "Mostrar tu local, tu trabajo o a vos", "Lo que grabaste con el celular"],
      ] },
      { t: "h2", texto: "Los primeros segundos deciden" },
      { t: "p", texto: "La gente resuelve enseguida si sigue o pasa. Empezá por lo concreto:" },
      { t: "ul", items: [
        "**Un problema:** *Tu perro se rasca todo el día y no son pulgas*.",
        "**Un resultado a la vista:** la mesa terminada, el plato servido.",
        "**Una pregunta que tu cliente se hace:** *¿Cuánto dura una batería en invierno?*",
        "**Un error común:** *No laves la lana así*.",
      ] },
      { t: "p", texto: "No empieces con tu logo, ni con un saludo, ni contando hace cuántos años estás." },
      { t: "h2", texto: "Duración y formato" },
      { t: "ul", items: [
        "Vertical, 9:16. El mismo archivo sirve para reels, historias y TikTok.",
        "Una idea por video. Si tenés tres, son tres videos.",
        "Con subtítulos: mucha gente mira sin sonido.",
        "Textos lejos de los bordes de arriba y de abajo, que los tapan los botones.",
      ] },
      { t: "p", texto: "Las medidas exactas están en [medidas de imágenes y videos](/medidas-imagenes-instagram-y-anuncios/)." },
      { t: "h2", texto: "Un guion corto que funciona" },
      { t: "ol", items: [
        "**El problema**, en una frase.",
        "**El producto en uso**, resolviéndolo.",
        "**Una prueba:** un detalle, una medida, un dato real.",
        "**Qué hacer ahora:** *mirá los colores en el link*.",
      ] },
      { t: "h2", texto: "Qué cuidar con la IA" },
      { t: "ul", items: [
        "Que el producto no cambie de forma, de color ni de etiqueta.",
        "Que la persona no diga que es clienta si no lo es. Una recomendación inventada engaña.",
        "Que la voz suene de acá, si vendés acá.",
      ] },
      { t: "h2", texto: "Cómo se hace en Postty" },
      { t: "p", texto: "Le pedís el video en el chat, elegís el tipo y ves el guion antes de generarlo. Podés usar un avatar, tu propia cara o tus grabaciones. Después lo publicás o lo sumás a una campaña. Un video con una persona usa 5 créditos por segundo." },
    ],
    preguntas: [
      { q: "¿Cuál es la mejor IA para hacer videos de productos en Argentina?", a: "Depende del trabajo. Para editar vos, CapCut. Para animar una foto suelta, Photoroom o Creatify. Para que el video salga con tu marca, en español, y además se publique o se use en una campaña, Postty." },
      { q: "¿Puedo hacer videos sin mostrar mi cara?", a: "Sí, con un avatar, con el producto solo o con una animación." },
      { q: "¿Se pueden usar en anuncios de Meta?", a: "Sí. Se publican como cualquier otro video." },
    ],
    relacionadas: ["videos-ugc-con-ia", "medidas-imagenes-instagram-y-anuncios", "ideas-de-contenido-para-instagram"],
  },
  {
    slug: "medidas-imagenes-instagram-y-anuncios",
    titulo: "Medidas de Instagram y anuncios de Meta 2026 | Postty",
    descripcion:
      "Tabla de medidas para posts, carruseles, historias, reels y anuncios de Meta en 2026, con las zonas que tapan los botones y qué formato conviene usar.",
    h1: "Medidas para Instagram y anuncios de Meta en 2026",
    respuesta:
      "Para el feed de Instagram, 1080 x 1350 (4:5) o 1080 x 1440 (3:4). Para historias y reels, 1080 x 1920 (9:16). Para un anuncio de Meta conviene llevar tres versiones de la misma pieza: 4:5, 1:1 y 9:16. La cuadrícula del perfil muestra todo recortado a 3:4.",
    corto: "Medidas de Instagram y anuncios",
    tema: "Redes",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Todas las medidas" },
      { t: "tabla", cabeza: ["Dónde", "Medida en píxeles", "Proporción"], filas: [
        ["Post vertical", "1080 x 1350", "4:5"],
        ["Post vertical nuevo", "1080 x 1440", "3:4"],
        ["Post cuadrado", "1080 x 1080", "1:1"],
        ["Post horizontal", "1080 x 566", "1.91:1"],
        ["Historia", "1080 x 1920", "9:16"],
        ["Reel", "1080 x 1920", "9:16"],
        ["Miniatura en el perfil", "Se recorta a 3:4", "3:4"],
        ["Foto de perfil", "320 x 320", "1:1, se ve redonda"],
      ], nota: "Medidas revisadas el 15 de diciembre de 2026. Son mínimos razonables: una imagen más grande, en la misma proporción, se ve igual o mejor." },
      { t: "h2", texto: "Qué formato conviene" },
      { t: "ul", items: [
        "**Para el feed, vertical.** Ocupa más pantalla que el cuadrado.",
        "**Para un carrusel, todas las tarjetas iguales.** Si la primera es 4:5, las demás también.",
        "**Para la cuadrícula, lo importante al centro.** Un 4:5 pierde un poco de los costados en la miniatura.",
      ] },
      { t: "h2", texto: "Anuncios: una pieza, tres tamaños" },
      { t: "tabla", cabeza: ["Versión", "Dónde se ve mejor"], filas: [
        ["4:5", "Feed de Instagram y de Facebook"],
        ["1:1", "Carruseles, Marketplace y espacios chicos"],
        ["9:16", "Historias y reels"],
      ] },
      { t: "p", texto: "Si subís una sola imagen, Meta la acomoda con bandas o con recortes. Un texto que se leía en el feed puede quedar cortado en una historia." },
      { t: "h2", texto: "Las zonas que se tapan en 9:16" },
      { t: "p", texto: "Arriba aparecen el nombre de la cuenta y la barra de la historia. Abajo, el botón, el texto y los íconos. Dejá sin texto ni logo más o menos el 14% de arriba y hasta un 35% de abajo en reels, y un margen chico a los costados." },
      { t: "h2", texto: "Errores comunes" },
      { t: "ul", items: [
        "Estirar un cuadrado hasta 9:16: deforma el producto.",
        "Poner el precio en el borde de abajo de una historia.",
        "Subir la captura de pantalla de una imagen: pierde calidad.",
      ] },
      { t: "h2", texto: "Sin hacerlo a mano" },
      { t: "p", texto: "Postty arma cada pieza en el tamaño de su lugar y, para los anuncios, prepara las versiones por ubicación. Si ya tenés una imagen, le podés pedir: *pasala a historia*." },
    ],
    preguntas: [
      { q: "¿Cuál es el tamaño de un post de Instagram en 2026?", a: "Vertical de 1080 x 1350 píxeles (4:5) o de 1080 x 1440 (3:4). El cuadrado de 1080 x 1080 sigue funcionando." },
      { q: "¿Qué medida lleva una historia?", a: "1080 x 1920 píxeles, proporción 9:16. Es la misma de los reels." },
      { q: "¿Qué tamaño uso para un anuncio de Meta?", a: "Lo mejor es llevar la misma pieza en 4:5, 1:1 y 9:16, para que se vea bien en cada ubicación." },
    ],
    fuentes: [BUFFER, TN_MEDIDAS],
    relacionadas: ["videos-con-ia-para-instagram-y-tiktok", "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram", "ideas-de-contenido-para-instagram"],
  },
  {
    slug: "fechas-comerciales-argentina-2027",
    titulo: "Fechas comerciales de Argentina 2027: calendario | Postty",
    descripcion:
      "Calendario 2027 con las fechas de venta de Argentina: San Valentín, Hot Sale, Día del Padre, de la Madre, de las Infancias y CyberMonday, y cuándo publicar.",
    h1: "Calendario de fechas comerciales de Argentina 2027",
    respuesta:
      "Las fechas de venta más fuertes de 2027 en Argentina son el Hot Sale (mayo), el Día del Padre (20 de junio), el Día del Amigo (20 de julio), el Día de las Infancias (15 de agosto), el Día de la Madre (17 de octubre), el CyberMonday (noviembre) y Navidad. El contenido sale entre 5 y 10 días antes.",
    corto: "Fechas comerciales 2027",
    tema: "Redes",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "El calendario" },
      { t: "tabla", cabeza: ["Fecha", "Qué es", "Empezá a publicar"], filas: [
        ["6 de enero, miércoles", "Reyes", "28 de diciembre"],
        ["14 de febrero, domingo", "San Valentín", "4 de febrero"],
        ["Febrero y marzo", "Vuelta al cole", "Primera semana de febrero"],
        ["8 de marzo, lunes", "Día de la Mujer. Mejor un reconocimiento que una promo", "1 de marzo"],
        ["28 de marzo, domingo", "Pascua", "15 de marzo"],
        ["Mayo, fecha a confirmar", "Hot Sale", "Dos semanas antes"],
        ["20 de junio, domingo", "Día del Padre", "7 de junio"],
        ["20 de julio, martes", "Día del Amigo", "10 de julio"],
        ["15 de agosto, domingo", "Día de las Infancias", "2 de agosto"],
        ["17 de octubre, domingo", "Día de la Madre", "1 de octubre"],
        ["Noviembre, fecha a confirmar", "CyberMonday", "Dos semanas antes"],
        ["26 de noviembre, viernes", "Black Friday", "15 de noviembre"],
        ["25 de diciembre, sábado", "Navidad", "Primera semana de diciembre"],
      ], nota: "Las fechas del Hot Sale y del CyberMonday las anuncia la CACE. Al 15 de diciembre de 2026 no estaban publicadas para 2027; el Hot Sale está previsto para mayo." },
      { t: "h2", texto: "Qué publicar en cada momento" },
      { t: "ol", items: [
        "**Entre 10 y 5 días antes:** la guía de regalos, por precio o por tipo de persona.",
        "**Uno o dos días antes:** la oferta y hasta cuándo llega el envío.",
        "**El mismo día:** el último aviso. Retiro en el local, tarjeta de regalo.",
        "**Después:** agradecer y mostrar lo que más salió.",
      ] },
      { t: "p", texto: "Publicar la promo el día que arranca es llegar tarde: la mayoría ya decidió." },
      { t: "h2", texto: "Qué fecha le sirve a cada negocio" },
      { t: "tabla", cabeza: ["Negocio", "Sus fechas"], filas: [
        ["Ropa y accesorios", "Día de la Madre, del Padre, Hot Sale, cambios de temporada"],
        ["Gastronomía", "Día del Amigo, San Valentín, ñoquis del 29"],
        ["Belleza", "Día de la Madre, egresados, fiestas"],
        ["Juguetes y librería", "Día de las Infancias, Reyes, vuelta al cole"],
        ["Servicios", "Los vencimientos y la temporada de su rubro"],
      ] },
      { t: "nota", texto: "Hot Sale y CyberMonday son nombres de los eventos de la CACE. Si no estás inscripto, hacé tu propia semana de descuentos con otro nombre." },
      { t: "h2", texto: "Por qué conviene prepararse" },
      { t: "p", texto: "En el primer semestre de 2026 el comercio electrónico argentino registró 181,5 millones de órdenes de compra, un 21% más que un año antes, según la CACE. Hay más compras y también más tiendas publicando lo mismo, el mismo día." },
      { t: "h2", texto: "Dejarlo armado" },
      { t: "p", texto: "Con Postty pedís el contenido de una fecha entera en el chat: *armame el Día del Padre, cinco posts y una campaña con las tres billeteras*. Lo aprobás y queda programado." },
    ],
    preguntas: [
      { q: "¿Cuándo es el Hot Sale 2027 en Argentina?", a: "En mayo. Al 15 de diciembre de 2026 la CACE no había publicado el día exacto. En 2026 fue del 11 al 13 de mayo." },
      { q: "¿Cuándo es el Día de la Madre 2027 en Argentina?", a: "El domingo 17 de octubre: es el tercer domingo de octubre." },
      { q: "¿Cuándo es el Día del Padre 2027 en Argentina?", a: "El domingo 20 de junio: es el tercer domingo de junio." },
      { q: "¿Con cuánta anticipación publico?", a: "Entre 5 y 10 días antes para las ideas de regalo, y uno o dos días antes para la oferta." },
    ],
    fuentes: [TN_HOTSALE, CACE_2026],
    relacionadas: ["ideas-de-contenido-para-instagram", "ia-para-marcas-de-ropa", "automatizar-instagram"],
  },
  {
    slug: "alternativas-a-metricool",
    titulo: "Alternativas a Metricool que hacen el contenido | Postty",
    descripcion:
      "Metricool programa y mide muy bien. Si lo que te falta es el contenido o las campañas, estas son las alternativas, con precios y cuándo conviene cada una.",
    h1: "Alternativas a Metricool cuando lo que falta es el contenido",
    respuesta:
      "Metricool es muy buena para programar y medir varias redes, y tiene un plan gratis. Si tu problema es que no tenés qué programar, la alternativa es Postty: crea los posts, videos y anuncios con tu marca, los programa y maneja tus campañas de Meta. Si solo querés programar gratis, alcanza con Meta Business Suite.",
    corto: "Alternativas a Metricool",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Esta comparación la hace Postty. Los datos de Metricool salen de su página de precios, revisada el 15 de diciembre de 2026." },
      { t: "h2", texto: "Qué te falta, de verdad" },
      { t: "tabla", cabeza: ["Si te falta…", "Mirá"], filas: [
        ["Programar en muchas redes a la vez", "Metricool"],
        ["Informes para clientes", "Metricool"],
        ["Programar en Instagram y Facebook, sin pagar", "Meta Business Suite"],
        ["El contenido", "Postty"],
        ["Crear y optimizar campañas de Meta", "Postty"],
      ] },
      { t: "h2", texto: "Metricool y Postty, lado a lado" },
      { t: "tabla", cabeza: ["", "Metricool", "Postty"], filas: [
        ["Para qué está hecha", "Planificar, publicar y medir", "Crear, publicar y optimizar"],
        ["Contenido", "Lo llevás vos. Suma un asistente de IA", "Lo crea a partir de tu marca"],
        ["Videos", "Los programa", "Los crea y los edita"],
        ["Cantidad de redes", "Muchas", "Instagram, TikTok y X"],
        ["Informes", "Su fuerte", "Resultados de tus campañas, explicados"],
        ["Precio", "Gratis con 1 marca y 20 posts por mes. Planes pagos en dólares o euros", `Prueba gratis. Después, desde ${BASIC} por mes, en pesos`],
      ] },
      { t: "h2", texto: "Cuándo quedarte con Metricool" },
      { t: "ul", items: [
        "Sos una agencia con muchas marcas y tenés quien haga las piezas.",
        "Publicás en redes que Postty no cubre.",
        "Lo que te piden son informes comparativos.",
      ] },
      { t: "h2", texto: "Cuándo cambiar, o sumar" },
      { t: "p", texto: "Si abrís el calendario y está vacío, ninguna herramienta de programación lo va a llenar. Ahí conviene que una IA haga las piezas. También podés usar las dos: Postty para crear y Metricool para los informes." },
    ],
    preguntas: [
      { q: "¿Hay una alternativa gratis a Metricool?", a: "Para Instagram y Facebook, Meta Business Suite. Metricool también tiene un plan gratis, con una marca y 20 posts por mes." },
      { q: "¿Postty programa publicaciones?", a: "Sí. Lo que aprobás se publica en el momento o queda programado." },
      { q: "¿Cuál es mejor para un negocio chico?", a: "La que resuelva lo que te traba. Si tenés contenido, una que programe. Si no lo tenés, una que lo haga." },
    ],
    fuentes: [METRICOOL],
    relacionadas: ["automatizar-instagram", "alternativas-a-canva", "alternativas-a-predis-ai"],
  },
];
