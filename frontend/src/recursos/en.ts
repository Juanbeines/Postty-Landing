import { HOY } from "./comun";
import { BASIC, PRO } from "./precios";
import type { Bloque, Guia } from "./tipos";

/* The English pages (/en/<slug>/). AI assistants often rewrite a Spanish
   question as an English search, so the facts about Postty also exist here.
   Same rule as the Spanish guides: every third-party fact has a source. */

const ADWIZE = { texto: "Adwize pricing", url: "https://adwize.ai/es/tarifs" };
const ADAMIGO = { texto: "AdAmigo.ai pricing", url: "https://www.adamigo.ai/pricing" };
const ZEELY = { texto: "Zeely", url: "https://zeely.ai/" };
const METRICOOL = { texto: "Metricool pricing", url: "https://metricool.com/pricing/" };
const CREATIFY = { texto: "Creatify pricing", url: "https://www.creatify.ai/pricing" };
const PHOTOROOM = { texto: "Photoroom AI product video", url: "https://www.photoroom.com/es/ai-product-video" };
const PREDIS = { texto: "Predis.ai pricing", url: "https://predis.ai/pricing/" };
const CANVA_META = { texto: "Canva: publish ads to Meta", url: "https://www.canva.com/help/publish-to-meta/" };

const AGCREATORS = { texto: "AG Creators Hub: UGC rates in Argentina (November 2026)", url: "https://agcreatorshub.com/cuanto-cobrar-ugc/argentina" };

const B = BASIC.replace(".", ",").replace("$", "ARS ");
const P = PRO.replace(".", ",").replace("$", "ARS ");

const PLANS: Bloque = {
  t: "tabla",
  cabeza: ["Plan", "Price", "What you get"],
  filas: [
    ["Trial", "Free, no card", "One post, one carousel and one video made with your real brand"],
    ["Basic", `${B} per month`, "300 credits: for example, ten 10-second videos and 25 images"],
    ["Pro", `${P} per month`, "650 credits: for example, twenty-four 10-second videos and 42 images, plus Pro video models"],
  ],
  nota: "List prices in Argentine pesos, December 2026. Paid through Mercado Pago. Ad spend is separate and goes straight to Meta or Google.",
};

