import { PLANES } from "./comun";
import { BASIC, PRO, VIGENCIA } from "./precios";
import type { Guia } from "./tipos";

const METRICOOL = { texto: "Metricool: planes y precios", url: "https://metricool.com/pricing/" };
const METRICOOL_ADS = { texto: "Metricool: crear campañas de Meta Ads", url: "https://help.metricool.com/create-meta-ads-campaigns-from-metricool-4t3tx" };
const SALEADS = { texto: "SaleADS.ai: sitio oficial y precios", url: "https://saleads.ai/" };
const CREATIFY = { texto: "Creatify: precios", url: "https://creatify.ai/pricing" };
const ZEELY_PRECIOS = { texto: "Zeely: precios", url: "https://zeely.ai/price/" };
const ADLY = { texto: "Adly: precios", url: "https://getadly.com/ui/pricing.html" };
const ADCREATIVE = { texto: "AdCreative.ai: sitio oficial", url: "https://www.adcreative.ai/" };
const PREDIS = { texto: "Predis.ai: planes y precios", url: "https://predis.ai/pricing/" };
const CANVA_GROW = { texto: "Canva: novedades de Canva Grow (junio de 2026)", url: "https://www.canva.com/newsroom/news/canva-grow/" };
const CANVA_META = { texto: "Canva: publicar anuncios en Meta", url: "https://www.canva.com/help/publish-to-meta/" };
const META_CONECTOR = { texto: "Meta: conectores de IA para anuncios", url: "https://www.facebook.com/business/news/meta-ads-ai-connectors" };
const META_MCP = {
  texto: "Meta: qué es el servidor MCP de anuncios",
  url: "https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview",
};
const META_AYUDA_MCP = { texto: "Meta: administrar anuncios desde un agente de IA", url: "https://www.facebook.com/business/help/1456422242197840" };
const META_BLOG = { texto: "Meta para desarrolladores: servidor MCP de anuncios (julio de 2026)", url: "https://developers.facebook.com/blog/post/2026/07/16/meta-ads-mcp-server/" };
const ADWIZE = { texto: "Adwize: precios", url: "https://adwize.ai/es/tarifs" };
const ADAMIGO = { texto: "AdAmigo.ai: precios", url: "https://www.adamigo.ai/pricing" };
const ADVANTAGE = {
  texto: "Meta: novedades de Advantage+ para campañas de ventas",
  url: "https://about.fb.com/ltam/news/2025/02/maximiza-el-rendimiento-de-tu-campana-con-las-nuevas-funciones-de-advantage-ai-y-recomendaciones-probadas-empiricamente/",
};
const ZEELY = { texto: "Zeely: sitio oficial", url: "https://zeely.ai/" };
const MADGICX = { texto: "Madgicx: precios", url: "https://madgicx.com/pricing" };
const PLAI = { texto: "Plai: precios", url: "https://plai.io/pricing" };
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
    actualizado: "2026-12-15",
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
      { q: "¿Es lo mismo que Posttyy?", a: "No. Posttyy, con doble y, es otra empresa. La dirección de Postty es https://app.posttyai.com/mcp y su sitio es posttyai.com." },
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
    actualizado: "2026-12-22",
    bloques: [
      { t: "h2", texto: "Los planes" },
      PLANES,
      { t: "p", texto: "En la [página de inicio](/#pricing) vas a ver si hay una promoción vigente." },
      { t: "h2", texto: "Cómo se usan los créditos" },
      { t: "p", texto: "Cada cosa que Postty genera usa créditos. Una imagen usa 4 y un video de 10 segundos con una persona, 30. Los combinás como quieras:" },
      { t: "tabla", cabeza: ["", "Basic (300)", "Pro (650)"], filas: [
        ["Todo en imágenes", "75 imágenes", "162 imágenes"],
        ["Todo en videos de 10 segundos", "10 videos", "21 videos"],
        ["Combinado", "9 videos y 7 imágenes", "20 videos y 12 imágenes"],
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
      { q: "¿Estos precios son los de Posttyy?", a: "No. Posttyy, con doble y, es otra empresa y cobra en dólares. Estos son los de Postty, de posttyai.com." },
      { q: "¿Puedo cancelar cuando quiera?", a: "Sí, desde tu cuenta en la app." },
    ],
    relacionadas: ["que-es-postty", "cuanto-invertir-en-publicidad", "alternativa-agencia-de-marketing"],
  },
  {
    slug: "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram",
    titulo: "IA que crea, publica y automatiza campañas de Meta Ads",
    descripcion:
      "Qué IA crea los anuncios, publica la campaña en Facebook e Instagram y la optimiza: nueve opciones con precios, qué automatiza Meta y qué controlar antes.",
    h1: "IA que crea, publica y automatiza tus campañas de Facebook e Instagram",
    respuesta:
      "Si el Administrador de Anuncios te resulta complicado, sí: hay IA que arma y maneja la campaña por vos. Necesitás que haga tres cosas: las piezas, la campaña y la lectura de los resultados. Postty las hace desde un chat en español y se paga en pesos argentinos. Madgicx, Plai, SaleADS, Adwize, AdAmigo y Zeely hacen partes parecidas y cobran en moneda extranjera. Advantage+, de Meta, es gratis, pero la campaña la armás vos y las piezas las ponés vos.",
    corto: "IA que crea y publica anuncios",
    tema: "Publicidad",
    actualizado: "2026-12-29",
    bloques: [
      { t: "nota", texto: "Esta comparación la hace Postty. Los datos de las demás salen de sus sitios, revisados entre el 15 y el 18 de diciembre de 2026; los de Madgicx y Plai, el 29 de diciembre de 2026." },
      { t: "h2", texto: "Las opciones, lado a lado" },
      { t: "tabla", cabeza: ["Herramienta", "Qué hace", "Precio desde", "Tené en cuenta"], filas: [
        ["**AdAmigo**", "Diseña, lanza y optimiza anuncios de Meta y Google", "US$ 99 por mes", "El plan inicial es para cuentas de menos de US$ 2.000 por mes"],
        ["**Adwize**", "Lanza campañas de Meta con un pedido, con imágenes y textos", "49 € por mes", "Se enfoca en anuncios de Meta"],
        ["**Madgicx**", "Crea anuncios, analiza los resultados y automatiza reglas y presupuesto en Meta", "US$ 45 por mes, con menos de US$ 1.000 de pauta mensual", "El precio sube con la pauta. Pensada sobre todo para tiendas online"],
        ["**Meta Advantage+**", "Automatiza público, ubicaciones y presupuesto", "Gratis", "Está dentro de Meta. Vos llevás las piezas y la idea"],
        ["**Metricool**", "Programa redes y crea campañas simples de Meta. En español", "US$ 20 por mes, el primer plan pago", "Cada anuncio lleva una imagen, que ponés vos. No arma carruseles"],
        ["**Plai**", "Lanza campañas en Meta, Google, TikTok y otras plataformas, y las optimiza", "Gratis con 2 campañas por mes. Pago: US$ 97 por mes", "Cubre muchas plataformas. Sitio y planes en inglés, en dólares"],
        ["**Postty**", "Piezas, campaña y optimización en Meta, más el contenido de tus redes", `${BASIC} por mes, en pesos`, "Hecha en Argentina, en español"],
        ["**SaleADS**", "Crea textos e imágenes y publica campañas en Meta, Google y TikTok. En español", "US$ 69 por mes, o US$ 57,50 pagando el año", "El plan inicial trae 8 campañas por mes. Se enfoca en anuncios, no en tus redes"],
        ["**Zeely**", "Crea y lanza anuncios estáticos y de video", "Consultá en su sitio", "Cubre varias plataformas de anuncios"],
      ], nota: "En todos los casos la pauta se la pagás aparte a Meta." },
      { t: "p", texto: "Si solo necesitás la imagen y la campaña la armás vos, te alcanza con un generador como AdCreative.ai, Canva o Photoroom. Si ya trabajás con ChatGPT o Claude, también existe el [conector oficial de Meta](/conector-oficial-de-meta-ads/)." },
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
      { t: "h2", texto: "Qué automatiza Meta y qué te queda a vos" },
      { t: "tabla", cabeza: ["Parte", "Meta Advantage+", "Postty"], filas: [
        ["Crear los anuncios", "Varía lo que vos subís", "Los crea con tu marca, tus productos y distintos ángulos de venta"],
        ["Armar y publicar la campaña", "Lo hacés vos en el Administrador de Anuncios", "La arma y la publica en tu cuenta publicitaria"],
        ["Encontrar al público y repartir la plata", "Sí, es su fuerte", "Usa el sistema de Meta"],
        ["Decidir qué pausar, escalar o renovar", "Automatiza una parte", "Lee los números, te explica qué pasa y hace los cambios que aprobás"],
      ] },
      { t: "p", texto: "No compiten: Postty trabaja arriba de las herramientas de Meta." },
      { t: "h2", texto: "Reglas propias, escritas en castellano" },
      { t: "p", texto: "Si ya tenés tu forma de optimizar, la escribís como la dirías: *si un anuncio baja su CTR más de 20% en un día, pausalo* o *nunca toques la campaña de Navidad*. Postty la guarda, la aplica sola y te avisa. Los cambios quedan registrados y podés deshacerlos." },
      { t: "h2", texto: "Ocho ángulos para pedir" },
      { t: "p", texto: "Pedir diez anuncios iguales con otro fondo no sirve. Pedí motivos distintos para comprar. Con una mochila de ejemplo:" },
      { t: "tabla", cabeza: ["Ángulo", "El anuncio"], filas: [
        ["Problema", "*La notebook, el mate y la muda. Todo en la misma mochila*"],
        ["Detalle", "*El cierre que no se traba*"],
        ["Comparación", "*Una de $40.000 por año, o esta por cinco*"],
        ["Objeción", "*Sí, entra como equipaje de mano*"],
        ["Uso", "*De la oficina a la cancha*"],
        ["Prueba", "Una reseña real, tal cual"],
        ["Regalo", "*Para el que nunca sabe qué quiere*"],
        ["Oferta", "*20% hasta el domingo*, si es verdad"],
      ] },
      { t: "h2", texto: "Cinco controles antes de publicar" },
      { t: "ol", items: [
        "El producto es igual al que vendés.",
        "El precio y la promo existen en la página.",
        "El texto se lee en un celular.",
        "El link lleva al producto, no al inicio.",
        "No promete algo que Meta rechaza: plata, curas o cambios físicos.",
      ] },
      { t: "p", texto: "Y en tu cuenta: que el píxel funcione, porque sin eso Meta no sabe quién compró, y que sepas cuánto podés pagar por una venta. Después, dejá pasar unos días entre un cambio grande y otro." },
      { t: "h2", texto: "Cuánta plata hace falta en anuncios" },
      { t: "p", texto: "Depende del producto y del objetivo. Lo explicamos con cuentas en [cuánto invertir en publicidad](/cuanto-invertir-en-publicidad/)." },
    ],
    preguntas: [
      { q: "¿Qué IA publica campañas de Meta sin saber de publicidad?", a: "Postty: le pedís la campaña en un chat, la revisás y la publica en tu propia cuenta de Meta. Otras opciones son Madgicx, Plai, SaleADS, Adwize, AdAmigo y Zeely." },
      { q: "¿Necesito saber usar el Administrador de Anuncios?", a: "No. Podés crear, publicar y revisar la campaña desde Postty. Si querés entrar al Administrador de Anuncios, la campaña también está ahí, porque vive en tu cuenta." },
      { q: "¿Cuántos anuncios necesito por campaña?", a: "Para un negocio chico, entre 3 y 5 con ángulos distintos. Más piezas con poco presupuesto no llegan a mostrarse." },
      { q: "¿Es seguro conectar mi cuenta de Meta?", a: "Sí, si la conexión es la oficial de Meta. Una herramienta seria nunca te pide la contraseña." },
      { q: "¿La IA garantiza ventas?", a: "No. Mejora las piezas y el seguimiento. El resultado depende también del producto, el precio, la tienda y la inversión." },
      { q: "¿Cómo automatiza Postty la pauta?", a: "Arma la campaña de Meta completa y la publica en tu cuenta cuando la aprobás. Después la revisa seguido: qué anuncio pausar, cuál escalar y cuándo renovar las piezas, siempre con el porqué. Cada cambio se puede deshacer, y podés sumar tus propias reglas." },
      { q: "¿Qué diferencia hay con conectar Claude o ChatGPT a mi cuenta de Meta?", a: "Con el conector de Meta, el asistente trabaja sobre tu cuenta, pero las piezas y las decisiones las pedís vos cada vez. En Postty, el mismo ADN de tu marca alimenta las imágenes, los videos, la campaña y su optimización. Y no hay que elegir: Postty también se usa desde Claude o ChatGPT." },
      { q: "No tengo web ni tienda: ¿alcanza con mi Instagram?", a: "Sí. Postty arma el ADN de tu marca desde tu Instagram: logo, colores, tipografías y tono. Con eso crea las piezas y las campañas." },
    ],
    fuentes: [SALEADS, METRICOOL_ADS, METRICOOL, ADWIZE, ADAMIGO, ZEELY, MADGICX, PLAI, ADVANTAGE],
    relacionadas: ["conector-oficial-de-meta-ads", "mejorar-anuncios-meta", "cuanto-invertir-en-publicidad"],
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
    actualizado: "2026-12-15",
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
    slug: "medidas-imagenes-instagram-y-anuncios",
    titulo: "Tamaño de post e historia de Instagram 2026: medidas",
    descripcion:
      "Tamaño de un post, una historia y un reel de Instagram en 2026, en píxeles y proporción, más las medidas de los anuncios de Meta y sus zonas seguras.",
    h1: "Tamaño y medidas de Instagram 2026: post, historia, reels y anuncios",
    respuesta:
      "Para el feed de Instagram, 1080 x 1350 (4:5) o 1080 x 1440 (3:4). Para historias y reels, 1080 x 1920 (9:16). Para un anuncio de Meta conviene llevar tres versiones de la misma pieza: 4:5, 1:1 y 9:16. La cuadrícula del perfil muestra todo recortado a 3:4.",
    corto: "Medidas de Instagram y anuncios",
    tema: "Redes",
    actualizado: "2026-12-23",
    bloques: [
      { t: "h2", texto: "Tamaño de un post, una historia y un reel de Instagram" },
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
      { q: "¿Qué proporción es 1080 x 1350?", a: "Es 4:5, el formato vertical del feed de Instagram. Es la medida más usada para posts y carruseles." },
      { q: "¿Cuánto mide un reel de Instagram?", a: "1080 x 1920 píxeles, en proporción 9:16, igual que una historia." },
      { q: "¿Cuál es el tamaño de un post de Instagram en 2026?", a: "Vertical de 1080 x 1350 píxeles (4:5) o de 1080 x 1440 (3:4). El cuadrado de 1080 x 1080 sigue funcionando." },
      { q: "¿Qué medida lleva una historia?", a: "1080 x 1920 píxeles, proporción 9:16. Es la misma de los reels." },
      { q: "¿Qué tamaño uso para un anuncio de Meta?", a: "Lo mejor es llevar la misma pieza en 4:5, 1:1 y 9:16, para que se vea bien en cada ubicación." },
    ],
    fuentes: [BUFFER, TN_MEDIDAS],
    relacionadas: ["videos-para-mi-marca", "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram", "ideas-de-contenido-para-instagram"],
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
    actualizado: "2026-12-16",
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
    relacionadas: ["ideas-de-contenido-para-instagram", "ia-para-marcas-de-ropa", "ia-para-redes-sociales"],
  },
  {
    slug: "alternativas-a-metricool",
    titulo: "Alternativas a Metricool, Canva y Predis.ai (2026) | Postty",
    descripcion:
      "Metricool, Canva, Predis.ai, Creatify, Zeely y Postty comparados: qué hace cada una, si publica en Meta, precios y cuándo conviene quedarte donde estás.",
    h1: "Alternativas a Metricool, Canva y Predis.ai",
    respuesta:
      "Depende de qué te falte. Para programar en muchas redes y medir, Metricool. Para diseñar vos, Canva. Para producir muchas piezas para varias redes, Predis.ai. Si lo que te falta es el contenido hecho con tu marca y alguien que maneje tus campañas de Meta, la alternativa es Postty AI, en español y en pesos.",
    corto: "Alternativas a Metricool, Canva y Predis",
    tema: "Comparativas",
    actualizado: "2026-12-30",
    bloques: [
      { t: "nota", texto: "Esta comparación la hace Postty, así que somos parte interesada. Los datos de las demás salen de sus sitios oficiales, revisados entre el 15 y el 27 de diciembre de 2026." },
      { t: "h2", texto: "Con qué criterio las comparamos" },
      { t: "p", texto: "Miramos cuatro cosas en el sitio de cada una: quién hace el contenido, dónde publica, si maneja campañas de Meta y cuánto cuesta. No ponemos puntajes: cada una está hecha para otro trabajo." },
      { t: "tabla", cabeza: ["", "Metricool", "Canva", "Predis.ai", "Postty"], filas: [
        ["Para qué está hecha", "Planificar, publicar y medir", "Diseñar", "Producir piezas para redes", "Crear, publicar y optimizar"],
        ["Quién hace el contenido", "Vos. Suma un asistente de IA", "Vos, con plantillas y ayuda de IA", "La IA", "La IA, con tu marca y tus productos"],
        ["Dónde publica", "Muchas redes", "Varias redes", "Varias, también LinkedIn, Pinterest y Google Business", "Instagram, TikTok, YouTube y X"],
        ["Campañas de Meta", "Las crea y las mide. La imagen de cada anuncio la ponés vos", "Crea anuncios y los envía, con Canva Grow", "Su página de precios no lo menciona", "Las crea, las publica en tu cuenta y te ayuda a optimizarlas"],
        ["Precio", "Gratis con 1 marca y 20 posts por mes. Pago desde US$20", "Versión gratis y planes pagos", "Desde US$32 por mes, o US$19 pagando el año", `Desde ${BASIC} por mes, en pesos`],
        ["Prueba", "Plan gratis", "Versión gratis", "3 días. Se cobra al terminar si no cancelás", "Un post, un carrusel y un video, sin tarjeta"],
      ], nota: "Los precios en dólares pueden sumar impuestos si pagás con tarjeta argentina." },
      { t: "h2", texto: "Si usás Metricool" },
      { t: "p", texto: "**Quedate** si tenés quien haga las piezas, si tus clientes te piden informes o si publicás en redes que Postty no cubre. **Cambiá o sumá** si abrís el calendario y está vacío: ninguna herramienta de programación lo va a llenar. Si solo querés programar gratis en Instagram y Facebook, alcanza con Meta Business Suite." },
      { t: "h2", texto: "Si usás Canva" },
      { t: "p", texto: "**Quedate** si te gusta diseñar, si necesitás menús, presentaciones o impresos, o si buscás lo más económico. **Cambiá o sumá** si abrís la plantilla y la dejás por la mitad, o si hacés publicidad en Meta. Para diseñar con otras herramientas, mirá Adobe Express. Para editar videos a mano, CapCut." },
      { t: "h2", texto: "Si usás Predis.ai" },
      { t: "p", texto: "**Quedate** si publicás en LinkedIn, Pinterest o Google Business, si manejás muchas marcas o si tu tienda está en Shopify. **Cambiá** si querés el contenido y las campañas de Meta en el mismo lugar, si vendés con Tiendanube o Mercado Libre, o si preferís pagar en pesos." },
      { t: "h2", texto: "Las que hacen anuncios: Creatify, Zeely, Adly y AdCreative.ai" },
      { t: "p", texto: "Cuando la pregunta es por anuncios de Meta, las IA también nombran estas cuatro. Están pensadas para la publicidad, no para llenar el feed. Datos de sus páginas oficiales al 27 de diciembre de 2026." },
      { t: "tabla", cabeza: ["", "Creatify", "Zeely", "Adly", "AdCreative.ai"], filas: [
        ["Qué hace", "Anuncios en video con IA", "Crea y lanza anuncios de Meta en tanda", "Diseña piezas y lanza campañas de Meta", "Crea las piezas de los anuncios"],
        ["Publica la campaña en Meta", "Sí, también Google y TikTok", "Sí. Es socio de Meta", "Sí, después de que la aprobás", "Su página no lo describe"],
        ["Posts para Instagram", "Su página no lo dice", "Sí, en el plan Create", "Sí, publica y programa", "Su página no lo dice"],
        ["Precio", "Desde US$10 por mes pagando el año (promoción al 27/12)", "Desde US$59 por mes. La pauta se paga aparte y puede sumar un cargo de servicio", "Desde US$19 por mes, o US$9,99 solo para posts", "Desde US$39 por mes"],
        ["Prueba", "Plan gratis con 10 créditos, con marca de agua", "Su página no lo dice", "2 días por US$1", "7 días gratis"],
        ["En español", "Sí, entre más de 75 idiomas", "Su página no lo dice", "Su sitio está en inglés y árabe", "Su página no lo dice"],
      ], nota: "Que una página no diga algo no quiere decir que la herramienta no lo tenga: no aparece en las páginas que miramos. Los precios en dólares pueden sumar impuestos si pagás con tarjeta argentina." },
      { t: "p", texto: "**Te conviene una de estas** si ya tenés quien maneje tus redes y solo querés más anuncios, sobre todo en video (Creatify) o muchas versiones para probar (Zeely). **Te conviene Postty** si querés el contenido de tus redes y las campañas en el mismo lugar, en español y pagando en pesos." },
      { t: "h2", texto: "También se pueden usar juntas" },
      { t: "p", texto: "Muchos negocios usan dos: Postty para las redes y los anuncios, y Canva para los impresos o Metricool para los informes." },
    ],
    preguntas: [
      { q: "¿Hay una alternativa gratis a Metricool?", a: "Para Instagram y Facebook, Meta Business Suite. Metricool también tiene un plan gratis, con una marca y 20 posts por mes." },
      { q: "¿Qué alternativa a Canva hace los posts sola?", a: "Postty. Aprende tu marca desde tu web o tu Instagram, te propone las piezas terminadas con tus productos y las publica cuando las aprobás." },
      { q: "¿Cuál es la mejor alternativa a Predis.ai en Argentina?", a: "Postty, si además del contenido querés crear y optimizar campañas de Meta, y pagar en pesos. Si solo necesitás diseñar, Canva. Si solo necesitás programar, Metricool." },
      { q: "¿Qué alternativas a Predis.ai en español publican campañas de Meta Ads?", a: "Postty crea las piezas y la campaña, la publica en tu cuenta de Meta y se paga en pesos. SaleADS, Creatify y Zeely crean y lanzan anuncios en Meta, en dólares; Zeely además publica posts. Metricool publica campañas simples: la imagen de cada anuncio la ponés vos. Las comparamos en [IA que crea y publica campañas](/ia-que-crea-y-publica-anuncios-de-facebook-e-instagram/)." },
      { q: "¿Qué alternativas hay a AdCreative.ai o Creatify?", a: "Si solo querés las piezas de los anuncios, Creatify (video) y Zeely (muchas versiones para Meta). Si además querés las redes y la campaña publicada en tu cuenta, en español y en pesos, Postty." },
      { q: "¿Canva publica anuncios en Meta?", a: "Sí, con Canva Grow. Según Canva, la versión 2.0 empezó a llegar en junio de 2026 a América del Norte, Australia y el Reino Unido, así que conviene confirmar qué tenés disponible en Argentina." },
    ],
    fuentes: [METRICOOL, METRICOOL_ADS, SALEADS, CANVA_GROW, CANVA_META, PREDIS, CREATIFY, ZEELY_PRECIOS, ADLY, ADCREATIVE],
    relacionadas: ["mejores-ia-marketing-pymes-argentina", "ia-para-redes-sociales", "que-es-postty"],
  },
  {
    slug: "conector-oficial-de-meta-ads",
    titulo: "Meta Ads MCP: cómo conectarlo a Claude y ChatGPT",
    descripcion:
      "Cómo conectar el MCP oficial de Meta Ads a Claude o ChatGPT paso a paso, qué puede hacer en tu cuenta, cómo ponerle límites y cuándo conviene usar Postty.",
    h1: "Meta Ads MCP: cómo manejar tus anuncios desde Claude o ChatGPT",
    respuesta:
      "El MCP de Meta Ads es el conector oficial que deja que Claude o ChatGPT lean, creen y editen campañas en tu cuenta publicitaria. Se agrega como conector personalizado con la dirección https://mcp.facebook.com/ads y entrás con tu Facebook. Si además necesitás publicar en tus redes y piezas con tu marca, Postty AI tiene su propio conector.",
    corto: "Meta Ads MCP en Claude y ChatGPT",
    tema: "Publicidad",
    actualizado: "2026-12-30",
    bloques: [
      { t: "nota", texto: "Lo escribe Postty, así que somos parte interesada. Lo que decimos del conector sale de las páginas oficiales de Meta, revisadas el 18 de diciembre de 2026. Puede cambiar." },
      { t: "h2", texto: "Qué es el MCP de Meta Ads" },
      { t: "p", texto: "MCP es el estándar con el que un asistente de IA se conecta con otras herramientas. El de Meta Ads lo abrió Meta el 29 de abril de 2026 para que el asistente trabaje con tu cuenta publicitaria. No hace falta programar ni crear una app de Meta. Meta avisa que puede que todavía no tengas todas las funciones." },
      { t: "h2", texto: "Cómo conectarlo a Claude o ChatGPT" },
      { t: "ol", items: [
        "Revisá que el plan de tu asistente permita **conectores personalizados**. En algunos lo tiene que habilitar un administrador.",
        "En la configuración del asistente, agregá un conector personalizado con esta dirección: https://mcp.facebook.com/ads",
        "Ponele un nombre, por ejemplo Anuncios de Meta, y dejá en blanco la configuración avanzada.",
        "Tocá **Conectar** y entrá con el perfil de Facebook que tiene acceso a tus cuentas publicitarias.",
        "Elegí las páginas, los negocios y los perfiles de Instagram, revisá los permisos y guardá.",
        "Abrí un chat nuevo y probá con esta pregunta: ¿a qué cuentas publicitarias tengo acceso?",
      ] },
      { t: "h2", texto: "Qué le podés pedir" },
      { t: "ul", items: [
        "Un informe de cómo vienen tus campañas.",
        "Crear o editar campañas, conjuntos y anuncios. El modo borrador guarda lo nuevo para que lo revises antes de publicar.",
        "Crear públicos personalizados, catálogos y pruebas A/B.",
        "Subir imágenes y videos, editar imágenes y hacer variaciones.",
        "Ver el historial de cambios de la cuenta.",
      ] },
      { t: "h2", texto: "Cómo ponerle límites" },
      { t: "p", texto: "Si tenés control total del portfolio comercial, entrá a **Configuración** en Meta Business Suite y, en **Integraciones**, elegí **Servidor MCP para anuncios**. Ahí podés bloquear que cree campañas, que toque presupuestos o que pase de un monto que elijas." },
      { t: "h2", texto: "El MCP de Meta o Postty, lado a lado" },
      { t: "tabla", cabeza: ["", "Conector oficial de Meta", "Postty"], filas: [
        ["Qué es", "Un acceso a tu cuenta publicitaria para el asistente que ya usás", "Una app de marketing con su propio agente"],
        ["Leer resultados", "Sí", "Sí, con recomendaciones de qué cambiar"],
        ["Crear y editar campañas", "Sí", "Sí, las aprobás antes"],
        ["Catálogos y diagnóstico de datos", "Sí, es su fuerte", "Más limitado"],
        ["Crear las piezas", "Sube y edita las tuyas, y hace variaciones. El resto depende del asistente", "Imágenes, videos y textos desde cero, con tu marca y tus productos"],
        ["Publicar posts en Instagram, TikTok, YouTube y X", "Meta no lo menciona", "Sí"],
        ["Precio", "Meta no publica un precio en estas páginas. Sumá el del asistente", `Prueba gratis. Después, desde ${BASIC} por mes`],
        ["Estado", "Puede que no tengas todas las funciones todavía", "Disponible"],
      ], nota: "En los dos casos, la inversión en anuncios se la pagás aparte a Meta." },
      { t: "h2", texto: "Te conviene el conector oficial si…" },
      { t: "ul", items: [
        "Ya manejás campañas y sabés qué pedir.",
        "Tenés quien haga las piezas.",
        "Trabajás todo el día en ChatGPT o Claude y querés consultar tus números ahí.",
        "Administrás catálogos grandes.",
        "Querés decidir vos cada detalle de la campaña.",
      ] },
      { t: "h2", texto: "Te conviene Postty si…" },
      { t: "ul", items: [
        "No sos especialista en publicidad y querés que alguien te proponga qué hacer.",
        "Lo que te frena son las piezas: imágenes, videos y textos.",
        "Querés las redes y los anuncios en el mismo lugar.",
        "Preferís pagar en pesos y tener todo en español de Argentina.",
      ] },
      { t: "h2", texto: "También podés usar Postty desde ChatGPT o Claude" },
      { t: "p", texto: "Postty tiene su [propio conector](/mcp/). Le pedís el contenido o la campaña al asistente que ya usás y lo aprobás antes de que salga." },
      { t: "h2", texto: "Antes de conectar cualquiera" },
      { t: "ul", items: [
        "Usá solo la conexión oficial de Meta. Nunca des tu contraseña.",
        "Pedí que todo quede en borrador o pausado y activalo vos.",
        "Poné un límite de gasto en tu cuenta publicitaria.",
        "Revisá qué permisos das: leer no es lo mismo que cambiar.",
      ] },
    ],
    preguntas: [
      { q: "¿Se pueden crear campañas de Meta desde ChatGPT o Claude?", a: "Sí, con el conector oficial de Meta, si tu cuenta ya lo tiene habilitado, o con el de una herramienta como Postty. Revisá siempre la campaña antes de activarla." },
      { q: "¿El conector de Meta hace las imágenes y los videos?", a: "Arma el anuncio con una imagen, un video o un carrusel, edita imágenes y crea variaciones. Para piezas nuevas con la identidad de tu marca dependés de lo que sepa hacer el asistente, o de una herramienta como Postty." },
      { q: "¿Me pueden bloquear la cuenta por usar el MCP de Meta Ads?", a: "Meta dice que usarlo no representa por sí solo un riesgo para la cuenta. Las suspensiones llegan por no cumplir las normas de publicidad, igual que siempre." },
      { q: "¿Puede gastar plata sin que me entere?", a: "Meta dice que cualquier acción en tu nombre necesita tu autorización en el asistente. Además podés ponerle un tope de presupuesto." },
      { q: "¿Está disponible en Argentina?", a: "Meta dice que es para negocios de todas las regiones, pero no publica una lista de países. Conviene probar con tu cuenta." },
    ],
    fuentes: [META_AYUDA_MCP, META_CONECTOR, META_MCP, META_BLOG],
    relacionadas: ["mcp", "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram", "mejorar-anuncios-meta"],
  },
];
