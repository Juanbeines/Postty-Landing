import { HOY, PLANES } from "./comun";
import { BASIC } from "./precios";
import type { Guia } from "./tipos";

/* Preguntas que nos faltaban según el mapa de palabras clave: fotos de
   producto, creativos, emprendedores, ecommerce y calendario. */

export const HUECOS: Guia[] = [
  {
    slug: "fotos-de-producto-con-ia",
    titulo: "Fotos de producto con IA: cómo hacerlas bien | Postty",
    descripcion:
      "Cómo hacer fotos de producto con IA desde una foto de celular: qué imagen usar, escenas para copiar según el rubro, qué revisar y cuándo contratar un fotógrafo.",
    h1: "Fotos de producto con IA: de tu celular a una imagen para vender",
    respuesta:
      "Para hacer fotos de producto con IA sacá una foto nítida con el celular y pedile a la herramienta una escena concreta, con el mismo producto. Sirve para redes y anuncios. Para la ficha de la tienda seguí usando la foto real. Postty hace las imágenes con IA a partir de tus productos, con tu logo y tus colores.",
    corto: "Fotos de producto con IA",
    tema: "Redes",
    actualizado: HOY,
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
    actualizado: HOY,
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
    actualizado: HOY,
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
      "Modelo de calendario de contenido para redes de cuatro semanas, listo para copiar, con qué publicar cada día, cómo armarlo con IA y cómo programar publicaciones.",
    h1: "Calendario de contenido para redes: modelo de 4 semanas",
    respuesta:
      "Un calendario de contenido simple tiene tres publicaciones por semana: una que enseña, una que muestra el producto y una que vende. Abajo hay un modelo de cuatro semanas para copiar. Con Postty lo pedís en el chat, te crea las piezas y programa las publicaciones en tus redes cuando las aprobás.",
    corto: "Calendario de contenido",
    tema: "Redes",
    actualizado: HOY,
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
];
