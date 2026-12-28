import { PLANES } from "./comun";
import { BASIC } from "./precios";
import type { Guia } from "./tipos";

const META_PAGOS = { texto: "Meta: opciones de pago aceptadas en Argentina", url: "https://www.facebook.com/business/help/780890815428084" };
const META_AGREGAR = { texto: "Meta: agregar un método de pago", url: "https://www.facebook.com/business/help/132073386867900" };
const META_LIMITE = { texto: "Meta: límites de pago de los anuncios", url: "https://www.facebook.com/business/help/776240779095515" };
const META_IVA = { texto: "Meta: IVA de Argentina", url: "https://www.facebook.com/business/help/261010294920208" };
const ARCA_5617 = { texto: "ARCA: Resolución General 5617/2024, percepción del 30%", url: "https://www.argentina.gob.ar/normativa/nacional/norma-407430/texto" };
const IG_APPLE = { texto: "Instagram: evitar el cargo por servicio de Apple", url: "https://help.instagram.com/898715828241123" };

const META_BIBLIOTECA = { texto: "Meta: Biblioteca de anuncios", url: "https://www.facebook.com/ads/library/" };
const META_ADS_MANAGER = { texto: "Meta: qué es el administrador de anuncios", url: "https://www.facebook.com/business/tools/ads-manager" };
const META_ADS_MANAGER_EMPEZAR = { texto: "Meta: cómo empezar con el administrador de anuncios", url: "https://www.facebook.com/business/tools/ads-manager/get-started" };
const META_SUITE = { texto: "Meta: qué es Meta Business Suite", url: "https://www.facebook.com/business/tools/meta-business-suite" };
const META_SUITE_EMPEZAR = { texto: "Meta: cómo empezar con Meta Business Suite", url: "https://www.facebook.com/business/tools/meta-business-suite/get-started" };
const META_OBJETIVOS = { texto: "Meta: objetivos publicitarios", url: "https://www.facebook.com/business/ads/ad-objectives" };
const META_BIBLIOTECA_AYUDA = { texto: "Meta: información sobre la biblioteca de anuncios", url: "https://www.facebook.com/business/help/2405092116183307" };

/* Preguntas que nos faltaban según el mapa de palabras clave: fotos de
   producto, creativos, emprendedores, ecommerce y calendario. */

