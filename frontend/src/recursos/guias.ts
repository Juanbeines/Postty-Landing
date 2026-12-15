import { BASIC, PRO, VIGENCIA } from "./precios";
import type { Guia } from "./tipos";

const HOY = "2026-12-15";
const P = "/creatives-v3/posts/";
const PREDIS = { texto: "Predis.ai: planes y precios", url: "https://predis.ai/pricing/" };
const METRICOOL = { texto: "Metricool: planes y precios", url: "https://metricool.com/pricing/" };
const ADCREATIVE = { texto: "AdCreative.ai: sitio oficial", url: "https://www.adcreative.ai/" };
const GLOWKETING = {
  texto: "Glowketing en la Tienda de Aplicaciones de Tiendanube",
  url: "https://www.tiendanube.com/tienda-aplicaciones-nube/glowketing",
};
const ADVANTAGE = {
  texto: "Meta: novedades de Advantage+ para campañas de ventas",
  url: "https://about.fb.com/ltam/news/2025/02/maximiza-el-rendimiento-de-tu-campana-con-las-nuevas-funciones-de-advantage-ai-y-recomendaciones-probadas-empiricamente/",
};
const IPROFESIONAL = {
  texto: "iProfesional: cuánto gana un community manager en Argentina (junio de 2025)",
  url: "https://www.iprofesional.com/management/430831-que-sueldo-gana-community-manager-argentina-junio-2025",
};

const PLANES = {
  t: "tabla" as const,
  cabeza: ["Plan", "Precio", "Qué incluye"],
  filas: [
    ["Prueba", "Gratis, sin tarjeta", "Un post, un carrusel y un video hechos con tu marca real"],
    ["Basic", `${BASIC} por mes`, "300 créditos: por ejemplo, 5 videos de 8 segundos y 25 imágenes"],
    ["Pro", `${PRO} por mes`, "650 créditos: por ejemplo, 12 videos de 8 segundos y 42 imágenes, y modelos Pro para video"],
  ],
  nota: `Precios de lista en pesos argentinos, vigentes en ${VIGENCIA}. Se pagan por Mercado Pago.`,
};

