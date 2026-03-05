const PLANES = {
  aventura: {
    naturaleza: [
      {
        titulo: "Ruta de senderismo y pícnic",
        emoji: "🥾",
        desc: "Elige un sendero cercano, prepara algo rico y disfruta de las vistas. No hace falta ser experto, hay rutas para todos los niveles.",
        duracion: "4–6 horas",
        coste: "Gratis",
        tips: [
          "Descarga la ruta en AllTrails antes de salir por si pierdes señal.",
          "Lleva más agua de la que creas necesitar.",
          "Sale temprano para evitar el calor y tener el camino para ti.",
        ],
      },
      {
        titulo: "Ciclismo por rutas rurales",
        emoji: "🚴",
        desc: "Alquila una bici o saca la tuya y explora caminos rurales o vías verdes cercanas. Una forma brutal de descubrir el entorno.",
        duracion: "3–5 horas",
        coste: "€",
        tips: [
          "Las vías verdes son ideales: sin coches y con buen firme.",
          "Lleva un parche por si acaso.",
          "Google Maps tiene modo ciclista con rutas menos transitadas.",
        ],
      },
      {
        titulo: "Kayak o piragüismo",
        emoji: "🛶",
        desc: "Busca un club o empresa de alquiler cerca de un río o embalse. No hace falta experiencia previa, en 10 minutos ya vas solo.",
        duracion: "2–3 horas",
        coste: "€€",
        tips: [
          "Lleva ropa que pueda mojarse sin problema.",
          "El protector solar es imprescindible, el agua refleja muchísimo.",
          "Reserva con antelación los fines de semana de buen tiempo.",
        ],
      },
    ],
    ciudad: [
      {
        titulo: "Escape room en grupo",
        emoji: "🔐",
        desc: "Poneos a prueba en uno de los mejores escape rooms de tu ciudad. Una hora de adrenalina pura intentando resolver el misterio.",
        duracion: "1–2 horas",
        coste: "€€",
        tips: [
          "Buscad en TripAdvisor los mejor valorados de tu ciudad.",
          "Comunicaos bien dentro de la sala, es clave para ganar.",
          "Llegad 15 minutos antes para leer las normas tranquilos.",
        ],
      },
      {
        titulo: "Tour fotográfico urbano",
        emoji: "📸",
        desc: "Sal con el móvil o la cámara a retratar rincones con encanto de tu ciudad. Te sorprenderá lo que puedes descubrir cuando miras con otros ojos.",
        duracion: "2–3 horas",
        coste: "Gratis",
        tips: [
          "La hora dorada (justo tras el amanecer o antes del atardecer) da una luz increíble.",
          "Los barrios históricos suelen tener los rincones más fotogénicos.",
          "Instagram puede ser buena fuente de inspiración para encontrar spots.",
        ],
      },
      {
        titulo: "Mercadillo y street food",
        emoji: "🌮",
        desc: "Explora el mercado local y prueba comida de todo el mundo. Una mañana perfecta para curiosear, regatear y comer bien.",
        duracion: "2–3 horas",
        coste: "€",
        tips: [
          "Ve con hambre, los mercadillos de comida tienen de todo.",
          "Lleva efectivo, muchos puestos no tienen datáfono.",
          "Llega pronto para ver los mejores productos antes de que se agoten.",
        ],
      },
    ],
  },
  relax: {
    naturaleza: [
      {
        titulo: "Pícnic en el parque",
        emoji: "🧺",
        desc: "Prepara tus platos favoritos, lleva una manta y pasa la tarde tumbado en el parque sin hacer absolutamente nada productivo. Perfecto.",
        duracion: "3–4 horas",
        coste: "€",
        tips: [
          "Prepara la comida la noche anterior para no agobiarte el día.",
          "Un altavoz pequeño y buena playlist hacen la tarde mucho mejor.",
          "Lleva un frisbee o juego de cartas por si entra el gusanillo.",
        ],
      },
      {
        titulo: "Baño termal o spa natural",
        emoji: "♨️",
        desc: "Busca unas aguas termales o balneario cerca y desconecta del todo. El agua caliente relaja los músculos y la mente a partes iguales.",
        duracion: "3–4 horas",
        coste: "€€",
        tips: [
          "Reserva con antelación, especialmente en invierno que hay mucha demanda.",
          "Alterna agua caliente y fría para activar la circulación.",
          "Lleva chanclas propias, suelen pedirlas en la mayoría de balnearios.",
        ],
      },
      {
        titulo: "Meditación al amanecer",
        emoji: "🧘",
        desc: "Madruga un poco, ve a un lugar tranquilo con vistas y empieza el día con una sesión de mindfulness. Una mañana así lo cambia todo.",
        duracion: "1–2 horas",
        coste: "Gratis",
        tips: [
          "La app Insight Timer tiene meditaciones guiadas gratuitas para principiantes.",
          "Un parque alto o mirador con vistas al horizonte es ideal.",
          "Lleva una manta si hace fresco, la incomodidad arruina la experiencia.",
        ],
      },
    ],
    ciudad: [
      {
        titulo: "Café, libro y lluvia",
        emoji: "☕",
        desc: "Encuentra una cafetería acogedora, pide algo rico y pasa la mañana leyendo sin mirar el móvil. Sencillo y absolutamente perfecto.",
        duracion: "2–3 horas",
        coste: "€",
        tips: [
          "Busca una cafetería independiente, suelen tener mejor ambiente que las cadenas.",
          "Si no sabes qué leer, pregunta en la librería más cercana, siempre aciertan.",
          "Silencia las notificaciones del móvil, en serio.",
        ],
      },
      {
        titulo: "Maratón de películas en casa",
        emoji: "🎬",
        desc: "Elige una saga, un director o un género, pide comida, y no te muevas del sofá en todo el día. Un plan de 10 que no requiere salir de casa.",
        duracion: "Todo el día",
        coste: "€",
        tips: [
          "Letterboxd es perfecta para hacer listas de pelis pendientes.",
          "Prepara snacks variados para no tener que levantarte cada rato.",
          "El modo no molestar en el móvil es obligatorio.",
        ],
      },
      {
        titulo: "Visita a un museo",
        emoji: "🖼️",
        desc: "Un buen museo te hace sentir productivo y relajado a la vez. Elige uno que te llame, muchos tienen entrada gratuita ciertos días.",
        duracion: "2–3 horas",
        coste: "€",
        tips: [
          "Muchos museos nacionales son gratis los domingos por la tarde.",
          "No intentes verlo todo, elige 2 o 3 salas y disfrútalas de verdad.",
          "La cafetería del museo suele ser un sitio tranquilo para cerrar la visita.",
        ],
      },
    ],
  },
  social: {
    naturaleza: [
      {
        titulo: "Barbacoa en grupo",
        emoji: "🔥",
        desc: "Organiza una barbacoa en el campo o en un parque habilitado. Que cada uno traiga algo y que nadie se quede sin comer.",
        duracion: "Todo el día",
        coste: "€",
        tips: [
          "Haz una lista compartida en el grupo para que cada uno traiga algo diferente.",
          "Llega antes para conseguir buen sitio y encender el fuego con tiempo.",
          "Los juegos de exterior como palas o petanca hacen la espera más llevadera.",
        ],
      },
      {
        titulo: "Deporte en equipo",
        emoji: "⚽",
        desc: "Organiza un partido de fútbol, voleibol de playa o cualquier deporte colectivo. Gana quien más se ría, no quien más marque.",
        duracion: "2–3 horas",
        coste: "Gratis",
        tips: [
          "Los grupos de WhatsApp de barrio o amigos suelen organizar partidos fácilmente.",
          "Lleva agua de sobra para todos, el deporte al aire libre da mucha sed.",
          "Haz equipos equilibrados antes de empezar para que no sea un desastre.",
        ],
      },
      {
        titulo: "Acampada express",
        emoji: "⛺",
        desc: "Una noche de camping cerca de casa. Hoguera, estrellas, buena conversación y desconexión total del mundo real.",
        duracion: "Una noche",
        coste: "€€",
        tips: [
          "Busca un camping autorizado o zona habilitada, no acampes en cualquier sitio.",
          "La lista de material es clave: tienda, saco, comida, linterna y algo de abrigo.",
          "Los mejores momentos siempre pasan alrededor de la hoguera.",
        ],
      },
    ],
    ciudad: [
      {
        titulo: "Noche de juegos de mesa",
        emoji: "🎲",
        desc: "Reúne a la pandilla, pon aperitivos y que gane el más listo... o el más tramposo. Una noche de juegos siempre acaba siendo memorable.",
        duracion: "3–5 horas",
        coste: "€",
        tips: [
          "Catan, Dobble, Uno o el clásico parchís. Todos valen si estás con la gente correcta.",
          "Prepara la comida antes para no interrumpir las partidas.",
          "Los juegos de equipo crean menos tensión que los individuales.",
        ],
      },
      {
        titulo: "Brunch en grupo",
        emoji: "🥞",
        desc: "Reserva en un brunch chulo y pasad la mañana poniendo el mundo en orden. Café, comida buena y buenas conversaciones. Combinación imbatible.",
        duracion: "2–3 horas",
        coste: "€€",
        tips: [
          "Reserva con antelación, los brunchs buenos se llenan rápido el fin de semana.",
          "Llegad todos a la hora, nada peor que esperar con el café frío.",
          "Propón el siguiente plan al terminar, siempre funciona.",
        ],
      },
      {
        titulo: "Noche de karaoke",
        emoji: "🎤",
        desc: "Porque siempre hace falta una noche de karaoke. Siempre. Sin excusas, sin vergüenza, con toda la energía.",
        duracion: "3–4 horas",
        coste: "€€",
        tips: [
          "Busca un karaoke con sala privada si sois un grupo, es mucho más cómodo.",
          "Preparad un par de canciones grupales para arrancar el ambiente.",
          "Nadie canta bien en el karaoke y ese es exactamente el punto.",
        ],
      },
    ],
  },
  cultural: {
    naturaleza: [
      {
        titulo: "Ruta por un pueblo medieval",
        emoji: "🏰",
        desc: "Elige un pueblo con encanto cercano y piérdete por sus callejuelas históricas. España tiene algunos de los pueblos más bonitos del mundo.",
        duracion: "5–6 horas",
        coste: "€",
        tips: [
          "La web pueblosespañolasdeencanto.es tiene listas por provincias.",
          "Come en el restaurante del pueblo, suele haber menú del día por menos de 15€.",
          "Sal temprano para evitar la gente y disfrutarlo en calma.",
        ],
      },
      {
        titulo: "Ruta de bodegas",
        emoji: "🍷",
        desc: "Descubre el vino local visitando una o dos bodegas de la zona. Muchas ofrecen visitas guiadas con cata incluida por muy poco dinero.",
        duracion: "4–5 horas",
        coste: "€€",
        tips: [
          "Reserva la visita online con antelación, las bodegas populares se llenan.",
          "Si vais en coche, designad un conductor antes de salir.",
          "Muchas bodegas venden su vino más barato directamente allí que en tienda.",
        ],
      },
      {
        titulo: "Mercado artesanal",
        emoji: "🎨",
        desc: "Apoya a artesanos locales y encuentra algo único que no encontrarás en ningún otro sitio. Una mañana de paseo con sorpresas garantizadas.",
        duracion: "2–3 horas",
        coste: "€",
        tips: [
          "Los mercados artesanales suelen concentrarse en las mañanas del domingo.",
          "Lleva efectivo, muchos artesanos no tienen TPV.",
          "Pregunta a los artesanos por su trabajo, les encanta explicar su proceso.",
        ],
      },
    ],
    ciudad: [
      {
        titulo: "Exposición temporal",
        emoji: "🗿",
        desc: "Busca qué exposiciones hay en tu ciudad ahora mismo. Siempre hay algo interesante y muchas veces la entrada es gratuita o muy barata.",
        duracion: "2–3 horas",
        coste: "€",
        tips: [
          "Sigue a los museos de tu ciudad en Instagram para enterarte de las novedades.",
          "Los jueves muchos museos tienen apertura nocturna con actividades especiales.",
          "Lee algo sobre la exposición antes de ir, la disfrutarás mucho más.",
        ],
      },
      {
        titulo: "Teatro o concierto en vivo",
        emoji: "🎭",
        desc: "Una noche de cultura en directo. El teatro, la música o la danza en vivo tiene una energía que ninguna pantalla puede reproducir.",
        duracion: "2–3 horas",
        coste: "€€",
        tips: [
          "Webs como Fever o Atrapalo tienen ofertas de última hora.",
          "Los teatros públicos suelen ser más baratos y tienen programación muy buena.",
          "Llega 15 minutos antes para coger el programa y ubicarte bien.",
        ],
      },
      {
        titulo: "Tour gastronómico de tapas",
        emoji: "🍽️",
        desc: "De bar en bar probando las mejores tapas o platos típicos de tu zona. La mejor manera de conocer una ciudad es a través de su comida.",
        duracion: "3–4 horas",
        coste: "€€",
        tips: [
          "Elige un barrio concreto y haz la ruta a pie, es mucho más cómodo.",
          "Pide siempre algo típico del bar, no lo que encuentras en todos lados.",
          "Empieza temprano, sobre las 12:30 o 13:00, para evitar las colas.",
        ],
      },
    ],
  },
  romantico: {
    naturaleza: [
      {
        titulo: "Atardecer con cena al aire libre",
        emoji: "🌅",
        desc: "Busca un mirador con buenas vistas, prepara una cena sencilla pero con detalle y disfrutad del atardecer juntos. Simple y perfecto.",
        duracion: "3–4 horas",
        coste: "€",
        tips: [
          "Lleva una manta por si refresca al caer el sol.",
          "Una botella de vino y queso hacen cualquier sitio especial.",
          "Deja el móvil en el bolsillo toda la tarde.",
        ],
      },
      {
        titulo: "Ruta en bici para dos",
        emoji: "🚲",
        desc: "Alquilad bicis y explorad una ruta tranquila juntos. El deporte compartido crea momentos únicos.",
        duracion: "3–4 horas",
        coste: "€",
        tips: [
          "Elegid una ruta sencilla, no es el momento de sufrir subidas.",
          "Parad en algún sitio bonito a mitad del camino.",
          "Terminad con un café o helado en algún pueblo del camino.",
        ],
      },
      {
        titulo: "Noche de estrellas",
        emoji: "🌟",
        desc: "Alejaos de las luces de la ciudad, buscad un lugar oscuro y pasad la noche mirando las estrellas. Romántico de verdad.",
        duracion: "Noche",
        coste: "Gratis",
        tips: [
          "La app SkyMap identifica constelaciones en tiempo real apuntando el móvil al cielo.",
          "Los días sin luna llena son los mejores para ver estrellas.",
          "Llevad sacos de dormir o mantas gruesas, la noche refresca mucho.",
        ],
      },
    ],
    ciudad: [
      {
        titulo: "Cena en restaurante especial",
        emoji: "🕯️",
        desc: "Reservad en ese restaurante al que siempre decís que vais a ir y nunca vais. Una noche sin prisas, buena comida y mejor compañía.",
        duracion: "2–3 horas",
        coste: "€€€",
        tips: [
          "Reservad con tiempo, los buenos restaurantes se llenan el fin de semana.",
          "Pedid el menú degustación si lo hay, suele ser la mejor opción.",
          "Desconectad los móviles durante la cena.",
        ],
      },
      {
        titulo: "Tarde de museos y café",
        emoji: "🎨",
        desc: "Visited una exposición juntos y terminad con un café en algún sitio tranquilo hablando de lo que habéis visto. Un plan cultural con mucho encanto.",
        duracion: "3–4 horas",
        coste: "€",
        tips: [
          "Elegid una exposición que le guste a los dos, no solo a uno.",
          "La cafetería del museo suele tener muy buen ambiente.",
          "Acabad con un paseo por el barrio si el tiempo acompaña.",
        ],
      },
      {
        titulo: "Concierto íntimo o jazz",
        emoji: "🎷",
        desc: "Buscad un concierto pequeño, una sala de jazz o música en vivo en un bar con encanto. La música en directo tiene algo especial.",
        duracion: "2–3 horas",
        coste: "€€",
        tips: [
          "Los clubs de jazz suelen tener un ambiente muy especial.",
          "Reservad mesa si podéis, los conciertos íntimos se llenan rápido.",
          "Vesíos un poco, que la ocasión lo merece.",
        ],
      },
    ],
  },
  familiar: {
    naturaleza: [
      {
        titulo: "Día en el parque natural",
        emoji: "🌳",
        desc: "Un parque natural cercano con una ruta sencilla y pícnic incluido. Los niños aprenden, los mayores descansan y todos vuelven contentos.",
        duracion: "Todo el día",
        coste: "€",
        tips: [
          "Elegid una ruta catalogada como fácil o familiar, sin desnivel.",
          "Llevad bocadillos y fruta, la comida al aire libre siempre sabe mejor.",
          "Un par de lupas para los niños convierten el paseo en una aventura.",
        ],
      },
      {
        titulo: "Granja escuela o zoo",
        emoji: "🐄",
        desc: "Visitar una granja escuela o zoo cercano es un planazo para los más pequeños y los mayores también acaban disfrutándolo.",
        duracion: "3–5 horas",
        coste: "€€",
        tips: [
          "Buscad granjas que permitan interactuar con los animales, no solo verlos.",
          "Llegad pronto, los animales están más activos por la mañana.",
          "Lleváos ropa que se pueda manchar, que con los niños siempre pasa.",
        ],
      },
      {
        titulo: "Playa o río familiar",
        emoji: "🏖️",
        desc: "Un día de agua y sol en familia. Con niños la playa o el río siempre funcionan: se entretienen solos y vuelven agotados y felices.",
        duracion: "Todo el día",
        coste: "€",
        tips: [
          "Llegad antes de las 11 para evitar el sol fuerte y conseguir buen sitio.",
          "Protector solar mínimo SPF 50 para los más pequeños.",
          "Una sombrilla y sillas plegables hacen el día mucho más cómodo.",
        ],
      },
    ],
    ciudad: [
      {
        titulo: "Parque de atracciones o karting",
        emoji: "🎡",
        desc: "Un clásico infalible con niños. El parque de atracciones o un karting familiar garantiza la tarde perfecta sin discusiones.",
        duracion: "4–6 horas",
        coste: "€€",
        tips: [
          "Comprad las entradas online con antelación, suele ser más barato.",
          "Llevad snacks propios, la comida dentro suele ser cara.",
          "Id entre semana si podéis, hay mucha menos cola.",
        ],
      },
      {
        titulo: "Tarde de cine y merienda",
        emoji: "🍿",
        desc: "Elegid una peli que guste a todos, id al cine y terminad con una buena merienda. Un plan sencillo y sin complicaciones que siempre funciona.",
        duracion: "3–4 horas",
        coste: "€",
        tips: [
          "Los martes suelen tener precio reducido en la mayoría de cines.",
          "Elegid la sesión de tarde, los niños están más descansados.",
          "El debate de qué palomitas pedir es parte del plan.",
        ],
      },
      {
        titulo: "Taller de manualidades o cocina",
        emoji: "🎨",
        desc: "Apuntaos a un taller familiar de cerámica, pintura o cocina. Crear algo juntos crea recuerdos que duran mucho más que cualquier compra.",
        duracion: "2–3 horas",
        coste: "€€",
        tips: [
          "Buscad talleres familiares en Civitatis, Eventbrite o en centros culturales.",
          "Los talleres de cocina con niños son especialmente divertidos.",
          "Reservad con antelación, las plazas suelen ser limitadas.",
        ],
      },
    ],
  },
};

const elegirAleatorio = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

const obtenerPlanes = (vibe, entorno) => {
  const planesVibe = PLANES[vibe];
  if (!planesVibe) return null;

  let entornoFinal = entorno;
  if (entorno === "cualquiera") {
    entornoFinal = Math.random() < 0.5 ? "naturaleza" : "ciudad";
  }

  const opciones = planesVibe[entornoFinal];
  if (!opciones || opciones.length < 2) return null;

  const mezclados = [...opciones].sort(() => Math.random() - 0.5);

  return {
    sabado: mezclados[0],
    domingo: mezclados[1],
  };
};

export const generarPlan = async (preferencias) => {
  const { vibe, entorno } = preferencias;

  // Pequeña espera para que se vea el Spinner
  await new Promise((resolve) => setTimeout(resolve, 800));

  const plan = obtenerPlanes(vibe, entorno);

  if (!plan) {
    throw new Error("No se encontraron planes para esa combinación.");
  }

  return plan;
};