export const HUECOS: Guia[] = [
  {
    slug: "como-pagar-publicidad-en-instagram",
    titulo: "Cómo pagar publicidad en Instagram en Argentina",
    descripcion:
      "Con qué se paga la publicidad en Instagram y Facebook desde Argentina, cómo cargar la tarjeta o Mercado Pago, qué impuestos se suman y cuándo te cobra Meta.",
    h1: "Cómo pagar publicidad en Instagram y Facebook desde Argentina",
    respuesta:
      "Podés pagar con tarjeta de crédito o débito, PayPal o, si tu cuenta publicitaria está en pesos, cargando saldo con Mercado Pago, Rapipago o Pago Fácil. Se configura en Facturación y pagos, dentro de Meta. A lo que gastás se le suma el IVA y, si pagás en pesos con tarjeta, puede sumarse una percepción del 30%.",
    corto: "Cómo pagar publicidad en Instagram",
    tema: "Publicidad",
    actualizado: "2026-12-18",
    bloques: [
      { t: "h2", texto: "Con qué podés pagar" },
      { t: "tabla", cabeza: ["Medio", "Cómo funciona", "Tené en cuenta"], filas: [
        ["Tarjeta de crédito o débito", "Visa, Mastercard o American Express. Meta te cobra solo, después de gastar", "Con la cuenta en pesos, la Visa tiene que ser emitida en Argentina"],
        ["Mercado Pago, Rapipago o Pago Fácil", "Cargás saldo antes y los anuncios lo van usando", "Solo con la cuenta en Argentina y en pesos, y si lo elegís la primera vez que la configurás"],
        ["PayPal", "Meta te cobra solo", "Solo en las monedas que PayPal acepta"],
      ], nota: "Según la ayuda de Meta para Argentina, revisada el 18 de diciembre de 2026." },
      { t: "h2", texto: "Cómo cargar la tarjeta, paso a paso" },
      { t: "ol", items: [
        "Entrá a **Facturación y pagos**, en Meta Business Suite o en el Administrador de anuncios.",
        "Tocá **Configuración de pago**, en el menú de la izquierda.",
        "Tocá **Agregar método de pago**, elegí cuál y después **Siguiente**.",
        "Completá los datos y seguí las instrucciones de la pantalla.",
      ] },
      { t: "p", texto: "Antes de empezar, revisá que la tarjeta esté habilitada para compras por internet y que tengas permiso de administrador en la cuenta publicitaria." },
      { t: "h2", texto: "Qué impuestos se suman" },
      { t: "ul", items: [
        "**IVA.** Lo cobra la tarjeta o el medio de pago, aparte de lo que te cobra Meta. La alícuota general es 21%.",
        "**Percepción del 30%.** Se aplica en la medida en que pagues en pesos un consumo que necesita comprar dólares. Es un pago a cuenta de Ganancias o Bienes Personales, no un costo definitivo para todos.",
        "**Ingresos Brutos.** Puede sumarse según la provincia.",
      ] },
      { t: "tabla", cabeza: ["Ejemplo", "Monto"], filas: [
        ["Gastaste en anuncios", "$100.000"],
        ["IVA (21%)", "$21.000"],
        ["Percepción (30%), si te corresponde", "$30.000"],
        ["Total en el resumen", "$151.000"],
      ], nota: "Es una cuenta de ejemplo, sin Ingresos Brutos. Mirá tu resumen y consultá con tu contador qué parte podés recuperar." },
      { t: "h2", texto: "Cuándo te cobra Meta" },
      { t: "p", texto: "Con tarjeta, Meta te cobra cada vez que llegás a tu **límite de pago**. Al principio es bajo y puede subir a medida que pagás bien. Por eso es normal ver varios cobros en un mismo mes, o uno cuando el anuncio ya terminó." },
      { t: "h2", texto: "Si promocionás desde un iPhone" },
      { t: "p", texto: "Cuando promocionás una publicación desde la app de Instagram en un iPhone, Apple se queda con un cargo por servicio del 30%. Para no pagarlo, Instagram recomienda promocionar desde instagram.com, en la computadora o en el navegador del celular." },
      { t: "h2", texto: "Si te rechaza el pago" },
      { t: "ul", items: [
        "Confirmá que la tarjeta tenga límite y esté habilitada para compras por internet.",
        "Revisá el número, el vencimiento y el código.",
        "Si tu cuenta está en pesos, probá con una Visa emitida en Argentina o con Mastercard.",
        "Llamá al banco: a veces frena el primer cobro por seguridad.",
        "Cargá un segundo medio de pago para que los anuncios no se frenen.",
      ] },
      { t: "h2", texto: "Con el pago listo, falta el anuncio" },
      { t: "p", texto: "Antes de poner plata, calculá [cuánto invertir](/cuanto-invertir-en-publicidad/). Postty AI crea los anuncios con tu marca, arma la campaña y la publica en tu cuenta de Meta cuando la aprobás. La inversión se la pagás siempre directo a Meta." },
    ],
    preguntas: [
      { q: "¿Se puede pagar publicidad en Instagram con Mercado Pago?", a: "Sí, cargando saldo por adelantado. Tu cuenta publicitaria tiene que estar en Argentina y en pesos, y hay que elegir un pago manual la primera vez que la configurás." },
      { q: "¿Se puede pagar con tarjeta de débito?", a: "Sí, si es Visa, Mastercard o American Express y está habilitada para compras por internet." },
      { q: "¿Por qué pago más de lo que dice el anuncio?", a: "Por los impuestos. Meta te muestra lo que gastaste en anuncios, y la tarjeta le suma el IVA y las percepciones que correspondan." },
      { q: "¿Puedo hacer publicidad en Instagram sin pagar?", a: "Publicar es gratis, pero para que un anuncio se muestre hay que pagarle a Meta. Lo que podés hacer sin gastar es publicar seguido, usar reels y pedirles a tus clientes que te etiqueten." },
      { q: "¿Postty cobra la publicidad?", a: "No. El plan de Postty cubre la creación y la gestión. Lo que invertís en anuncios lo cobra Meta en tu cuenta." },
    ],
    fuentes: [META_PAGOS, META_AGREGAR, META_LIMITE, META_IVA, ARCA_5617, IG_APPLE],
    relacionadas: ["cuanto-invertir-en-publicidad", "mejorar-anuncios-meta", "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram"],
  },
  {
    slug: "fotos-de-producto-con-ia",
    titulo: "Fotos de producto con IA: cómo hacerlas bien | Postty",
    descripcion:
      "Cómo hacer fotos de producto con IA desde una foto de celular: qué imagen usar, escenas por rubro, qué revisar y cuándo conviene contratar un fotógrafo.",
    h1: "Fotos de producto con IA: de tu celular a una imagen para vender",
    respuesta:
      "Para hacer fotos de producto con IA sacá una foto nítida con el celular y pedile a la herramienta una escena concreta, con el mismo producto. Sirve para redes y anuncios. Para la ficha de la tienda seguí usando la foto real. Postty hace las imágenes con IA a partir de tus productos, con tu logo y tus colores.",
    corto: "Fotos de producto con IA",
    tema: "Redes",
    actualizado: "2026-12-15",
    bloques: [
      { t: "h2", texto: "La foto de base, en cinco minutos" },
      { t: "ol", items: [
        "Al lado de una ventana, sin sol directo y sin flash.",
        "Fondo liso: una cartulina blanca alcanza.",
        "El producto entero y derecho, con la etiqueta a la vista.",
        "Una de frente, una de costado y una de cerca.",
        "Limpiá la lente y el producto. La IA copia las manchas.",
      ] },
      { t: "h2", texto: "Escenas para copiar, según lo que vendés" },
      { t: "tabla", cabeza: ["Producto", "Escena"], filas: [
        ["Cosmética", "*Sobre mármol húmedo, con luz de mañana y una hoja de eucalipto*"],
        ["Calzado", "*En una vereda, al atardecer, con la luz desde el costado*"],
        ["Alimentos", "*En una mesa de madera con la comida servida, luz cálida*"],
        ["Bijouterie", "*Sobre lino beige, con sombra suave y primer plano*"],
        ["Deco", "*En un living chico, real, con una planta y un libro*"],
        ["Tecnología", "*En un escritorio ordenado, fondo gris oscuro y un reflejo azul*"],
      ] },
      { t: "p", texto: "Pedí siempre *el mismo producto, sin cambiar forma, color ni etiqueta*." },
      { t: "h2", texto: "Para qué sirve cada foto" },
      { t: "tabla", cabeza: ["Uso", "¿Con IA?"], filas: [
        ["Ficha de la tienda online", "No como foto principal. El cliente tiene que ver lo que recibe"],
        ["Posts e historias", "Sí"],
        ["Anuncios", "Sí, si el producto es fiel"],
        ["Comida de tu local", "No: tiene que ser tu plato"],
        ["Propiedades", "No: tiene que ser la real"],
      ] },
      { t: "h2", texto: "Qué revisar" },
      { t: "ul", items: [
        "Cantidad de botones, cierres, patas o piezas.",
        "Letras de la etiqueta.",
        "Tamaño comparado con lo que hay alrededor.",
        "Sombras que van para el mismo lado.",
      ] },
      { t: "h2", texto: "Cuándo contratar un fotógrafo" },
      { t: "p", texto: "Para un catálogo completo, un lanzamiento o ropa con modelo. Después, esas fotos son la mejor base para que la IA haga el contenido de todo el año." },
      { t: "h2", texto: "Cómo se hace en Postty" },
      { t: "p", texto: "Elegís el producto de tu tienda o mandás la foto por el chat y pedís la escena. La imagen sale con tu marca, en el tamaño de cada red, y la podés corregir hablando. Cada imagen usa 4 créditos." },
    ],
    preguntas: [
      { q: "¿Qué IA hace fotos de producto?", a: "Postty, Photoroom y los generadores de imágenes como ChatGPT o Gemini. Postty agrega tu marca y publica la pieza." },
      { q: "¿Puedo usar fotos con IA en Mercado Libre o en mi tienda?", a: "Como foto principal usá la real y revisá las reglas de la plataforma. Las de IA dejalas para redes y anuncios." },
      { q: "¿Sirve una foto sacada con el celular?", a: "Sí, si es nítida y tiene buena luz." },
    ],
    relacionadas: ["crear-videos-con-ia-desde-una-foto", "crear-contenido-con-ia", "marketing-para-ecommerce-con-ia"],
  },
  {
    slug: "inteligencia-artificial-para-emprendedores",
    titulo: "Inteligencia artificial para emprendedores y pymes | Postty",
    descripcion:
      "Qué tareas de un emprendimiento conviene hacer con inteligencia artificial, qué herramienta usar en cada una, por dónde empezar y qué no delegar nunca.",
    h1: "Inteligencia artificial para emprendedores: por dónde empezar",
    respuesta:
      "Empezá por la tarea que más horas te lleva y menos te gusta. Para la mayoría de los emprendedores es el marketing: contenido, videos y anuncios. Ahí conviene una IA que conozca tu marca, como Postty. Para textos, cuentas y consultas, un chat como ChatGPT, Gemini o Claude. Sumá una por mes, no cinco juntas.",
    corto: "IA para emprendedores",
    tema: "Comparativas",
    actualizado: "2026-12-15",
    bloques: [
      { t: "h2", texto: "Qué tarea, con qué herramienta" },
      { t: "tabla", cabeza: ["Tarea", "Herramienta", "Ejemplo de pedido"], filas: [
        ["Contenido y anuncios", "Postty", "*Tres posts y una campaña para el Día del Padre*"],
        ["Mails y respuestas", "ChatGPT, Gemini, Claude", "*Contestale a este proveedor que necesito 10 días más*"],
        ["Cuentas y precios", "Un chat y una planilla", "*Costo $8.000, quiero ganar 40%. ¿A cuánto lo vendo?*"],
        ["Diseños sueltos", "Canva", "Un cartel para el local"],
        ["Leer un contrato", "Un chat, y después un abogado", "*Explicame esta cláusula en simple*"],
        ["Reuniones", "El resumen automático de tu videollamada", "Lista de pendientes"],
      ] },
      { t: "h2", texto: "Un plan de cuatro semanas" },
      { t: "ol", items: [
        "**Semana 1.** Anotá en qué se te van las horas. Elegí una sola tarea.",
        "**Semana 2.** Probá una herramienta gratis con un caso real.",
        "**Semana 3.** Guardá los pedidos que funcionaron, para repetirlos.",
        "**Semana 4.** Compará: ¿ahorraste tiempo? Si no, cambiá de herramienta o de tarea.",
      ] },
      { t: "h2", texto: "Qué no delegar" },
      { t: "ul", items: [
        "La decisión de precios y promociones.",
        "La respuesta a un cliente enojado.",
        "Datos fiscales o legales sin que los revise un profesional.",
        "Contraseñas, datos de tarjetas o datos personales de clientes: no los pegues en un chat.",
      ] },
      { t: "h2", texto: "Cuánto gastar" },
      { t: "p", texto: `Los chats tienen versión gratis y alcanza para empezar. Para marketing, Postty tiene una prueba gratis y planes desde ${BASIC} por mes. Antes de pagar, calculá cuántas horas te ahorra y cuánto vale tu hora.` },
      { t: "h2", texto: "Para una pyme con equipo" },
      { t: "p", texto: "Definí quién aprueba lo que hace la IA, qué información no se carga y dónde se guardan los pedidos que funcionan. Con eso escrito en una página evitás la mayoría de los problemas." },
    ],
    preguntas: [
      { q: "¿Qué inteligencia artificial sirve para un emprendimiento?", a: "Un chat general para textos y consultas, y una herramienta específica para lo que más tiempo te lleva. En marketing, Postty." },
      { q: "¿Se puede empezar gratis?", a: "Sí. ChatGPT, Gemini, Claude y Canva tienen versión gratis, y Postty tiene una prueba con tu marca, sin tarjeta." },
      { q: "¿Necesito saber de tecnología?", a: "No. Si podés explicarle una tarea a una persona por WhatsApp, se la podés pedir a una IA." },
    ],
    relacionadas: ["mejores-ia-marketing-pymes-argentina", "chatgpt-para-marketing", "marketing-para-ecommerce-con-ia"],
  },
  {
    slug: "marketing-para-ecommerce-con-ia",
    titulo: "Marketing para ecommerce con IA: guía completa | Postty",
    descripcion:
      "Marketing con IA para una tienda online en Argentina: qué hacer en redes, anuncios y Mercado Libre, en qué orden, con qué números y qué herramienta usar.",
    h1: "Marketing con IA para tu ecommerce o tienda online",
    respuesta:
      "El orden que funciona en un ecommerce es: página del producto, contenido, anuncios y recompra. La IA acelera los cuatro, pero no arregla un precio malo ni un envío caro. Postty lee los productos de tu Tiendanube, de Mercado Libre o de tu web y arma el contenido, los videos y las campañas de Meta de cada uno.",
    corto: "Marketing para ecommerce",
    tema: "Publicidad",
    actualizado: "2026-12-15",
    bloques: [
      { t: "h2", texto: "Primero, que la tienda convierta" },
      { t: "ul", items: [
        "Foto real, precio y cuotas a la vista.",
        "Costo y plazo de envío antes del último paso.",
        "Tabla de talles o medidas.",
        "Cómo se cambia un producto.",
        "Que cargue rápido en un celular con datos.",
      ] },
      { t: "p", texto: "Si de cada 100 visitas compra menos de una, arreglá esto antes de poner más plata en anuncios." },
      { t: "h2", texto: "Qué puede hacer la IA en cada etapa" },
      { t: "tabla", cabeza: ["Etapa", "Con IA", "Vos"], filas: [
        ["Página del producto", "Descripción y preguntas frecuentes", "Medidas y datos reales"],
        ["Contenido", "Posts, carruseles y videos por producto", "Aprobar"],
        ["Anuncios", "Creativos, campaña y lectura de resultados", "Presupuesto"],
        ["Recompra", "Ideas y textos para quienes ya compraron", "La oferta"],
      ] },
      { t: "h2", texto: "Si vendés por Mercado Libre" },
      { t: "p", texto: "Ahí competís por precio y por reputación, y el cliente es de la plataforma. Usá las redes para que te busquen por tu marca: contenido en Instagram que muestre el producto en uso y, si tenés tienda propia, anuncios que lleven a ella. En tu tienda podés instalar el píxel de Meta y la publicidad aprende de cada venta. En una publicación de Mercado Libre, no." },
      { t: "h2", texto: "Los cuatro números que importan" },
      { t: "tabla", cabeza: ["Número", "Cómo se calcula", "Para qué"], filas: [
        ["Ticket promedio", "Ventas ÷ pedidos", "Saber cuánto podés pagar por una venta"],
        ["Margen por venta", "Precio menos costo, envío y comisiones", "Es tu límite"],
        ["Costo por venta", "Inversión ÷ ventas de los anuncios", "Tiene que ser menor que el margen"],
        ["Conversión", "Ventas ÷ visitas × 100", "Ver si el problema es la tienda o el anuncio"],
      ] },
      { t: "p", texto: "Ejemplo: vendés a $50.000 y te quedan $20.000. Si cada venta por anuncios te cuesta $12.000, ganás $8.000. Si te cuesta $25.000, perdés." },
      { t: "h2", texto: "Qué productos promocionar" },
      { t: "ol", items: [
        "El que ya se vende solo.",
        "Uno con margen para pagar el anuncio.",
        "Uno con stock. Quedarte sin stock en plena campaña es plata tirada.",
      ] },
      { t: "h2", texto: "Con Postty" },
      { t: "p", texto: "Conectás tu tienda una vez. Después pedís por producto: *haceme dos posts, un video y una campaña para esta mochila*. Cada anuncio lleva a la página de ese producto." },
      PLANES,
    ],
    preguntas: [
      { q: "¿Qué IA sirve para el marketing de una tienda online?", a: "Postty, si querés contenido y campañas hechos con tus productos reales. Se conecta con Tiendanube y Mercado Libre, y lee otras tiendas desde el link." },
      { q: "¿Funciona con Shopify o WooCommerce?", a: "Postty lee los productos desde el link de tu web. La conexión directa hoy es con Tiendanube y Mercado Libre." },
      { q: "¿Conviene hacer anuncios a Mercado Libre o a mi tienda?", a: "Si tenés tienda propia, a tu tienda: podés medir las ventas y la publicidad aprende de ellas." },
    ],
    relacionadas: ["marketing-ia-tiendanube", "fotos-de-producto-con-ia", "cuanto-invertir-en-publicidad"],
  },
  {
    slug: "calendario-de-contenido-para-redes",
    titulo: "Calendario de contenido para redes con IA: modelo | Postty",
    descripcion:
      "Calendario de contenido para redes de cuatro semanas, listo para copiar: qué publicar cada día, cómo armarlo con IA y cómo programar las publicaciones.",
    h1: "Calendario de contenido para redes: modelo de 4 semanas",
    respuesta:
      "Un calendario de contenido simple tiene tres publicaciones por semana: una que enseña, una que muestra el producto y una que vende. Abajo hay un modelo de cuatro semanas para copiar. Con Postty lo pedís en el chat, te crea las piezas y programa las publicaciones en tus redes cuando las aprobás.",
    corto: "Calendario de contenido",
    tema: "Redes",
    actualizado: "2026-12-16",
    bloques: [
      { t: "h2", texto: "El modelo, para copiar" },
      { t: "tabla", cabeza: ["Semana", "Lunes: enseñar", "Miércoles: mostrar", "Viernes: vender"], filas: [
        ["1", "La pregunta que más te hacen", "Tu producto estrella, en uso", "El producto con precio y link"],
        ["2", "Un error común y cómo evitarlo", "Detrás de escena", "Una reseña real con el producto"],
        ["3", "Cómo elegir entre dos opciones", "Un video corto paso a paso", "Combo o promoción con fecha"],
        ["4", "Cómo cuidarlo para que dure", "Una clienta, un trabajo, un pedido", "Últimas unidades, si es verdad"],
      ], nota: "Sumá dos o tres historias por semana: una encuesta, un pedido que sale, un horario." },
      { t: "h2", texto: "Cómo adaptarlo en 20 minutos" },
      { t: "ol", items: [
        "Marcá las [fechas comerciales](/fechas-comerciales-argentina-2027/) del mes.",
        "Elegí un producto para cada viernes.",
        "Buscá en tu WhatsApp las cuatro dudas que más te repitieron: ahí tenés los lunes.",
        "Anotá qué fotos te faltan y sacalas todas el mismo día.",
      ] },
      { t: "h2", texto: "Qué horario elegir" },
      { t: "p", texto: "El mejor horario es el de tu gente. En Instagram, entrá a las estadísticas de tu cuenta y mirá cuándo están activos tus seguidores. Si recién empezás, probá mediodía y noche, y compará después de un mes." },
      { t: "h2", texto: "Cómo programar las publicaciones" },
      { t: "tabla", cabeza: ["Opción", "Conviene si…"], filas: [
        ["Meta Business Suite", "Ya tenés las piezas y usás Instagram y Facebook"],
        ["Metricool", "Ya tenés las piezas y usás varias redes"],
        ["Postty", "Necesitás que además te hagan las piezas"],
      ] },
      { t: "h2", texto: "Pedido para copiar en Postty" },
      { t: "p", texto: "*Armame el calendario de enero: tres publicaciones por semana. Los lunes un consejo, los miércoles un producto en uso y los viernes una oferta. Productos: [lista]. No uses descuentos que no te dije.*" },
      { t: "h2", texto: "Cómo saber si funciona" },
      { t: "p", texto: "A fin de mes mirá tres cosas: qué guardaron, qué te preguntaron y qué vendiste. Los me gusta van al final. Repetí el tema que trajo consultas." },
    ],
    preguntas: [
      { q: "¿Cuántas veces por semana hay que publicar?", a: "Tres publicaciones y algunas historias alcanzan para un negocio chico. Importa más sostenerlo que publicar todos los días." },
      { q: "¿Qué IA arma un calendario de contenido?", a: "ChatGPT te arma la lista de temas. Postty arma la lista, crea las piezas con tu marca y las programa." },
      { q: "¿Con cuánta anticipación lo armo?", a: "Dos semanas alcanzan para lo habitual. Para fechas fuertes, un mes." },
    ],
    relacionadas: ["ideas-de-contenido-para-instagram", "ia-para-redes-sociales", "fechas-comerciales-argentina-2027"],
  },
  {
    slug: "biblioteca-de-anuncios-de-meta",
    titulo: "Biblioteca de anuncios de Meta y Facebook: cómo usarla",
    descripcion:
      "Qué es la biblioteca de anuncios de Facebook e Instagram, cómo ver los anuncios de tu competencia desde Argentina, qué muestra y cómo sacarle ideas.",
    h1: "Biblioteca de anuncios de Meta (Facebook e Instagram): cómo ver los anuncios de tu competencia",
    respuesta:
      "La biblioteca de anuncios es una base pública y gratis de Meta con todos los anuncios activos de Facebook e Instagram. Entrás a facebook.com/ads/library, elegís Argentina, buscás una palabra o el nombre de una marca y ves sus anuncios, desde cuándo están en circulación y en qué plataformas salen. En Argentina no muestra cuánto gastan ni a quién le apuntan.",
    corto: "Biblioteca de anuncios de Meta",
    tema: "Publicidad",
    actualizado: "2026-12-23",
    bloques: [
      { t: "h2", texto: "Qué es" },
      { t: "p", texto: "Es la base de datos donde Meta publica **todos los anuncios activos** que se muestran en sus apps, y también el contenido de marca con etiqueta de colaboración pagada. Cualquier persona puede verla y buscar en ella. Para descargar los resultados hay que iniciar sesión en Facebook." },
      { t: "h2", texto: "Cómo buscar los anuncios de otra marca, paso a paso" },
      { t: "ol", items: [
        "Entrá a [facebook.com/ads/library](https://www.facebook.com/ads/library/).",
        "Arriba a la izquierda elegí el país: **Argentina**.",
        "En el tipo de anuncio dejá **Todos los anuncios**.",
        "Escribí una palabra (por ejemplo, *zapatillas*) o el nombre de la página de la marca.",
        "Tocá **Filtros** para elegir idioma, anunciante, plataforma, tipo de contenido (imagen o video), si está activo y un rango de fechas.",
        "En **Ordenar por** elegí *Impresiones: de más a menos* o *Más recientes*.",
        "Tocá **Ver detalles del anuncio** para ver el texto completo, el link y sus otras versiones.",
      ] },
      { t: "h2", texto: "Qué te muestra y qué no" },
      { t: "tabla", cabeza: ["Dato", "¿Lo ves en Argentina?"], filas: [
        ["El anuncio: imagen o video, texto, título y botón", "Sí"],
        ["Desde qué fecha está en circulación", "Sí"],
        ["En qué plataformas sale (Facebook, Instagram y otras)", "Sí"],
        ["Si tiene varias versiones", "Sí"],
        ["A qué página o link manda", "Sí"],
        ["Cuánto gasta", "No, salvo los anuncios de política o temas sociales"],
        ["A qué público le apunta", "No, salvo los de política y los que se ven en la Unión Europea, el Reino Unido o Brasil"],
      ], nota: "Revisado en la biblioteca y en la ayuda de Meta el 23 de diciembre de 2026." },
      { t: "h2", texto: "Cómo sacarle ideas" },
      { t: "ul", items: [
        "**Mirá los que llevan semanas activos.** Nadie paga mucho tiempo un anuncio que no le vende: es una señal, no una garantía.",
        "**Contá las versiones.** Una marca que prueba seis versiones del mismo anuncio está buscando cuál funciona: mirá qué cambia entre una y otra.",
        "**Anotá los ganchos.** La primera frase y la primera imagen son lo que más se repite en los que duran.",
        "**Fijate el botón y el destino.** Si mandan a WhatsApp, a la tienda o a un formulario te dice cómo venden.",
        "**Buscá por palabra, no solo por marca.** Así aparecen competidores que no conocías.",
      ] },
      { t: "nota", texto: "Usala para entender qué funciona en tu rubro, no para copiar. Las fotos, los textos y las marcas de otros tienen dueño." },
      { t: "h2", texto: "Con las ideas listas, falta tu anuncio" },
      { t: "p", texto: "Cuando sepas qué te gusta, contale a Postty AI qué querés mostrar. Crea los anuncios con tu logo, tus colores y tus productos, arma la campaña y la publica en tu cuenta de Meta cuando la aprobás. Después te dice cuáles andan y cuáles conviene cambiar. Si recién empezás, mirá antes [cuánto invertir](/cuanto-invertir-en-publicidad/)." },
    ],
    preguntas: [
      { q: "¿Cómo entro a la biblioteca de anuncios de Facebook?", a: "Desde facebook.com/ads/library, en el navegador de la computadora o del celular. No hace falta tener cuenta publicitaria ni iniciar sesión para buscar." },
      { q: "¿La biblioteca de anuncios es gratis?", a: "Sí. Cualquier persona puede buscar sin pagar. Para descargar resultados hay que iniciar sesión en Facebook." },
      { q: "¿Se puede ver cuánto gasta mi competencia en anuncios?", a: "En Argentina, no. Meta muestra el gasto solo en anuncios de política o temas sociales." },
      { q: "¿Se ven los anuncios de Instagram?", a: "Sí. La biblioteca tiene los anuncios activos de Facebook, Instagram y las otras apps de Meta, y en cada uno dice en qué plataformas sale." },
      { q: "¿Se ven los anuncios que ya terminaron?", a: "Meta asegura que estén los activos. Los de política y temas sociales se guardan aunque terminen, así que para ver qué funcionó antes conviene mirar seguido." },
      { q: "¿Mi competencia puede ver mis anuncios?", a: "Sí. Todos los anuncios activos son públicos en la biblioteca, también los tuyos." },
    ],
    fuentes: [META_BIBLIOTECA, META_BIBLIOTECA_AYUDA],
    relacionadas: ["mejorar-anuncios-meta", "cuanto-invertir-en-publicidad", "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram"],
  },
  {
    slug: "administrador-de-anuncios-de-meta",
    titulo: "Administrador de anuncios y Meta Business Suite: guía",
    descripcion:
      "Qué es el administrador de anuncios de Meta, en qué se diferencia de Meta Business Suite, cuál te conviene y cómo empezar a publicitar desde Argentina.",
    h1: "Administrador de anuncios de Meta y Meta Business Suite: qué es cada uno y cuál usar",
    respuesta:
      "El administrador de anuncios es la herramienta de Meta para crear, publicar y medir campañas en Facebook, Instagram y Messenger. Meta Business Suite es el lugar para manejar el día a día de tu empresa: publicaciones, historias, mensajes y estadísticas, y también anuncios simples. Los dos son gratis: solo pagás lo que invertís en anuncios.",
    corto: "Administrador de anuncios y Business Suite",
    tema: "Publicidad",
    actualizado: "2026-12-28",
    bloques: [
      { t: "h2", texto: "Qué es el administrador de anuncios" },
      { t: "p", texto: "Según Meta, es **el punto de partida para poner en circulación tus anuncios** en Facebook, Instagram, Messenger y Audience Network. Ahí creás los anuncios, decidís cuándo y dónde salen y seguís cómo rinden contra el objetivo de la campaña. Se usa desde la computadora o desde su app para iOS y Android." },
      { t: "h2", texto: "Qué es Meta Business Suite" },
      { t: "p", texto: "Es la herramienta de Meta para **administrar toda la actividad de tu empresa** en Facebook, Messenger e Instagram en un solo lugar: ver notificaciones, responder mensajes, crear o programar publicaciones, historias y anuncios, y mirar estadísticas. Se abre en [business.facebook.com](https://business.facebook.com/) o desde su app." },
      { t: "h2", texto: "Cuál usar para cada cosa" },
      { t: "tabla", cabeza: ["Quiero…", "Administrador de anuncios", "Meta Business Suite"], filas: [
        ["Programar posts e historias de Instagram y Facebook", "No", "Sí"],
        ["Responder mensajes de clientes", "No", "Sí, desde la bandeja de entrada"],
        ["Ver estadísticas de mi página y mi Instagram", "No", "Sí"],
        ["Crear una campaña eligiendo objetivo, público, presupuesto y ubicaciones", "Sí, es su función", "Puede crear anuncios"],
        ["Seguir el rendimiento de cada campaña y anuncio", "Sí", "Muestra estadísticas"],
      ], nota: "Armado con las páginas oficiales de Meta, revisadas el 28 de diciembre de 2026. Meta cambia sus herramientas seguido." },
      { t: "p", texto: "En pocas palabras: **Business Suite para lo orgánico y el día a día, el administrador de anuncios para la publicidad en serio.** Muchos negocios usan los dos." },
      { t: "h2", texto: "Cómo empezar con el administrador de anuncios" },
      { t: "ol", items: [
        "Tené una **página de Facebook de tu empresa**. Según Meta, al crearla ya tenés una cuenta del administrador de anuncios.",
        "Revisá la configuración de tu **cuenta publicitaria**: nombre, país y moneda.",
        "Cargá un **método de pago**. Si es tu primera vez, mirá [cómo pagar la publicidad desde Argentina](/como-pagar-publicidad-en-instagram/).",
        "Creá tu primera campaña y elegí el **objetivo**: vender más, llevar gente a tu sitio web o conseguir contactos, entre otros.",
        "Definí el presupuesto. Para saber cuánto poner, mirá [cuánto invertir en publicidad](/cuanto-invertir-en-publicidad/).",
      ] },
      { t: "h2", texto: "Cómo empezar con Meta Business Suite" },
      { t: "ol", items: [
        "Tené una página de Facebook de tu empresa.",
        "Entrá a [business.facebook.com](https://business.facebook.com/) desde la computadora o bajá la app.",
        "Conectá tu página de Facebook y tu cuenta de Instagram para manejar las dos desde ahí.",
      ] },
      { t: "h2", texto: "Si el administrador de anuncios te resulta complicado" },
      { t: "p", texto: "Es potente, pero tiene muchas pantallas y decisiones: objetivo, público, ubicaciones, presupuesto, piezas y textos. Si no tenés tiempo de aprenderlo, Postty AI arma la campaña por vos: crea los anuncios con tu marca y tus productos, la publica en tu propia cuenta de Meta cuando la aprobás, y después te dice qué pausar y qué escalar. Todo queda visible en tu administrador de anuncios. Antes de arrancar, podés mirar qué hace tu competencia en la [biblioteca de anuncios](/biblioteca-de-anuncios-de-meta/)." },
    ],
    preguntas: [
      { q: "¿Cómo entro al administrador de anuncios de Facebook?", a: "Desde adsmanager.facebook.com o desde Meta Business Suite, con tu cuenta de Facebook. También tiene app para iOS y Android." },
      { q: "¿El administrador de anuncios es gratis?", a: "Sí. Usarlo no cuesta nada: solo pagás lo que invertís en los anuncios." },
      { q: "¿Qué diferencia hay entre Meta Business Suite y el administrador de anuncios?", a: "Business Suite es para el día a día: publicar, programar, responder mensajes y ver estadísticas. El administrador de anuncios es para crear y medir campañas con todo el detalle." },
      { q: "¿Necesito una página de Facebook para hacer anuncios en Instagram?", a: "Según Meta, para empezar con el administrador de anuncios tenés que tener una página comercial de Facebook. Después conectás tu Instagram." },
      { q: "¿Puedo programar publicaciones de Instagram gratis?", a: "Sí, con Meta Business Suite podés crear y programar publicaciones e historias de Facebook e Instagram sin pagar." },
    ],
    fuentes: [META_ADS_MANAGER, META_ADS_MANAGER_EMPEZAR, META_SUITE, META_SUITE_EMPEZAR, META_OBJETIVOS],
    relacionadas: ["biblioteca-de-anuncios-de-meta", "como-pagar-publicidad-en-instagram", "ia-que-crea-y-publica-anuncios-de-facebook-e-instagram"],
  },
];