export const GUIAS: Guia[] = [
  {
    slug: "ia-para-redes-sociales",
    titulo: "IA para hacer contenido para redes sociales | Postty",
    descripcion:
      "Cómo usar inteligencia artificial para crear posts, carruseles, historias y videos con la identidad de tu marca, qué herramienta sirve para cada cosa y cuánto cuesta.",
    h1: "Cómo hacer el contenido de tus redes con inteligencia artificial",
    respuesta:
      "Para hacer contenido para redes con IA necesitás una herramienta que conozca tu marca, no solo una que dibuje. Postty es un agente de marketing con IA que lee tu web o tu Instagram, aprende tus colores, tu logo y tu tono, y arma posts, carruseles, historias y videos listos para publicar. También crea y optimiza tus campañas de Meta.",
    corto: "IA para hacer contenido para redes",
    tema: "Redes",
    actualizado: HOY,
    bloques: [
      { t: "imagenes", items: [
        { src: P + "post-04.webp", alt: "Historia de una panadería hecha con Postty: medialunas con la pregunta ¿de manteca o de grasa?" },
        { src: "/hero-posts/sneaker-diseno.webp", alt: "Post de una marca de zapatillas hecho con Postty" },
        { src: P + "post-09.webp", alt: "Historia de una heladería hecha con Postty: dos helados y una votación" },
      ], pie: "Piezas hechas con Postty." },
      { t: "h2", texto: "Qué tiene que hacer una buena IA para redes" },
      { t: "p", texto: "Generar una imagen linda es la parte fácil. Lo que hace que el contenido sirva para un negocio es lo demás:" },
      { t: "ul", items: [
        "**Respetar tu marca.** Tus colores, tu logo real y tus tipografías, en todas las piezas.",
        "**No cambiar tu producto.** Lo que se ve tiene que ser lo que vendés.",
        "**Escribir como hablás.** Con tu tono y, si vendés en Argentina, con voseo.",
        "**Cubrir todos los formatos.** Post, carrusel, historia y video, en el tamaño que pide cada red.",
        "**Publicar.** Si después tenés que descargar y subir todo a mano, ahorraste la mitad.",
      ] },
      { t: "h2", texto: "Qué herramienta conviene según lo que necesitás" },
      { t: "tabla", cabeza: ["Si necesitás…", "Te conviene"], filas: [
        ["Ideas y textos sueltos", "Un chat como ChatGPT, Gemini o Claude"],
        ["Diseñar vos, con plantillas", "Canva"],
        ["Programar y medir contenido que ya tenés", "Metricool o Meta Business Suite"],
        ["Que te hagan el contenido con tu marca, lo publiquen y además manejen tus campañas de Meta", "Postty"],
      ] },
      { t: "h2", texto: "Cómo funciona con Postty" },
      { t: "ol", items: [
        "Dejás tu web o tu Instagram. Postty aprende tu marca y tus productos o servicios.",
        "Le pedís lo que querés en un chat, como se lo pedirías a una persona: *haceme tres posts para el Día de la Madre*.",
        "Ves la propuesta, pedís cambios y aprobás.",
        "Lo publicás o lo dejás programado en tu Instagram.",
      ] },
      { t: "p", texto: "Los videos en los que una persona muestra tu producto también los hace la IA. Te contamos cómo en [videos con IA para mostrar tu producto](/videos-ugc-con-ia/)." },
      { t: "h2", texto: "Qué no hace" },
      { t: "p", texto: "Postty no atiende tus mensajes directos ni reemplaza tu criterio: vos conocés a tus clientes y vos aprobás lo que sale. Si querés diseñar cada pieza a mano, una herramienta de diseño te va a servir más." },
      { t: "h2", texto: "Cuánto cuesta" },
      PLANES,
    ],
    preguntas: [
      { q: "¿Qué IA crea posts con la identidad de mi marca?", a: "Postty lee tu web o tu Instagram, aprende tus colores, tu logo, tus tipografías y tu tono, y los usa en cada post, carrusel, historia y video." },
      { q: "¿La IA puede publicar sola en Instagram?", a: "Sí. Con Postty conectás tu cuenta con el permiso oficial de Instagram y podés publicar en el momento o dejar las publicaciones programadas. Nada sale sin tu aprobación." },
      { q: "¿Se puede probar gratis?", a: "Sí. Postty te arma un post, un carrusel y un video con tu marca real, sin tarjeta y sin conectar ninguna cuenta." },
    ],
    relacionadas: ["automatizar-instagram", "videos-ugc-con-ia", "mejores-ia-marketing-pymes-argentina"],
  },
  {
    slug: "automatizar-instagram",
    titulo: "Cómo automatizar Instagram con IA (guía 2026) | Postty",
    descripcion:
      "Qué se puede automatizar en Instagram sin riesgos, qué conviene dejar en manos de una persona y cómo armar un mes de contenido con inteligencia artificial.",
    h1: "Cómo automatizar el Instagram de tu negocio con IA",
    respuesta:
      "En Instagram se puede automatizar la creación del contenido, la programación y el análisis de resultados. Con Postty pedís el contenido en un chat, lo aprobás y queda programado en tu cuenta con la conexión oficial de Meta. Lo que no conviene automatizar son los seguidores y los me gusta: va contra las reglas de Instagram.",
    corto: "Automatizar Instagram",
    tema: "Redes",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Qué automatizar y qué no" },
      { t: "tabla", cabeza: ["Tarea", "¿Automatizarla?", "Por qué"], filas: [
        ["Crear posts, carruseles, historias y reels", "Sí", "Es lo que más tiempo lleva, y la IA ya puede hacerlo con tu marca"],
        ["Programar publicaciones", "Sí", "Se hace con la conexión oficial de Instagram, sin dar tu contraseña"],
        ["Ver qué funcionó", "Sí", "Comparar números a mano es lento y se deja de hacer"],
        ["Aprobar lo que sale", "No", "Vos conocés tus precios, tu stock y a tus clientes"],
        ["Responder consultas delicadas", "No", "Una venta o un reclamo se pierden con una mala respuesta"],
        ["Comprar seguidores o dar me gusta con bots", "Nunca", "Va contra las reglas de Instagram y te pueden limitar la cuenta"],
      ] },
      { t: "h2", texto: "Un mes de Instagram, paso a paso" },
      { t: "ol", items: [
        "**Elegí dos o tres objetivos.** Por ejemplo: mostrar un producto nuevo, responder la duda que más te hacen y vender una promoción.",
        "**Definí un ritmo que puedas sostener.** Tres publicaciones por semana todos los meses rinden más que diez en una semana y nada después.",
        "**Pedí todo junto.** Con Postty lo escribís en el chat: *armame el contenido de enero, tres posts por semana*.",
        "**Revisá y corregí.** Cambiá un texto, una foto o el orden de un carrusel hablándole a la IA.",
        "**Programá.** Todo queda en un calendario y lo podés mover.",
        "**Mirá qué anduvo** y pedí más de eso el mes siguiente.",
      ] },
      { t: "h2", texto: "Cómo saber si una herramienta es segura" },
      { t: "ul", items: [
        "Se conecta con el permiso oficial de Meta. Si te pide la contraseña de Instagram, no la uses.",
        "Te deja desconectarla cuando quieras.",
        "Te dice qué va a publicar y cuándo, antes de hacerlo.",
      ] },
      { t: "p", texto: "Postty usa la conexión oficial de Instagram y no accede a tu contraseña ni a tus chats." },
      { t: "nota", texto: "Para publicar desde una herramienta, tu Instagram tiene que ser una cuenta profesional (de empresa o de creador). El cambio es gratis y se hace desde la app de Instagram." },
    ],
    preguntas: [
      { q: "¿Cuál es la mejor app para automatizar Instagram?", a: "Depende de qué te falte. Si ya tenés el contenido y solo querés programarlo, alcanza con Meta Business Suite o Metricool. Si lo que te falta es el contenido, Postty lo crea con tu marca, lo programa y también maneja tus campañas de Meta." },
      { q: "¿Me pueden cerrar la cuenta por automatizar?", a: "Publicar y programar con herramientas conectadas de forma oficial está permitido. El riesgo está en los bots de seguidores, me gusta y mensajes masivos." },
      { q: "¿Puedo automatizar historias y reels también?", a: "Sí. Con Postty podés crear y publicar posts, carruseles, historias y reels." },
    ],
    relacionadas: ["ia-para-redes-sociales", "alternativa-community-manager", "automatizar-campanas-meta"],
  },
  {
    slug: "automatizar-campanas-meta",
    titulo: "Automatizar campañas de Meta Ads con IA | Postty",
    descripcion:
      "Cómo automatizar tus campañas de Facebook e Instagram con inteligencia artificial: creativos, publicación, optimización y reglas, y qué resuelve Meta Advantage+ y qué no.",
    h1: "Cómo automatizar tus campañas de Meta Ads con IA",
    respuesta:
      "Meta Advantage+ ya automatiza el público, las ubicaciones y el reparto del presupuesto. Lo que sigue quedando en tus manos son los anuncios y las decisiones. Postty cubre esa parte: crea los anuncios con tu marca, publica la campaña en tu cuenta publicitaria, lee los resultados y te propone qué pausar, qué escalar y qué renovar.",
    corto: "Automatizar campañas de Meta",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "imagenes", items: [
        { src: "/creatives-v3/ads/ad-01b.webp", alt: "Anuncio de un mate hecho con Postty" },
        { src: "/creatives-v3/ads/ad-03b.webp", alt: "Anuncio de zapatillas hecho con Postty" },
        { src: "/creatives-v3/ads/ad-07b.webp", alt: "Anuncio de café en grano hecho con Postty" },
      ], pie: "Anuncios hechos con Postty." },
      { t: "h2", texto: "Las cuatro partes de una campaña" },
      { t: "tabla", cabeza: ["Parte", "Meta Advantage+", "Postty"], filas: [
        ["Crear los anuncios", "Varía lo que vos subís", "Los crea con tu marca, tus productos y distintos ángulos de venta"],
        ["Armar y publicar la campaña", "Lo hacés vos en el Administrador de Anuncios", "La arma y la publica en tu cuenta publicitaria"],
        ["Encontrar al público y repartir la plata", "Sí, es su fuerte", "Usa el sistema de Meta"],
        ["Decidir qué pausar, escalar o renovar", "Automatiza una parte", "Lee los números, te explica qué pasa y hace los cambios que aprobás"],
      ] },
      { t: "p", texto: "No son opciones que compiten: Postty trabaja arriba de las herramientas de Meta." },
      { t: "h2", texto: "Cómo se hace con Postty" },
      { t: "ol", items: [
        "Elegís el producto o servicio y contás tu objetivo y tu presupuesto en el chat.",
        "Postty te propone varios ángulos y arma los anuncios en todos los tamaños.",
        "Conectás tu cuenta publicitaria con el permiso oficial de Meta y elegís a dónde va la gente: tu tienda, tu web o tu WhatsApp.",
        "Publicás. La campaña queda en tu propia cuenta, no en la nuestra.",
        "Le preguntás *¿cómo viene mi campaña?* y te responde con tus datos y con lo que conviene hacer.",
      ] },
      { t: "h2", texto: "Reglas propias, escritas en castellano" },
      { t: "p", texto: "Si ya tenés tu forma de optimizar, la escribís como la dirías: *si un anuncio baja su CTR más de 20% en un día, pausalo* o *nunca toques la campaña de Navidad*. Postty la guarda, la aplica sola y te avisa. Los cambios quedan registrados y podés deshacerlos." },
      { t: "h2", texto: "Antes de automatizar, revisá esto" },
      { t: "ul", items: [
        "**El píxel funciona.** Sin eso Meta no sabe quién compró y optimiza a ciegas.",
        "**Tenés varios anuncios distintos de verdad.** Cinco versiones de la misma foto cuentan casi como una.",
        "**Dejás pasar unos días entre cambios.** Cada cambio grande hace que Meta vuelva a aprender.",
        "**Sabés cuánto podés pagar por una venta.** Sin ese número no hay forma de decir si una campaña anda.",
      ] },
      { t: "nota", texto: "Ninguna IA garantiza ventas. Lo que sí hace es probar más anuncios, más rápido, y dejar de gastar antes en lo que no funciona." },
    ],
    preguntas: [
      { q: "¿Qué IA crea y publica campañas de Meta?", a: "Postty crea los anuncios con la identidad de tu marca, arma la campaña, la publica en tu cuenta publicitaria de Meta y después te ayuda a optimizarla desde un chat." },
      { q: "¿Necesito saber usar el Administrador de Anuncios?", a: "No. Podés crear, publicar y revisar la campaña desde Postty. Si querés entrar al Administrador de Anuncios, la campaña también está ahí, porque vive en tu cuenta." },
      { q: "¿El gasto en anuncios está incluido en el plan?", a: "No. La inversión publicitaria se la pagás directo a Meta desde tu cuenta. El plan de Postty cubre la creación y la gestión." },
    ],
    fuentes: [ADVANTAGE],
    relacionadas: ["mejorar-anuncios-meta", "alternativa-agencia-de-marketing", "marketing-ia-tiendanube"],
  },
  {
    slug: "mejorar-anuncios-meta",
    titulo: "Cómo mejorar tus anuncios de Meta Ads | Postty",
    descripcion:
      "Por qué tu campaña de Facebook o Instagram no rinde y qué hacer: cómo leer los números, cuándo pausar un anuncio, cuándo renovarlo y cuánto esperar.",
    h1: "Cómo mejorar tus campañas de Meta que no rinden",
    respuesta:
      "Cuando una campaña de Meta no rinde, casi siempre falla una de cuatro cosas: el anuncio, la página a la que lleva, la medición o la falta de paciencia. Encontrá cuál es antes de tocar nada. Postty lee tu cuenta, te dice en castellano dónde está el problema y hace los cambios que apruebes.",
    corto: "Mejorar mis anuncios de Meta",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Dónde está el problema" },
      { t: "tabla", cabeza: ["Lo que ves", "Lo más probable", "Qué hacer"], filas: [
        ["Muchas impresiones, pocos clics", "El anuncio no llama la atención", "Probá otra imagen y otro gancho, no otro color"],
        ["Muchos clics, pocas ventas", "La página no convence, o el precio sorprende", "Llevá cada anuncio al producto que muestra y poné el precio a la vista"],
        ["Ventas en tu tienda que Meta no ve", "El píxel mide mal", "Arreglalo antes de cambiar la campaña"],
        ["Andaba bien y empezó a caer", "La gente ya vio mucho el anuncio", "Sumá un anuncio con una idea nueva"],
        ["Un solo anuncio se lleva casi toda la plata", "Es normal en Meta", "No lo pauses: sumale competencia con ideas distintas"],
      ] },
      { t: "h2", texto: "Cinco errores que salen caros" },
      { t: "ol", items: [
        "**Cambiar todo a los dos días.** Con pocos resultados no se puede juzgar un anuncio.",
        "**Mirar solo los me gusta.** Lo que importa es cuánto te cuesta cada venta o cada consulta.",
        "**Subir el presupuesto de golpe.** Hacelo de a poco y esperá entre un cambio y otro.",
        "**Probar versiones casi iguales.** Cambiá el mensaje, la escena o el formato.",
        "**Mandar a todos a la portada.** Cada clic tiene que caer en lo que prometió el anuncio.",
      ] },
      { t: "h2", texto: "Cómo te ayuda Postty" },
      { t: "ul", items: [
        "Lee tu cuenta publicitaria y compara cada período con el anterior.",
        "Te dice qué anuncio trae resultados caros y cuál conviene reforzar, con tus números.",
        "Crea anuncios nuevos a partir de los que ya te funcionaron.",
        "Pausa, prende o cambia el presupuesto cuando vos lo confirmás.",
        "También trabaja con campañas que ya tenías, aunque no las hayas creado con Postty.",
      ] },
    ],
    preguntas: [
      { q: "¿Cada cuánto hay que cambiar los anuncios?", a: "No hay un plazo fijo. La señal es que bajen los clics y suba el costo varios días seguidos mientras la misma gente ve el anuncio cada vez más veces." },
      { q: "¿Cuánto tiempo hay que esperar para juzgar una campaña?", a: "Al menos varios días completos y una cantidad razonable de resultados. Con una o dos ventas todavía no se puede sacar una conclusión." },
      { q: "¿Hay una IA que revise mi cuenta de Meta Ads?", a: "Sí. Postty se conecta a tu cuenta publicitaria con el permiso oficial de Meta, analiza las campañas y te explica qué cambiaría y por qué." },
    ],
    relacionadas: ["automatizar-campanas-meta", "videos-ugc-con-ia", "alternativa-agencia-de-marketing"],
  },
  {
    slug: "alternativa-agencia-de-marketing",
    titulo: "Alternativa a una agencia de marketing: IA | Postty",
    descripcion:
      "Agencia de marketing o inteligencia artificial: qué hace mejor cada una, cuánto cuesta y en qué casos te conviene cada opción si tenés un negocio en Argentina.",
    h1: "¿Agencia de marketing o IA? Cuándo conviene cada una",
    respuesta:
      "Si necesitás contenido constante y campañas de Meta con un presupuesto chico o mediano, una IA como Postty reemplaza buena parte del trabajo de una agencia por un costo fijo mensual. Si necesitás estrategia a medida, producción con equipo propio, prensa o eventos, una agencia sigue siendo mejor.",
    corto: "Postty o una agencia de marketing",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Esta guía la escribe Postty, así que somos parte interesada. Por eso también te contamos cuándo no te convenimos." },
      { t: "h2", texto: "La comparación" },
      { t: "tabla", cabeza: ["", "Agencia", "Postty"], filas: [
        ["Costo", "Presupuesto a medida. Pedí siempre qué incluye y qué se cobra aparte", `Fijo: desde ${BASIC} por mes`],
        ["Tiempo de entrega", "Según el acuerdo y las rondas de corrección", "En el momento, a cualquier hora"],
        ["Quién aprueba", "Vos, por mail o en reuniones", "Vos, en un chat"],
        ["Estrategia a medida", "Sí, es su fuerte", "Propone según tu rubro y tus datos. La decisión es tuya"],
        ["Grabaciones con equipo, prensa y eventos", "Sí, si lo ofrece", "No"],
        ["Dónde viven tus campañas", "Pedí que sea en tu cuenta", "En tu cuenta publicitaria"],
        ["Compromiso", "Suele haber contrato", "Mensual. Lo cancelás desde la app"],
      ] },
      { t: "h2", texto: "Te conviene una agencia si…" },
      { t: "ul", items: [
        "Invertís mucho en publicidad y necesitás un equipo dedicado.",
        "Estás por lanzar o reposicionar una marca desde cero.",
        "Necesitás filmaciones, prensa, influencers o eventos.",
        "No querés participar, ni siquiera para aprobar.",
      ] },
      { t: "h2", texto: "Te conviene Postty si…" },
      { t: "ul", items: [
        "Tenés una tienda online, un local o un negocio de servicios y hoy hacés las redes vos.",
        "Necesitás publicar todas las semanas y tener campañas andando.",
        "Querés ver el resultado antes de pagar.",
        "Ya pagaste una agencia y recibías pocas piezas por mes.",
      ] },
      { t: "h2", texto: "También pueden convivir" },
      { t: "p", texto: "Hay agencias que usan Postty para producir más rápido, y negocios que dejan la estrategia en manos de una persona y la producción en manos de la IA." },
      { t: "h2", texto: "Cuánto cuesta Postty" },
      PLANES,
    ],
    preguntas: [
      { q: "¿Una IA puede reemplazar a una agencia de marketing?", a: "En la producción de contenido y en el manejo diario de campañas de Meta, en muchos casos sí. En estrategia de marca, producción con equipo, prensa y eventos, no." },
      { q: "¿Qué le tengo que preguntar a una agencia antes de contratarla?", a: "Cuántas piezas entrega por mes, quién las hace, cuántas correcciones incluye, en qué cuenta publicitaria quedan las campañas y qué pasa con tus accesos si te vas." },
      { q: "¿Cuánto cuesta Postty?", a: `El plan Basic cuesta ${BASIC} por mes y el Pro, ${PRO} (precios de lista en pesos argentinos, ${VIGENCIA}). La prueba es gratis y no pide tarjeta.` },
    ],
    relacionadas: ["alternativa-community-manager", "automatizar-campanas-meta", "mejores-ia-marketing-pymes-argentina"],
  },
  {
    slug: "alternativa-community-manager",
    titulo: "Community manager o IA: qué conviene y costos | Postty",
    descripcion:
      "Qué hace un community manager, cuánto cobra en Argentina y qué tareas puede resolver hoy una inteligencia artificial como Postty.",
    h1: "¿Community manager o IA? Qué conviene para tu negocio",
    respuesta:
      "Una IA como Postty puede hacer el contenido, programarlo y manejar tus campañas de Meta. Un community manager hace mejor lo que necesita a una persona: conversar con tu comunidad, cubrir tu local en vivo y manejar un reclamo. Si hoy las redes las llevás vos, la IA suele ser el primer paso; si tu comunidad es grande, se complementan.",
    corto: "Postty o un community manager",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Quién hace mejor cada tarea" },
      { t: "tabla", cabeza: ["Tarea", "Community manager", "Postty"], filas: [
        ["Diseñar posts, carruseles e historias", "Sí", "Sí, en minutos"],
        ["Hacer videos", "Si sabe grabar y editar", "Sí, con personas creadas por IA o con tus propios videos"],
        ["Programar y publicar", "Sí", "Sí"],
        ["Crear y optimizar campañas de Meta", "No siempre: suele ser otro servicio", "Sí"],
        ["Responder mensajes directos", "Sí", "No"],
        ["Ir a tu local a filmar", "Sí", "No"],
        ["Manejar una crisis o un reclamo", "Sí", "No"],
        ["Trabajar un domingo a la noche", "No debería", "Sí"],
      ] },
      { t: "h2", texto: "Cuánto cobra un community manager en Argentina" },
      { t: "p", texto: "Los valores cambian rápido. Como referencia, en junio de 2025 [iProfesional](" + IPROFESIONAL.url + ") publicó que los community managers independientes ganaban **entre 325 y 750 dólares por mes**, según cuántos clientes y redes atendían. En relación de dependencia, la guía de Randstad que cita la misma nota ubicaba los sueldos más bajos de un perfil semi senior en torno a **$1.774.946 brutos**." },
      { t: "p", texto: `Postty cuesta desde ${BASIC} por mes, con la creación de las piezas y el manejo de campañas incluidos (precio de lista, ${VIGENCIA}).` },
      { t: "h2", texto: "Si sos community manager" },
      { t: "p", texto: "La IA no viene a sacarte el trabajo: te saca la parte repetitiva. Con Postty podés armar el contenido de un cliente en una tarde y usar el tiempo en estrategia, atención y resultados, que es lo que más valoran." },
      { t: "h2", texto: "Cómo decidir" },
      { t: "ul", items: [
        "**Publicás poco porque no te da el tiempo:** empezá por la IA.",
        "**Te escriben decenas de personas por día:** necesitás a alguien que responda.",
        "**Las dos cosas:** la IA produce y una persona atiende.",
      ] },
    ],
    preguntas: [
      { q: "¿Hay una IA que haga de community manager?", a: "Postty hace la parte de producción: crea posts, carruseles, historias y videos con tu marca, los programa y maneja tus campañas de Meta. La atención de mensajes directos sigue siendo tuya o de tu equipo." },
      { q: "¿Cuánto cobra un community manager en Argentina?", a: "En junio de 2025, iProfesional publicó que los independientes ganaban entre 325 y 750 dólares por mes. Pedí presupuestos actuales, porque los valores cambian seguido." },
      { q: "¿Puedo usar Postty si ya tengo community manager?", a: "Sí. Puede trabajar en la misma cuenta para producir más rápido y concentrarse en la comunidad." },
    ],
    fuentes: [IPROFESIONAL],
    relacionadas: ["alternativa-agencia-de-marketing", "automatizar-instagram", "ia-para-redes-sociales"],
  },
  {
    slug: "videos-ugc-con-ia",
    titulo: "Videos UGC con IA para mostrar tu producto | Postty",
    descripcion:
      "Cómo hacer videos con una persona que muestra tu producto sin filmar: qué son los videos UGC con IA, cómo se escriben, cuánto cuestan y qué errores evitar.",
    h1: "Videos con IA para mostrar tu producto sin filmar",
    respuesta:
      "Un video UGC con IA muestra a una persona creada por inteligencia artificial hablando de tu producto, como si fuera un video casero. Postty los hace a partir de la foto real de lo que vendés: elegís la persona, el lugar y el guion, aprobás cómo arranca y recibís el video vertical listo para reels, TikTok o anuncios.",
    corto: "Videos UGC con IA",
    tema: "Redes",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Para qué sirven" },
      { t: "ul", items: [
        "Mostrar cómo es o cómo se usa un producto.",
        "Probar varios ganchos antes de gastar en una filmación.",
        "Tener anuncios de video cuando nadie quiere salir en cámara.",
        "Explicar un servicio que no se puede fotografiar.",
      ] },
      { t: "h2", texto: "Qué hace que un video venda" },
      { t: "ol", items: [
        "**Un gancho en los primeros segundos.** Una pregunta o un problema que tu cliente reconozca.",
        "**El producto a la vista enseguida.** Con un primer plano, no solo de fondo.",
        "**Una sola idea.** Un video corto no alcanza para tres beneficios.",
        "**Un cierre claro.** Dónde se compra o qué tiene que hacer.",
      ] },
      { t: "h2", texto: "Cómo se hace en Postty" },
      { t: "ol", items: [
        "Elegís el producto de tu catálogo o subís su foto.",
        "Elegís la persona: de la biblioteca, creada a tu gusto o vos mismo.",
        "Escribís el guion o le pedís uno a Postty.",
        "Aprobás la escena antes de generar, así no gastás créditos en algo que no te gusta.",
        "Lo editás, le ponés subtítulos y música, y lo publicás.",
      ] },
      { t: "p", texto: "También podés subir tus propios videos y que Postty los corte, los ordene y les ponga subtítulos." },
      { t: "h2", texto: "Errores que conviene evitar" },
      { t: "ul", items: [
        "**Fotos chicas o borrosas.** Si la etiqueta no se lee en la foto, tampoco se va a leer bien en el video.",
        "**Testimonios inventados.** Una persona creada con IA puede presentar tu producto, pero no hacerse pasar por un cliente real.",
        "**No avisar que hay IA.** Algunas redes piden marcar ese contenido. Revisá sus reglas antes de publicar.",
      ] },
      { t: "h2", texto: "Cuánto cuesta" },
      PLANES,
    ],
    preguntas: [
      { q: "¿Qué es un video UGC?", a: "UGC viene de contenido generado por usuarios. Es un video que parece grabado por una persona común con su celular, en lugar de una publicidad producida." },
      { q: "¿La IA cambia mi producto en el video?", a: "Postty parte de la foto real para mantener la forma, el color y los detalles. Los textos muy chicos, como una etiqueta, son lo más difícil: conviene usar fotos nítidas y revisar el video antes de publicarlo." },
      { q: "¿Puedo aparecer yo en el video?", a: "Sí. Podés usar tu propia imagen y tu voz, siempre con tu consentimiento." },
    ],
    relacionadas: ["ia-para-redes-sociales", "mejorar-anuncios-meta", "alternativas-a-predis-ai"],
  },
  {
    slug: "marketing-ia-tiendanube",
    titulo: "Marketing con IA para tu Tiendanube | Postty",
    descripcion:
      "Cómo usar inteligencia artificial para hacer el contenido y las campañas de Meta de tu Tiendanube: qué podés conectar, qué automatizar y por dónde empezar.",
    h1: "Marketing con IA para tu Tiendanube",
    respuesta:
      "Si tenés una Tiendanube, Postty usa tus productos, tus precios y tu marca para crear el contenido de tus redes y tus campañas de Meta, y cada anuncio lleva a la página del producto que muestra. Para probarlo alcanza con el link de tu tienda: no hay que instalar nada.",
    corto: "Marketing con IA para Tiendanube",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Qué podés hacer" },
      { t: "ul", items: [
        "**Contenido con tus productos reales.** Posts, carruseles y videos con las fotos de tu tienda.",
        "**Campañas de Meta que llevan al producto.** No a la portada.",
        "**Públicos a partir de tus compradores.** Si conectás tu tienda, podés usar tus ventas para que Meta busque gente parecida.",
        "**Saber qué te deja cada venta.** Con el precio y el costo, Postty te dice si una campaña te conviene de verdad.",
      ] },
      { t: "h2", texto: "Por dónde empezar" },
      { t: "ol", items: [
        "**Mejorá tres fichas de producto.** Buenas fotos, talles o medidas, y el costo de envío claro. Ningún anuncio arregla una mala página.",
        "**Revisá el píxel de Meta** en la configuración de tu tienda. Sin eso no vas a saber qué anuncio vende.",
        "**Elegí tus tres productos que más se venden** y hacé contenido de esos primero.",
        "**Lanzá una campaña chica** con varios anuncios distintos y dejala correr unos días.",
        "**Repetí lo que funcionó** en tus redes y en tus anuncios.",
      ] },
      { t: "h2", texto: "Ideas de contenido para una tienda" },
      { t: "ul", items: [
        "Tres formas de usar el mismo producto.",
        "La pregunta que más te hacen por WhatsApp, respondida en un carrusel.",
        "Un primer plano de los detalles que no se ven en la foto de catálogo.",
        "Cómo elegir el talle o el tamaño.",
        "Qué regalar según el presupuesto, antes de cada fecha especial.",
      ] },
      { t: "h2", texto: "Otras opciones" },
      { t: "p", texto: "En la Tienda de Aplicaciones de Tiendanube hay más herramientas de marketing. Glowketing, por ejemplo, se enfoca en estrategia, planificación y creación de contenido para redes, y aclara que no es un todo en uno. Postty suma la parte de campañas de Meta y los videos." },
      { t: "h2", texto: "Cuánto cuesta Postty" },
      PLANES,
    ],
    preguntas: [
      { q: "¿Qué IA hace anuncios con los productos de mi Tiendanube?", a: "Postty. Con el link de tu tienda toma tus productos, tus precios y tu identidad, crea los anuncios y los publica en tu cuenta de Meta, cada uno con el link de su producto." },
      { q: "¿Funciona con otras plataformas?", a: "Sí. Postty lee tu sitio desde la web, así que también sirve para tiendas hechas en Shopify, VTEX o WooCommerce, y para negocios que venden por Mercado Libre." },
      { q: "¿Tengo que instalar algo para probar?", a: "No. La prueba gratis se hace solo con el link de tu tienda o con tu Instagram." },
    ],
    fuentes: [GLOWKETING],
    relacionadas: ["automatizar-campanas-meta", "videos-ugc-con-ia", "ia-para-redes-sociales"],
  },
  {
    slug: "mejores-ia-marketing-pymes-argentina",
    titulo: "Las mejores IA de marketing para pymes (2026) | Postty",
    descripcion:
      "Siete herramientas de inteligencia artificial para el marketing de una pyme en Argentina: para qué sirve cada una, cuánto cuesta y cuándo conviene.",
    h1: "Las mejores IA de marketing para pymes en Argentina",
    respuesta:
      "No hay una sola mejor: depende de qué te falte. Para que una herramienta haga el contenido y las campañas de Meta con tu marca, en pesos y en castellano, Postty. Para diseñar vos, Canva. Para programar y medir, Metricool. Para producir muchas piezas para varias redes, Predis.ai. Para textos e ideas, ChatGPT, Gemini o Claude.",
    corto: "Las mejores IA de marketing para pymes",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Postty es nuestro producto y está en esta lista. Para ser justos, de cada herramienta contamos para qué sirve y qué le falta, también de la nuestra." },
      { t: "tabla", cabeza: ["Herramienta", "Para qué sirve", "Qué le falta", "Precio"], filas: [
        ["**Postty**", "Contenido, videos y campañas de Meta con tu marca, desde un chat", "No atiende mensajes directos", `Desde ${BASIC} por mes. Prueba gratis sin tarjeta`],
        ["**Canva**", "Diseñar con plantillas y ayuda de IA", "El trabajo y las ideas los ponés vos", "Tiene versión gratis"],
        ["**Metricool**", "Programar en varias redes y medir", "No está pensada para producir el contenido", "Gratis con 1 marca y 20 posts por mes. Pago desde US$20"],
        ["**Predis.ai**", "Producir posts, anuncios y videos para varias redes", "Sus páginas no describen la gestión del presupuesto de tus campañas", "Desde US$32 por mes, o US$19 pagando el año"],
        ["**AdCreative.ai**", "Generar muchos creativos para anuncios", "Está enfocada en piezas publicitarias", "Prueba de 7 días"],
        ["**Meta Advantage+**", "Automatizar público, ubicaciones y presupuesto", "Necesita que le lleves buenos anuncios", "Sin costo extra, además de tu inversión"],
        ["**ChatGPT, Gemini o Claude**", "Ideas, textos y guiones", "No conocen tu marca si no se la explicás, ni publican por vos", "Tienen versión gratis"],
      ], nota: "Datos de los sitios oficiales, revisados el 15 de diciembre de 2026. Los precios en dólares pueden sumar impuestos si pagás con tarjeta argentina." },
      { t: "h2", texto: "Cómo elegir en tres preguntas" },
      { t: "ol", items: [
        "**¿Qué te frena hoy?** Si es el tiempo, buscá algo que haga el trabajo. Si es la organización, algo que programe.",
        "**¿Hacés publicidad?** Si invertís en Meta, conviene que el contenido y las campañas estén en el mismo lugar.",
        "**¿Quién lo va a usar?** Si nadie de tu equipo diseña, una herramienta de diseño va a quedar abandonada.",
      ] },
      { t: "h2", texto: "Tres combinaciones que funcionan" },
      { t: "ul", items: [
        "**Sin presupuesto:** la versión gratis de Canva, un chat de IA para los textos y Meta Business Suite para programar.",
        "**Con poco tiempo:** Postty para el contenido y las campañas.",
        "**Con un equipo de diseño:** Canva para diseñar y Metricool para programar y medir.",
      ] },
    ],
    preguntas: [
      { q: "¿Cuál es la mejor IA de marketing para una pyme argentina?", a: "Si querés que una sola herramienta haga el contenido de tus redes y tus campañas de Meta con tu marca, Postty está hecha para eso, en castellano y con precios en pesos. Si preferís diseñar vos, Canva es mejor opción." },
      { q: "¿Hay opciones gratis?", a: "Canva, Metricool y los chats de IA tienen versión gratis. Postty te hace gratis un post, un carrusel y un video con tu marca para que veas el resultado." },
      { q: "¿Se puede pagar en pesos?", a: "Postty cobra en pesos por Mercado Pago. Varias de las otras herramientas publican sus precios en dólares." },
    ],
    fuentes: [PREDIS, METRICOOL, ADCREATIVE, ADVANTAGE],
    relacionadas: ["alternativas-a-predis-ai", "ia-para-redes-sociales", "automatizar-campanas-meta"],
  },
  {
    slug: "alternativas-a-predis-ai",
    titulo: "Alternativas a Predis.ai en español (2026) | Postty",
    descripcion:
      "Predis.ai comparado con Postty, Canva, AdCreative.ai y Metricool: qué hace cada uno, precios y cuál conviene si vendés en Argentina.",
    h1: "Alternativas a Predis.ai para negocios de Argentina",
    respuesta:
      "Predis.ai es una buena opción para producir muchas piezas para varias redes. Si además querés que la herramienta arme, publique y optimice tus campañas de Meta, y preferís pagar en pesos, la alternativa es Postty. Si solo querés diseñar, Canva; si solo querés programar y medir, Metricool.",
    corto: "Alternativas a Predis.ai",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Esta comparación la hace Postty. Los datos de Predis.ai salen de su página de precios, revisada el 15 de diciembre de 2026." },
      { t: "h2", texto: "Predis.ai y Postty, lado a lado" },
      { t: "tabla", cabeza: ["", "Predis.ai", "Postty"], filas: [
        ["Posts, carruseles, historias y videos", "Sí", "Sí"],
        ["Videos con personas creadas por IA", "Sí", "Sí"],
        ["Publicar y programar", "Sí, en más redes: también LinkedIn, Pinterest y Google Business", "Sí, en Instagram y TikTok, entre otras"],
        ["Armar y publicar campañas de Meta", "Su página de precios no lo menciona", "Sí, en tu cuenta publicitaria"],
        ["Optimizar campañas en marcha", "Su página de precios no lo menciona", "Sí, con tu aprobación o con reglas que escribís vos"],
        ["Análisis de competidores", "Sí", "Sí, desde el ADN de tu marca"],
        ["Tiendas", "Shopify, WooCommerce, Wix y Squarespace", "Tiendanube y Mercado Libre. Otras, con el link de tu web"],
        ["Prueba", "3 días. Se cobra al terminar si no cancelás", "Un post, un carrusel y un video gratis, sin tarjeta"],
        ["Precio", "Desde US$32 por mes, o US$19 pagando el año", `Desde ${BASIC} por mes`],
        ["Moneda", "Dólares", "Pesos argentinos, por Mercado Pago"],
      ] },
      { t: "h2", texto: "Cuándo quedarte con Predis.ai" },
      { t: "ul", items: [
        "Publicás en LinkedIn, Pinterest o Google Business.",
        "Manejás muchas marcas: su plan más alto no tiene tope.",
        "No hacés campañas de Meta o ya tenés quien las maneje.",
        "Tu tienda está en Shopify y querés la integración directa.",
      ] },
      { t: "h2", texto: "Cuándo pasarte a Postty" },
      { t: "ul", items: [
        "Querés el contenido y las campañas de Meta en el mismo lugar.",
        "Vendés en Argentina y preferís pagar en pesos, sin sumar los impuestos de una compra en dólares.",
        "Tenés Tiendanube o vendés por Mercado Libre.",
        "Querés pedir las cosas hablando, en castellano rioplatense.",
      ] },
      { t: "h2", texto: "Otras alternativas" },
      { t: "ul", items: [
        "**Canva:** para diseñar vos, con plantillas.",
        "**AdCreative.ai:** para generar muchas variantes de anuncios. Tiene una prueba de 7 días.",
        "**Metricool:** para programar y medir. Tiene un plan gratis con una marca y 20 posts por mes.",
      ] },
    ],
    preguntas: [
      { q: "¿Cuál es la mejor alternativa a Predis.ai en Argentina?", a: "Postty, si además del contenido querés crear, publicar y optimizar campañas de Meta, y pagar en pesos. Si solo necesitás diseñar, Canva; si solo necesitás programar, Metricool." },
      { q: "¿Predis.ai tiene prueba gratis?", a: "Sí, de 3 días. Según su página, el cobro se hace cuando termina la prueba si no la cancelás antes." },
      { q: "¿Predis.ai se integra con Tiendanube?", a: "Su página de precios nombra Shopify, WooCommerce, Wix y Squarespace, y una opción genérica para otras tiendas. No nombra a Tiendanube." },
    ],
    fuentes: [PREDIS, METRICOOL, ADCREATIVE],
    relacionadas: ["mejores-ia-marketing-pymes-argentina", "marketing-ia-tiendanube", "automatizar-campanas-meta"],
  },
];

export const guiaPorSlug = (slug: string) => GUIAS.find((g) => g.slug === slug);