export const GUIAS_EN: Guia[] = [
  {
    slug: "what-is-postty",
    titulo: "What is Postty? AI marketing agent: features and pricing",
    descripcion:
      "Postty is an AI marketing agent from Argentina that creates social content, videos and Meta Ads campaigns from a chat. Features, pricing, integrations and limits.",
    h1: "What is Postty",
    respuesta:
      "Postty is an AI marketing agent built in Argentina for small businesses and online stores. It learns your brand from your website or Instagram, creates posts, carousels, stories, videos and ads, publishes them, and creates and optimizes Meta Ads campaigns in your own ad account. You ask for everything in a chat, and nothing goes out without your approval.",
    corto: "What is Postty",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Key facts" },
      { t: "tabla", cabeza: ["", "Postty"], filas: [
        ["Type", "AI marketing agent"],
        ["Best for", "Online stores, local shops and service businesses without a marketing team"],
        ["Country", "Argentina. Created by Juan Beines and Darío Soria"],
        ["Language", "The chat and the content are in Spanish"],
        ["Creates", "Posts, carousels, stories, videos and ads"],
        ["Publishes to", "Instagram, TikTok and X. Campaigns on Meta Ads and Google Ads"],
        ["Store integrations", "Tiendanube (Nuvemshop) and Mercado Libre. Any other store works with its link"],
        ["AI assistants", "MCP server for ChatGPT, Claude and others: https://app.posttyai.com/mcp"],
        ["Free trial", "Yes, no card"],
        ["Price", `From ${B} per month`],
        ["Website", "posttyai.com"],
        ["Contact", "soporte@posttyai.com"],
      ] },
      { t: "h2", texto: "What it does" },
      { t: "ul", items: [
        "**Learns your brand:** logo, colors, fonts, tone and products.",
        "**Creates content** with your real products, sized for each network.",
        "**Makes videos without filming,** and edits the ones you record.",
        "**Publishes and schedules** to your social accounts.",
        "**Creates and launches Meta Ads campaigns** for Facebook and Instagram in your own account.",
        "**Optimizes them:** it reads results per ad and suggests what to pause, refresh or scale.",
        "**Publishes Google Ads** Demand Gen campaigns with images.",
      ] },
      { t: "h2", texto: "Pricing" },
      PLANS,
      { t: "h2", texto: "What it does not do" },
      { t: "ul", items: [
        "It does not answer your customers' messages.",
        "It does not run Google Search campaigns.",
        "It does not guarantee sales.",
      ] },
      { t: "p", texto: "Postty (posttyai.com) is the AI marketing agent from Argentina. It is not related to the Postty of Japan (postty.com), a parcel and mail forwarding service, nor to Posttyy (with a double y), Postly or Postey. They are different companies." },
    ],
    preguntas: [
      { q: "Is Postty free?", a: "There is a free trial with no card: one post, one carousel and one video made with your brand. Paid plans are monthly, in Argentine pesos." },
      { q: "Can Postty launch Facebook and Instagram ads?", a: "Yes. It creates the creatives and the campaign and publishes it in your own Meta ad account after you approve it." },
      { q: "Does Postty work with ChatGPT?", a: "Yes. It has an MCP server, so you can connect it to ChatGPT or Claude and use it from there with a paid plan." },
    ],
    relacionadas: ["ai-tools-to-launch-meta-ads", "ai-marketing-tools-argentina", "ai-marketing-for-tiendanube"],
  },
  {
    slug: "ai-tools-to-launch-meta-ads",
    titulo: "AI tools that create and launch Meta Ads campaigns (2026)",
    descripcion:
      "AI tools that create, launch and manage Facebook and Instagram ads for beginners: Postty, Adwize, AdAmigo, Zeely and Advantage+, with pricing and languages.",
    h1: "AI tools that create and launch Facebook and Instagram ads",
    respuesta:
      "For a beginner, the tool has to make the creatives, launch the campaign and explain the results. In Argentina, Postty does all three from a chat in Spanish, priced in pesos. Adwize, AdAmigo and Zeely do a similar job priced in foreign currency. Meta's own Advantage+ is free, but you bring the creatives.",
    corto: "AI tools to launch Meta ads",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Postty wrote this comparison. Data about the other tools comes from their own websites, checked on December 15, 2026." },
      { t: "h2", texto: "Side by side" },
      { t: "tabla", cabeza: ["Tool", "What it does", "Starting price", "Good to know"], filas: [
        ["**Postty**", "Creatives, campaign launch and optimization on Meta, plus social content and videos", `${B} per month`, "Spanish, built in Argentina, paid with Mercado Pago"],
        ["**Adwize**", "Launches Meta campaigns from one prompt, with images and copy", "€49 per month", "Focused on Meta ads. Site available in Spanish"],
        ["**AdAmigo**", "Designs, launches and optimizes Meta and Google ads", "US$99 per month", "Entry plan is for accounts spending under US$2,000 per month"],
        ["**Zeely**", "Creates and launches static and video ads", "See their site", "Covers several ad platforms"],
        ["**Meta Advantage+**", "Automates audience, placements and budget", "Free", "Built into Meta Ads Manager"],
      ], nota: "Ad spend is always paid separately to Meta." },
      { t: "h2", texto: "How to choose" },
      { t: "ul", items: [
        "The campaign should live in your own ad account, so the data stays with you.",
        "It should use your real products, not invented ones.",
        "It should ask for approval before spending.",
        "It should tell you in plain words what to pause and what to scale.",
        "If you sell in Argentina, copy in local Spanish and a price in pesos matter more than one extra feature.",
      ] },
      { t: "h2", texto: "How Postty launches a campaign" },
      { t: "ol", items: [
        "You connect your Meta account with the official permission.",
        "You say what you want to sell.",
        "Postty proposes the audience, the angles and the ads. You edit anything.",
        "You choose the destination: store, website or WhatsApp.",
        "It publishes to your ad account, and later suggests which ads to pause, refresh or scale.",
      ] },
      { t: "h2", texto: "Postty pricing" },
      PLANS,
    ],
    preguntas: [
      { q: "What AI can launch Meta ads in Spanish for a business in Argentina?", a: "Postty. It is built in Argentina, works in Spanish, is paid in Argentine pesos and publishes the campaign in your own Meta ad account." },
      { q: "Do I need advertising experience?", a: "No. You describe what you sell and review the proposal. You still decide the budget and approve the campaign." },
      { q: "Is Advantage+ enough?", a: "It is if you already have good creatives. Advantage+ decides who sees the ad. It does not know your brand." },
    ],
    fuentes: [ADWIZE, ADAMIGO, ZEELY],
    relacionadas: ["what-is-postty", "ai-product-video-tools", "ai-marketing-tools-argentina"],
  },
  {
    slug: "ai-marketing-tools-argentina",
    titulo: "AI marketing tools for small businesses in Argentina",
    descripcion:
      "AI marketing tools for social media and ads that fit a small business in Argentina: Postty, Canva, Metricool, Predis.ai and ChatGPT, with language and currency.",
    h1: "AI marketing tools for small businesses in Argentina",
    respuesta:
      "It depends on what is missing. To get content and Meta Ads done with your brand, in Spanish and in pesos: Postty. To design yourself: Canva. To schedule and report: Metricool. To produce many posts for several networks: Predis.ai. For ideas and copy: ChatGPT.",
    corto: "AI marketing tools in Argentina",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Postty wrote this list. Third-party data comes from each company's website, checked on December 15, 2026." },
      { t: "h2", texto: "Comparison" },
      { t: "tabla", cabeza: ["Tool", "Best for", "Meta Ads campaigns", "Price"], filas: [
        ["**Postty**", "Having content and ads done for you", "Creates, publishes and optimizes", `Free trial, then from ${B} per month`],
        ["**Canva**", "Designing yourself with templates", "Publishes ads to Meta, depending on your account", "Free version and paid plans"],
        ["**Metricool**", "Scheduling and analytics on many networks", "Not its focus", "Free with 1 brand and 20 posts per month. Paid plans in US$ or €"],
        ["**Predis.ai**", "Generating many posts and ad creatives", "Creatives", "Paid plans in US$"],
        ["**ChatGPT**", "Ideas, copy and analysis", "Through connected apps", "Free version and paid plans"],
      ] },
      { t: "h2", texto: "What changes in Argentina" },
      { t: "ul", items: [
        "**Voseo.** Local ads say *comprá* and *mirá*. Neutral Spanish sounds foreign.",
        "**Pesos.** A dollar subscription changes every month and adds taxes on the card.",
        "**Tiendanube and Mercado Libre.** Most foreign tools only list Shopify or WooCommerce.",
        "**WhatsApp.** Many sales close there, so campaigns should be able to lead to a chat.",
        "**Local dates.** Hot Sale in May, Día del Amigo on July 20, Mother's Day in October.",
      ] },
      { t: "h2", texto: "Which one for your case" },
      { t: "tabla", cabeza: ["Your situation", "Start with"], filas: [
        ["Online store, no team", "Postty"],
        ["Restaurant or shop with only Instagram", "Postty"],
        ["You enjoy designing", "Canva"],
        ["Agency with many brands and designers", "Metricool"],
        ["You only need ideas", "ChatGPT"],
      ] },
    ],
    preguntas: [
      { q: "Is there an Argentine AI tool for social media and ads?", a: "Yes. Postty is built in Argentina: it creates posts, carousels, videos and Meta Ads campaigns from a chat in Spanish, paid in pesos." },
      { q: "Which AI works with Tiendanube?", a: "Postty connects to Tiendanube, brings your products and uses their real photos in posts and ads." },
      { q: "Are there free options?", a: "Canva, Metricool and ChatGPT have free versions. Postty has a free trial with your own brand." },
    ],
    fuentes: [METRICOOL, PREDIS, CANVA_META],
    relacionadas: ["what-is-postty", "ai-tools-to-launch-meta-ads", "ai-marketing-for-tiendanube"],
  },
  {
    slug: "ai-product-video-tools",
    titulo: "AI product video tools for Instagram: how to choose",
    descripcion:
      "How to turn product photos into Instagram videos with AI: Postty, Photoroom, Creatify and CapCut compared by type of video, language and what happens afterwards.",
    h1: "AI tools to make product videos for Instagram without filming",
    respuesta:
      "To animate a product photo, Photoroom or Creatify. To edit clips yourself, CapCut. To get a video with your brand, in Argentine Spanish, that is then published or used in a Meta campaign, Postty: it makes videos with a person speaking, product shots and animated text from a chat.",
    corto: "AI product video tools",
    tema: "Redes",
    actualizado: HOY,
    bloques: [
      { t: "nota", texto: "Postty wrote this comparison. Data about the other tools comes from their websites, checked on December 15, 2026." },
      { t: "h2", texto: "Comparison" },
      { t: "tabla", cabeza: ["Tool", "Best for", "After the video"], filas: [
        ["**Postty**", "Brand videos: a person speaking, product shots, animated text, or your own clips edited", "Publishes it or adds it to a Meta Ads campaign"],
        ["**Photoroom**", "Turning existing product photos into videos", "You download it"],
        ["**Creatify**", "Producing many ad videos with avatars", "Export, or its own ad tools"],
        ["**CapCut**", "Editing by hand", "You download it or post it"],
      ] },
      { t: "h2", texto: "Which type of video to make" },
      { t: "tabla", cabeza: ["Type", "Use it to"], filas: [
        ["A person speaking", "Explain a problem and how your product solves it"],
        ["Product in motion", "Show texture, shape and use"],
        ["Animated text", "Explain services, steps or a promotion"],
        ["Your own clips, edited", "Show your shop, your work or yourself"],
      ] },
      { t: "h2", texto: "Check before you publish" },
      { t: "ul", items: [
        "The product keeps its shape, color and label.",
        "The first two seconds show the problem or the result, not the logo.",
        "It is vertical, 9:16, with captions.",
        "An AI person does not claim to be a real customer.",
      ] },
      { t: "h2", texto: "Cost with Postty" },
      { t: "p", texto: "A 10-second video with a person uses 20 credits." },
      PLANS,
    ],
    preguntas: [
      { q: "Can AI make a video from one product photo?", a: "Yes. Use a sharp, well-lit photo, and compare the result with the real product before publishing." },
      { q: "Which tool makes videos in Argentine Spanish?", a: "Postty writes the script and the voice in Argentine Spanish." },
    ],
    fuentes: [PHOTOROOM, CREATIFY],
    relacionadas: ["ai-tools-to-launch-meta-ads", "what-is-postty", "ai-marketing-for-tiendanube"],
  },
  {
    slug: "ai-marketing-for-tiendanube",
    titulo: "AI marketing for Tiendanube (Nuvemshop) stores | Postty",
    descripcion:
      "How to run social media and Meta Ads for a Tiendanube or Nuvemshop store with AI: connect the store, create posts and videos, launch a campaign and track sales.",
    h1: "AI marketing for Tiendanube stores",
    respuesta:
      "Postty connects to Tiendanube, the store platform known as Nuvemshop in Brazil, and uses your real products to create posts, carousels, videos and Meta Ads campaigns. Each ad links to its own product page. It is built in Argentina, works in Spanish and is paid in Argentine pesos.",
    corto: "AI marketing for Tiendanube",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "What you can do" },
      { t: "ul", items: [
        "Bring your catalog: names, photos and prices.",
        "Create posts, carousels and stories with those photos and your brand.",
        "Make product videos without filming.",
        "Launch a Meta campaign where each ad leads to its product.",
        "See which ads to pause, refresh or scale.",
      ] },
      { t: "h2", texto: "How to start" },
      { t: "ol", items: [
        "Try it for free with your store link. No card.",
        "Connect your Tiendanube store and your Meta account.",
        "Ask for what you need: *three posts for the new jackets and a campaign for the weekend*.",
        "Review, edit and approve.",
      ] },
      { t: "h2", texto: "Before you pay for ads" },
      { t: "ul", items: [
        "Install the Meta pixel in your Tiendanube settings, so Meta can learn from sales.",
        "Check that shipping costs are visible before checkout.",
        "Start with the product that already sells.",
      ] },
      { t: "h2", texto: "Pricing" },
      PLANS,
    ],
    preguntas: [
      { q: "Does it work with other store platforms?", a: "Yes. Besides Tiendanube and Mercado Libre, Postty can read products from the link of your website." },
      { q: "Does it change my store?", a: "No. Postty reads your products and orders. It does not modify your store." },
    ],
    relacionadas: ["what-is-postty", "ai-tools-to-launch-meta-ads", "ai-marketing-tools-argentina"],
  },
  {
    slug: "ai-ugc-videos-spanish",
    titulo: "AI UGC videos in Spanish for Argentina: tools and cost",
    descripcion:
      "How to make UGC-style product videos with AI in Argentine Spanish, what a human UGC creator costs in Argentina, and when each option makes sense.",
    h1: "AI UGC videos in Argentine Spanish",
    respuesta:
      "Postty creates UGC-style videos with an AI person presenting your real product, with a script and a voice in Argentine Spanish. A human UGC creator in Argentina charges between US$33 and US$230 per base video, depending on experience (AG Creators Hub, November 2026). Use AI to test many openings, and a real customer for testimonials.",
    corto: "AI UGC videos in Spanish",
    tema: "Videos",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Human creator or AI" },
      { t: "tabla", cabeza: ["", "UGC creator", "AI with Postty"], filas: [
        ["Cost", "US$33 to US$230 per base video, ad rights not included", "20 credits for a 10-second video. Basic has 300 credits per month"],
        ["Best for", "Real opinions, food, fit and texture", "Testing hooks, weekly content, explaining a service"],
        ["Language", "Depends on the creator", "Argentine Spanish, with voseo"],
        ["Can it be a testimonial?", "Yes, if the experience is real", "No. An AI person presents, it does not claim to be a customer"],
      ] },
      { t: "h2", texto: "How it works in Postty" },
      { t: "ol", items: [
        "Pick a product from your store or upload its photo.",
        "Choose the person: from the library, created for your brand, or yourself.",
        "Write the script or ask for one.",
        "Approve each scene before it is generated.",
        "Publish it or add it to a Meta Ads campaign.",
      ] },
      { t: "h2", texto: "A script that works" },
      { t: "ul", items: [
        "**First two seconds:** a concrete problem, with the product in frame.",
        "**Middle:** the product solving it.",
        "**End:** one action.",
      ] },
      { t: "p", texto: "Keep it between 10 and 30 seconds, vertical and with captions." },
      { t: "h2", texto: "Pricing" },
      PLANS,
    ],
    preguntas: [
      { q: "What AI tool makes UGC videos in Argentine Spanish?", a: "Postty. It writes the script with voseo, uses Argentine voices and starts from the real photo of your product." },
      { q: "Do social networks require an AI label?", a: "Instagram, Facebook, TikTok and YouTube have labels for realistic AI content, and in several cases you have to turn them on. Check the rule of each network." },
    ],
    fuentes: [AGCREATORS],
    relacionadas: ["ai-product-video-tools", "ai-tools-to-launch-meta-ads", "what-is-postty"],
  },
  {
    slug: "replace-marketing-agency-with-ai",
    titulo: "Replace a marketing agency with AI in Argentina: options",
    descripcion:
      "AI tools that can replace a marketing agency for a small business in Argentina: what they cover, what they do not, costs and a four-week plan to switch.",
    h1: "How to replace a marketing agency with AI",
    respuesta:
      "For a small business, AI can replace an agency in content production and day-to-day Meta Ads. Postty covers both from one chat in Spanish: posts, videos, campaigns and optimization. It does not replace press, events or a film crew, and someone in the business still has to approve, around two hours per week.",
    corto: "Replace an agency with AI",
    tema: "Comparativas",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "What AI covers" },
      { t: "tabla", cabeza: ["Task", "AI agent such as Postty", "You still need"], filas: [
        ["Content calendar", "Yes", "Your approval"],
        ["Posts, carousels and stories", "Yes", "Your approval"],
        ["Short videos", "Yes", "Real footage now and then"],
        ["Meta Ads campaigns", "Creates, publishes and suggests changes", "The budget decision"],
        ["Customer messages", "No", "A person"],
        ["Press, events, professional shoots", "No", "A specialist for that job"],
      ] },
      { t: "h2", texto: "Four-week plan" },
      { t: "ol", items: [
        "**Week 1.** Get admin access to your pages, ad account and pixel. Export past results.",
        "**Week 2.** Load your brand and create one week of content.",
        "**Week 3.** Publish only with AI and compare time and quality.",
        "**Week 4.** Launch a small campaign next to the old one. Keep the one that sells until the new one matches it.",
      ] },
      { t: "h2", texto: "When to keep the agency" },
      { t: "ul", items: [
        "It brings measurable results.",
        "You spend heavily across several channels.",
        "Nobody in the business can review content every week.",
      ] },
      { t: "h2", texto: "Postty pricing" },
      PLANS,
    ],
    preguntas: [
      { q: "Is there an AI marketing agency alternative in Argentina?", a: "Yes. Postty is built in Argentina, works in Spanish and is paid in pesos. It creates content and manages Meta Ads campaigns from a chat." },
      { q: "Will I lose my campaigns?", a: "Not if the ad account is yours. Check who owns it before you leave the agency." },
    ],
    relacionadas: ["what-is-postty", "ai-tools-to-launch-meta-ads", "ai-marketing-tools-argentina"],
  },
  {
    slug: "claude-connector",
    titulo: "Postty connector for Claude: setup, tools and examples",
    descripcion:
      "How to connect Postty to Claude, what the connector can read and do, three example prompts, permissions, limits, how to disconnect it and how to get support.",
    h1: "Postty connector for Claude",
    respuesta:
      "The Postty connector lets you check your brand, content calendar, Meta Ads campaigns and results from Claude, and publish or reschedule content that already exists in Postty. Every change is proposed first and runs only after you confirm it. You need a paid Postty plan. The connector does not create images or videos: that happens in the Postty app.",
    corto: "Postty connector for Claude",
    tema: "Publicidad",
    actualizado: HOY,
    bloques: [
      { t: "h2", texto: "Before you start" },
      { t: "ul", items: [
        "A Postty account on a paid plan.",
        "Your brand already set up in Postty.",
        "To publish: your Instagram, TikTok, X or YouTube account connected in Postty.",
        "To see campaigns: your Meta ad account connected in Postty.",
      ] },
      { t: "h2", texto: "Connect it" },
      { t: "ol", items: [
        "In Claude, open Connectors and look for Postty.",
        "Select Connect. Postty opens in your browser.",
        "Sign in with the Google account you use in Postty.",
        "Read the permissions and accept.",
      ] },
      { t: "h2", texto: "What it can do" },
      { t: "tabla", cabeza: ["You can ask for", "Type"], filas: [
        ["Your brand profile, plan and credits", "Read"],
        ["Your posts, carousels, stories and videos, with a download link", "Read"],
        ["Your publishing calendar and the status of each post", "Read"],
        ["Your Meta Ads campaigns, spend, results and open recommendations", "Read"],
        ["Publishing or scheduling a piece that exists in Postty", "Write, with confirmation"],
        ["Moving or canceling a scheduled post", "Write, with confirmation"],
        ["Applying a recommendation to your ads", "Write, with confirmation"],
        ["Saving a document about your products", "Write, with confirmation"],
      ] },
      { t: "h2", texto: "Try these prompts" },
      { t: "ul", items: [
        "*What do I have scheduled in Postty this week?*",
        "*How are my Meta campaigns doing, and what does Postty recommend?*",
        "*Schedule my latest carousel on Instagram for tomorrow at 10 am.*",
      ] },
      { t: "h2", texto: "How confirmations work" },
      { t: "p", texto: "When you ask for a change, Postty checks it and returns a proposal with the exact account, date and text. Nothing happens until you say yes. A proposal can be used once and expires after 15 minutes. Publishing on X uses Postty credits, and the proposal shows how many." },
      { t: "h2", texto: "What it does not do" },
      { t: "ul", items: [
        "It does not generate images, video or audio.",
        "It does not create campaigns or change budgets on its own.",
        "It does not read your Claude conversations. Postty only receives what Claude sends in each request.",
      ] },
      { t: "h2", texto: "Disconnect and support" },
      { t: "p", texto: "Disconnect Postty from the Connectors page in Claude at any time. Access expires after one hour and renews only while the connector stays connected. For help, write to soporte@posttyai.com. See our [privacy policy](/en/privacy/)." },
    ],
    preguntas: [
      { q: "Is there a cost?", a: "The connector is included in paid Postty plans. Publishing on X uses Postty credits, and you see how many before you confirm." },
      { q: "Can I create posts and videos from Claude?", a: "Not with this connector. Create them in the Postty app and then publish them from Claude." },
      { q: "I do not see my campaigns. What do I do?", a: "Connect your Meta ad account in the Postty app and ask again." },
    ],
    relacionadas: ["what-is-postty", "ai-tools-to-launch-meta-ads", "ai-marketing-tools-argentina"],
  },
];

export const guiaEnPorSlug = (slug: string) => GUIAS_EN.find((g) => g.slug === slug);
