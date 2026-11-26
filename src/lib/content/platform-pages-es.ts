// Spanish platform pages: Instagram, TikTok, Discord, WhatsApp and
// Free Fire. Limits use "aprox." wording — the platform's own counter
// is always the source of truth.

import type { Locale } from "../i18n";
import type { PlatformPageCopy } from "../platform-pages";

export const platformPagesEs: Record<string, { [L in Locale]?: PlatformPageCopy }> = {
  "instagram-fonts": {
    es: {
      navName: "Fuentes de Instagram",
      h1: "Generador de fuentes para Instagram",
      title: "Generador de fuentes para Instagram — nombre 30 y bio 150",
      description:
        "Ⓘⓝⓢⓣⓐ — letras fancy para tu bio y captions de Instagram. 180+ estilos Unicode, vista en vivo, copia en un toque. Gratis.",
      platform: "Instagram",
      intro: [
        "El nombre visible y la bio de Instagram aceptan caracteres Unicode con estilo: 𝓈𝓊𝓃𝓈ℯ𝓉 y ｖａｐｏｒｗａｖｅ son clásicos de IG. Escribe abajo, mira la vista previa y toca para copiar.",
        "El límite está en tu @usuario: solo letras, dígitos, puntos y guiones bajos; los caracteres con estilo los rechazan. Deja los estilos para el nombre y la bio; usuarios y hashtags quedan planos.",
      ],
      limits: [
        { label: "Nombre visible", value: "30 caracteres, los símbolos con estilo cuentan" },
        { label: "Bio", value: "150 caracteres, admite saltos de línea y caracteres con estilo" },
        { label: "@usuario", value: "Solo letras/dígitos/puntos/guiones bajos — sin caracteres con estilo" },
      ],
      compat: [
        "Nombre visible: los estilos cursiva, fullwidth y con marco funcionan todos",
        "Bio: admite caracteres con estilo; combínalos con saltos de línea para dar formato",
        "Texto de Stories/Reels: usa el sistema de fuentes de la app — no tiene que ver con los estilos de caracteres",
        "Hashtags: los caracteres con estilo rompen la coincidencia de la etiqueta — deja los tags planos",
      ],
      examples: ["𝓈𝓊𝓃𝓈ℯ𝓉", "ｖａｐｏｒｗａｖｅ", "♡reina♡", "⋆t_r_a_v_e_l⋆", "ᴍɪʟᴋ ᴛᴇᴀ", "✦Sofía✦", "𝐒𝐚𝐧𝐭𝐢𝐚𝐠𝐨"],
      steps: [
        "Abre Instagram → Editar perfil → Nombre o Bio.",
        "Genera candidatas aquí: cursiva y fullwidth son los clásicos de IG.",
        "Pega y revisa los contadores de 30/150 caracteres.",
        "Después de guardar, búscate una vez: deja una versión plana en la bio para que te encuentren.",
      ],
      extraSections: [
        {
          heading: "Tildes y eñes: cómo escribir Sofía, José y Muñoz con estilo",
          paragraphs: [
            "El detalle que nadie te cuenta: las letras con estilo de Unicode (cursiva, negrita, gótica) solo cubren la A a la Z, sin tildes ni eñes. Si conviertes «Sofía» a cursiva, la tilde se cae; «Muñoz» se queda sin eñe, porque la ñ no existe en ningún bloque de letras estilizadas.",
            "Tres salidas que sí funcionan: el @usuario va plano de todas formas, así que el problema solo existe en el nombre visible y la bio. Ahí puedes dejar el texto normal con adornos — «✦Sofía✦» conserva la tilde intacta y se ve igual de decorado; aceptar el apodo sin tilde («Sofia», «Jose»), que es lo habitual en nicks; o mezclar: nombre estilizado sin tilde (𝐒𝐚𝐧𝐭𝐢𝐚𝐠𝐨) y la versión completa en la bio, donde la ortografía sí se lee perfecta.",
          ],
          links: [{ slug: "cursive-fonts", label: "Letras cursivas" }],
        },
      ],
      faq: [
        {
          q: "¿Nombre o usuario, en qué se diferencian?",
          a: "El @usuario es tu cuenta de acceso y tu ID de búsqueda: solo caracteres planos. El Nombre es la línea visible, 30 caracteres donde sí se permiten estilos. Las fuentes bonitas aplican solo al Nombre y a la Bio.",
        },
        {
          q: "¿El tachado funciona en la bio?",
          a: "Los caracteres se pegan bien, pero el renderizado de IG puede desalinear las marcas combinantes. Para dar formato a la bio, prefiere estilos de glifo completo como cursiva y fullwidth.",
        },
        {
          q: "¿Un nombre con estilo afecta las menciones?",
          a: "No: las @menciones coinciden con el @usuario, que no cambia por un nombre visible estilizado.",
        },
        {
          q: "¿Los caracteres con estilo gastan antes mi límite de 30/150?",
          a: "En general no: las letras en cursiva, negrita y fullwidth cuentan una cada una, igual que las letras ordinarias. Algunos símbolos pesados pueden contar con ancho visible 2, así que revisa el contador propio de IG después de pegar.",
        },
        {
          q: "¿Las fuentes bonitas funcionan en Stories o Reels?",
          a: "No como estilos de caracteres: el texto de Stories y Reels usa el menú de fuentes de la propia app, separado de lo que pegues. El Unicode con estilo va en tu Nombre y tu Bio; en Stories, elige entre los estilos integrados.",
        },
        {
          q: "¿Esta herramienta de fuentes para Instagram es gratis?",
          a: "Sí: gratis, sin registro y sin nada que instalar ni que conectar a tu cuenta. Copias los caracteres aquí y los pegas tú mismo en Instagram.",
        },
        {
          q: "¿Por qué «Sofía» pierde la tilde cuando la paso a cursiva?",
          a: "Porque el alfabeto estilizado de Unicode solo trae la A a la Z: la «í» con tilde no tiene versión cursiva, ni negrita, ni gótica. El generador entrega la «i» estilizada y la tilde se queda fuera. Para nombres con tilde, texto normal con adornos (✦Sofía✦) o la forma sin tilde.",
        },
        {
          q: "¿Se ven igual las fuentes en México, Argentina y España?",
          a: "Sí: los caracteres Unicode se renderizan igual en todos los países — lo que manda es el teléfono y la versión de la app, no el país. Como en Latinoamérica hay muchos Android de gama media, prueba tu nombre en un teléfono así antes de quedártelo: cursiva, negrita y marcos comunes (♡ ★ ꧁꧂) funcionan en casi todos.",
        },
      ],
    },
  },
  "tiktok-fonts": {
    es: {
      navName: "Fuentes de TikTok",
      h1: "Generador de fuentes para TikTok",
      title: "Generador de fuentes para TikTok — apodo ~24 y bio ~80",
      description:
        "𝗧𝗶𝗸𝗧𝗼𝗸 — letras que destacan en captions y bios. 180+ estilos, vista en vivo, copia en un toque. Gratis.",
      platform: "TikTok",
      intro: [
        "Los apodos de TikTok aceptan caracteres Unicode con estilo, y la bio recibe la mayoría también. Escribe tu apodo abajo — marcos gamer, cursiva, fullwidth — y toca para copiar.",
        "Cuidado con el límite: tu @handle solo acepta caracteres planos, y los hashtags con caracteres con estilo no coinciden. Los estilos van en el apodo y en la bio.",
      ],
      limits: [
        { label: "Apodo", value: "Unos 24 caracteres — confía en el contador de la pantalla de edición" },
        { label: "Bio", value: "Unos 80 caracteres, los símbolos con estilo cuentan" },
        { label: "@handle", value: "Solo letras/dígitos/puntos/guiones bajos — sin caracteres con estilo" },
      ],
      compat: [
        "Apodo: los caracteres con estilo funcionan; los cambios de apodo tienen límite de frecuencia",
        "Bio: la mayoría de los estilos va bien; las marcas combinantes pesadas pueden fallar en teléfonos Android antiguos",
        "Comentarios: admitidos, pero los muros de símbolos pueden contraerse",
        "Búsqueda: un apodo con estilo puede no coincidir textualmente — deja un alias plano en la bio",
      ],
      examples: ["꧁estrella꧂", "ｖａｐｏｒｗａｖｅ", "𝓈𝓊𝓃𝓈ℯ𝓉", "✧luna✧", "★彡hype彡★"],
      steps: [
        "Abre TikTok → Perfil → Editar perfil → Nombre.",
        "Genera candidatas aquí y guarda dos o tres con estrella.",
        "Pega en el campo de nombre y vigila el contador.",
        "Guarda y mira tu perfil desde otro dispositivo para revisar el renderizado.",
      ],
      extraSections: [
        {
          heading: "Fandoms y bios: cómo se estiliza TikTok en español",
          paragraphs: [
            "La bio de TikTok en español tiene su propia gramática: separadores finos tipo ⋆｡°✩, el alias en versalitas, una línea de ciudad o de fandom, y los hashtags al final siempre planos. Con unos 80 caracteres, cada símbolo cuenta: dos separadores y una palabra estilizada ya son una bio completa.",
            "El apodo (unos 24) es territorio de cursiva o de marcos suaves ꧁꧂, con una regla local: si tu nombre lleva tilde («Sebastián», «Romina»), la va a perder al estilizarse — las letras con estilo no traen tildes. Usa el apodo sin tilde y guarda la versión completa para la bio, o adorna el texto normal: ⋆Romina⋆.",
          ],
          links: [{ slug: "cursive-fonts", label: "Letras cursivas" }],
        },
      ],
      faq: [
        {
          q: "¿Un apodo con estilo perjudica mi alcance?",
          a: "No: los caracteres con estilo son texto ordinario; el alcance depende del contenido. El verdadero precio es la búsqueda: un apodo estilizado puede no coincidir textualmente, así que deja una versión plana en tu bio.",
        },
        {
          q: "¿Puedo usar fuentes bonitas en las descripciones?",
          a: "Sí, las descripciones aceptan los caracteres. Pero los hashtags deben quedar planos o el tag no se resuelve.",
        },
        {
          q: "¿Por qué falló el guardado de mi nombre?",
          a: "TikTok valida los apodos con una lista de bloqueo; algunos símbolos exóticos la activan. Cambia el adorno por uno más seguro (♡ ★ 『』) y reintenta.",
        },
        {
          q: "¿Por qué mi apodo se ve con cuadros en Androids antiguos?",
          a: "Esos dispositivos no traen fuentes para los estilos más pesados: las marcas combinantes y las pilas raras fallan primero. La cursiva, la negrita y los marcos comunes (꧁꧂ ★ ♡) funcionan en la mayor variedad de teléfonos.",
        },
        {
          q: "¿Los caracteres con estilo cuentan más para el límite del apodo o de la bio?",
          a: "Normalmente uno cada uno, pero algunos símbolos pesados cuentan con ancho visible 2. Con solo unos 24 caracteres de nombre, vigila el contador de la pantalla de edición antes de guardar.",
        },
        {
          q: "¿Cada cuánto puedo cambiar mi apodo de TikTok?",
          a: "Los cambios de apodo tienen límite de frecuencia: un guardado fallido puede dejarte bloqueado un rato. Decide aquí primero, guarda dos candidatas con estrella y pega solo aquella en la que realmente confíes.",
        },
        {
          q: "¿Por qué «Sebastián» se convierte en «Sebastian» estilizado?",
          a: "Las letras con estilo de Unicode solo cubren la A a la Z: no existe la cursiva de «á», ni de la ñ. Al convertir, la tilde se cae. Para un apodo con tilde, adorna el texto normal (⋆Sebastián⋆) o usa la forma sin tilde, que es lo corriente en los nicks.",
        },
        {
          q: "¿Qué estilos pegan más en las bios de TikTok en español?",
          a: "Los que no fallan en teléfonos de gama media: versalitas, cursiva en negrita y separadores finos (⋆ ｡ ° ✩). Los estilos pesados con marcas combinantes pueden verse rotos justo en la parte de tu audiencia que usa Android viejo — y en TikTok eso es mucha gente.",
        },
      ],
    },
  },
  "discord-fonts": {
    es: {
      navName: "Fuentes de Discord",
      h1: "Generador de fuentes para Discord",
      title: "Letras para Discord — nombres de unos 32 caracteres",
      description:
        "𝗗𝗶𝘀𝗰𝗼𝗿𝗱 — letras para apodos de servidor y mensajes. 180+ estilos, copia en un toque. Gratis.",
      platform: "Discord",
      intro: [
        "Los nombres visibles, los apodos por servidor y los mensajes de Discord aceptan Unicode con estilo: no hace falta Nitro, porque son caracteres, no fuentes. Escribe abajo y toca para copiar.",
        "Dónde funciona: tu nombre visible, tu apodo por servidor, tu estado y tus mensajes. Dónde no: las @menciones y los comandos slash coinciden con tu handle real, así que déjalo plano.",
      ],
      limits: [
        { label: "Nombre visible", value: "Unos 32 caracteres" },
        { label: "Apodo de servidor", value: "Unos 32 caracteres, se define por servidor" },
        { label: "Mensajes", value: "2000 caracteres — el texto con estilo cuenta normal" },
      ],
      compat: [
        "Nombre visible / apodo de servidor: caracteres con estilo totalmente admitidos",
        "Estado: los caracteres con estilo funcionan",
        "Mensajes: admitidos; las marcas combinantes pesadas pueden saltar de línea de forma rara",
        "Bots y menciones: coinciden con el handle plano — el texto con estilo no hace ping",
      ],
      examples: ["𝔡𝔞𝔯𝔨𝔦𝔤𝔥𝔱", "⚡tormenta⚡", "ᴍɪʀᴀɢᴇ", "꧁ACE꧂", "ⓜⓞⓞⓝⓒⓗⓘⓛⓓ"],
      steps: [
        "Abre Discord → Ajustes de usuario → Nombre visible (o clic derecho en un servidor → Editar apodo).",
        "Genera candidatas aquí y copia tu favorita.",
        "Pega en el campo de nombre y guarda.",
        "Prueba un mensaje y un ping: las menciones deben seguir llegando a tu handle plano.",
      ],
      faq: [
        {
          q: "¿Necesito Nitro para un nombre de Discord con estilo?",
          a: "No. Los emojis de servidor globales y otras ventajas de Nitro son otra cosa: los caracteres con estilo son solo texto y funcionan en cualquier cuenta.",
        },
        {
          q: "¿Puedo estilizar mi @mención?",
          a: "No: las menciones se resuelven contra tu handle plano. Deja el handle normal y decora el nombre visible.",
        },
        {
          q: "¿Por qué mi nombre con estilo se ve con cuadros para algunos miembros?",
          a: "A las fuentes de su sistema les faltan esos glifos. Los marcos populares (꧁꧂ ★ ♡) son más seguros que las mezclas de cursiva exóticas.",
        },
        {
          q: "¿El texto con estilo cuenta distinto para los límites de Discord?",
          a: "No: cada carácter cuenta normal, tanto para el límite de nombre de unos 32 caracteres como para el tope de 2000 por mensaje. Un par de marcos como ꧁꧂ cuesta apenas 2.",
        },
        {
          q: "¿Está bien un nombre de Discord con estilo para los lectores de pantalla?",
          a: "Los lectores de pantalla pueden deletrear 𝔡𝔞𝔯𝔨𝔦𝔤𝔥𝔱 letra por letra como «fraktur», y eso es ruido para quien escucha. Un nombre visible con estilo es decisión tuya; los mensajes que alguien necesite leer de verdad, mejor en texto plano.",
        },
        {
          q: "¿Puedo tener un nombre con estilo distinto en cada servidor?",
          a: "Sí: los apodos se definen por servidor, así que puedes ser 𝔡𝔞𝔯𝔨𝔦𝔤𝔥𝔱 en una comunidad y quedar plano en otra. El nombre visible de tu cuenta sigue siendo el que pusiste en Ajustes de usuario.",
        },
      ],
    },
  },
  "whatsapp-fonts": {
    es: {
      navName: "Fuentes de WhatsApp",
      h1: "Generador de fuentes para WhatsApp",
      title: "Generador de fuentes para WhatsApp — nombre ~25 y Info ~139",
      description:
        "Fuentes bonitas para WhatsApp: nombre de unos 25 y Info de unos 139, en vivo al escribir y copia con un toque; los mensajes conservan el estilo.",
      platform: "WhatsApp",
      intro: [
        "El nombre de perfil y la línea de Info de WhatsApp aceptan Unicode con estilo, y los mensajes conservan el estilo de punta a punta porque todo es texto plano. Escribe abajo y toca para copiar.",
        "Decora con moderación: en WhatsApp viven tu familia y tus compañeros de trabajo. Los marcos finos y las versalitas envejecen mejor que las torres gamer pesadas.",
      ],
      limits: [
        { label: "Nombre de perfil", value: "Unos 25 caracteres" },
        { label: "Info", value: "Unos 139 caracteres" },
        { label: "Mensajes", value: "Unos 65.536 caracteres — el texto con estilo cuenta normal" },
      ],
      compat: [
        "Nombre de perfil: caracteres con estilo admitidos",
        "Info: admitida, visible en tu tarjeta de contacto",
        "Mensajes: los estilos sobreviven todo el camino — los caracteres son el estilo",
        "Grupos: tu nombre se ve en cada grupo; manténlo reconocible en los grupos de trabajo",
      ],
      examples: ["★彡drifter彡★", "𝓂𝒾𝓁𝓀 𝓉𝑒𝒶", "⋆e n l i n e a⋆", "✧enfoque✧", "『modo silencio』"],
      steps: [
        "Abre WhatsApp → Ajustes → tu perfil → Nombre (o Info).",
        "Genera candidatas aquí y copia una.",
        "Pega en el campo y guarda.",
        "Pregúntale a un contacto cómo se ve: los teléfonos Android viejos son los culpables clásicos de los cuadros.",
      ],
      extraSections: [
        {
          heading: "Grupos de familia y estados: dónde brillan las fuentes",
          paragraphs: [
            "En Latinoamérica WhatsApp es la casa digital de la familia: los grupos de «Familia Pérez» son instituciones, y ahí las fuentes hacen magia — «✦Familia Pérez✦» para el grupo de los abuelos, «𝐋𝐨𝐬 𝐏𝐚𝐧𝐚𝐬» para el partido de los domingos. Como solo el administrador edita el nombre del grupo, elígelo con calma: los grupos de trabajo y de escuela piden texto plano.",
            "Los estados de 24 horas también aceptan texto con estilo, y la Info de unos 139 caracteres es el lugar perfecto para una frase que lleve tildes — ahí el texto normal con adornos gana: «✧ Sin prisa, sin pausa ✧» conserva la ortografía intacta y se lee bien en cualquier teléfono.",
          ],
          links: [{ slug: "cursive-fonts", label: "Letras cursivas" }],
        },
      ],
      faq: [
        {
          q: "¿Las fuentes bonitas funcionan en los mensajes de WhatsApp?",
          a: "Sí, mejor que en la mayoría de las apps, porque el estilo vive en los propios caracteres. La sintaxis propia de WhatsApp, *negrita* _itálica_, es independiente y no cambia.",
        },
        {
          q: "¿Un nombre estilizado confunde a mis contactos?",
          a: "Puede: la gente busca contactos por nombre y uno decorado puede no coincidir. Deja tu nombre real, encontrable, en la línea de Info.",
        },
        {
          q: "¿El formato integrado de WhatsApp entra en conflicto?",
          a: "No: *negrita* y _itálica_ son sintaxis alrededor de texto ordinario; los caracteres con estilo no interfieren con ellas.",
        },
        {
          q: "¿Por qué mi nombre se ve con cuadros para algunos contactos?",
          a: "A su teléfono le faltan las fuentes para esos glifos; los Android viejos son los culpables clásicos. Pregúntale a un contacto cómo se ve antes de decidirte, y ten guardada con estrella una versión más plana de respaldo.",
        },
        {
          q: "¿Conviene usar un nombre con estilo en los grupos de trabajo?",
          a: "Mejor no: tus compañeros te buscan y te guardan por nombre, y uno decorado se pierde con facilidad. Deja tu nombre real plano para el trabajo y reserva el estilo para tu Info o tus chats personales.",
        },
        {
          q: "¿Los lectores de pantalla pueden leer nombres de WhatsApp con estilo?",
          a: "Lo intentan, pero 𝓂𝒾𝓁𝓀 𝓉𝑒𝒶 puede salir como una lista de nombres de letras «script». Reserva el estilo para el nombre de perfil y la Info; los mensajes que deban entenderse, escríbelos en texto ordinario.",
        },
        {
          q: "¿Puedo poner tildes y eñes en un nombre con estilo?",
          a: "Las letras estilizadas (cursiva, negrita, gótica) solo cubren la A a la Z: «José» pasa a ser «Jose» estilizado y «Muñoz» se queda sin eñe. La solución clásica es texto normal con adornos — «✦José✦» conserva todo y se ve igual de decorado.",
        },
        {
          q: "¿Cambiar el nombre del grupo por uno con estilo rompe algo?",
          a: "No: el nombre del grupo es solo texto visible — las menciones, los mensajes antiguos y los silenciados siguen igual. Único consejo: en grupos grandes avisa antes de redecorar, que siempre hay alguien que pregunta qué pasó.",
        },
      ],
    },
  },
  "free-fire-name-generator": {
    es: {
      navName: "Nombres de Free Fire",
      h1: "Generador de nombres para Free Fire",
      title: "Generador de nombres para Free Fire — aprox. 6–12 caracteres",
      description:
        "Nombres bonitos para Free Fire: marcos ꧁꧂, negrita y contorno, en vivo al escribir y copia con un toque; el apodo admite aprox. 6–12 caracteres.",
      platform: "Free Fire",
      intro: [
        "꧁ACE꧂, ★彡sniper彡★, 𝗦𝗛𝗔𝗗𝗢𝗪 — los marcos gamer son el idioma común de los IDs de shooters. Escribe tu nombre, mira los estilos y cópialo hacia el cambio de nombre.",
        "El cambio de nombre cuesta diamantes, así que decide aquí: guarda dos o tres candidatas con estrella y gasta un solo intento en la que pase la validación.",
      ],
      limits: [
        { label: "Apodo", value: "Aprox. 6–12 caracteres según la versión" },
        { label: "Costo del cambio", value: "Cuesta diamantes u otro dinero del juego — mira la vista previa antes de gastar" },
        { label: "Validación", value: "Lista blanca según la versión; los fallos dicen «caracteres no válidos»" },
      ],
      compat: [
        "La mayoría de las versiones acepta los marcos comunes ꧁꧂ ༺༻ ★彡彡★",
        "Marcas combinantes (tachado/zalgo): rechazadas en los servidores más estrictos",
        "Cuentas de competitivo: los torneos exigen nombres planos",
        "Búsqueda de amigos: los IDs con estilo se resisten a la búsqueda exacta — comparte tu cadena de ID",
      ],
      examples: ["꧁ACE꧂", "★彡sniper彡★", "𝗦𝗛𝗔𝗗𝗢𝗪", "♛rey♛", "⚡storm⚡"],
      steps: [
        "Genera candidatas aquí y guarda las dos mejores con estrella.",
        "Abre el juego → inventario → tarjeta de cambio de nombre → escribe el nombre nuevo.",
        "Pega la primera candidata; si el filtro la rechaza, usa la de respaldo.",
        "Arma squad y pide a un compañero que revise tu nombre en la lista.",
      ],
      extraSections: [
        {
          heading: "Clanes, tildes y el filtro del juego",
          paragraphs: [
            "La cultura de clanes de Free Fire en Latinoamérica tiene su propio código: etiqueta entre corchetes y nombre estilizado — «[𝐌𝐅] 𝗦𝗛𝗔𝗗𝗢𝗪», «༺𝘴𝘰𝘤𝘪𝘦𝘥𝘢𝘥༻». Con unos 6–12 caracteres de nick, la etiqueta y el nombre compiten por espacio: muchos jugadores llevan la etiqueta completa en el Discord del clan y reservan el nick para el estilo.",
            "Dos avisos de la región: primero, las letras estilizadas no traen tildes ni eñes — los nicks de FF van sin tilde de fábrica, y si el tilde te importa, este no es el lugar. Segundo, tras cada actualización el filtro de caracteres se ajusta: un nombre que ayer entraba puede rechazarse hoy. Guarda aquí dos candidatas con estrella para tener repuesto cuando eso pase.",
          ],
          links: [{ slug: "game-name-generator", label: "Nombres para juegos" }],
        },
      ],
      faq: [
        {
          q: "¿Me pueden banear por un nombre con estilo?",
          a: "No: los caracteres son texto, no trucos. Los baneos apuntan a conductas y palabras ofensivas; un fallo de validación simplemente rechaza el guardado.",
        },
        {
          q: "¿Por qué mi nombre falló con «caracteres no válidos»?",
          a: "Ese servidor valida con lista blanca y tu símbolo no está en ella. Elige un marco más común o quita adornos en los servidores más estrictos.",
        },
        {
          q: "¿Los nombres de torneo permiten estilos?",
          a: "No: los nombres registrados en competencias siguen las reglas del torneo, normalmente letras y dígitos planos. Deja los estilos para tu ID de emparejamiento.",
        },
        {
          q: "¿Puedo usar ñ o tildes en mi nick de Free Fire?",
          a: "El campo acepta texto normal con ñ y tildes, pero los alfabetos estilizados no las incluyen: «Sofía» convertida pasa a «Sofia» estilizada. En FF lo normal es el nick sin tilde; si la ortografía te importa, déjala para el nombre del clan en Discord y decora el nick plano con marcos ꧁꧂.",
        },
        {
          q: "Tras una actualización mi nombre dejó de validar, ¿qué hago?",
          a: "Pasa seguido: los parches ajustan la lista blanca de caracteres y algún símbolo que entraba deja de entrar. No es baneo ni error tuyo. Genera dos candidatas nuevas con marcos comunes (꧁꧂ ༺༻ ★) y cambia cuando el juego lo permita — el cambio cuesta diamantes, así que valida bien la primera vez.",
        },
      ],
    },
  },

  "game-name-generator": {
    es: {
      navName: "Nombres gamer",
      h1: "Generador de nombres para juegos",
      title: "Nombres para juegos — generador con marcos y símbolos",
      description:
        "Nombres gamer con marcos ꧁꧂, estilos Unicode y símbolos para cualquier juego — el campo suele pedir unos 6–16 caracteres. Vista previa, copia con un toque.",
      platform: "Juegos",
      intro: [
        "꧁ACE꧂, ♛ʀᴇʏ♛, 𝗦𝗧𝗢𝗥𝗠 — la gramática universal del nick gamer, igual en shooters, MOBA y gacha. Escribe tu nombre, elige un estilo y cópialo en la pantalla de cambio de nombre.",
        "El soporte varía por juego: la mayoría acepta los marcos comunes y las whitelist rechazan los exóticos. Cambiar de nombre suele costar monedas o tarjetas — guarda candidatas aquí antes de gastar.",
      ],
      limits: [
        { label: "Nick típico", value: "Unos 6–16 caracteres según el juego — manda el contador del juego" },
        { label: "Costo de cambio", value: "Tarjetas o moneda en la mayoría; prueba aquí antes de gastar" },
        { label: "Validación", value: "Whitelist en algunos títulos; el rechazo avisa «caracteres no válidos»" },
      ],
      compat: [
        "Shooters y MOBA: marcos comunes ꧁꧂ ༺༻ ★彡彡★ casi siempre aceptados",
        "Juegos anime: los símbolos pasan, pero los marcos suaves combinan mejor con el arte",
        "Cuentas de competición: solo letras y dígitos planos, por regla de torneo",
        "Búsqueda de amigos: los IDs estilizados cuestan hallar — comparte el código de jugador",
      ],
      examples: ["꧁ᴀᴄᴇ꧂", "♛ʀᴇʏ♛", "𝗦𝗡𝗜𝗣𝗘𝗥", "⚡ᴛᴏʀʙᴇɴ⚡", "꧔꧇1v5꧇꧕"],
      steps: [
        "Escribe tu nombre de juego y guarda 2–3 candidatas con estrella.",
        "Abre la pantalla de cambio de nombre y pega la primera.",
        "Si el filtro la rechaza, prueba la siguiente — no discutas con la whitelist.",
        "Pide a un compañero que confirme cómo se ve tu ID en la lista.",
      ],
      extraSections: [
        {
          heading: "Chidos, pro o guapos: el mismo nick en cada país",
          paragraphs: [
            "El español juega en todo el continente y cada país busca lo mismo con otra palabra: en México son «nombres chidos para juegos», en Argentina «nombres pro», en Colombia «nombres gamer con símbolos», en España «nombres guapos» — y todos terminan necesitando lo mismo: ꧁ ꧂, versalitas y una palabra corta que sobreviva al filtro del juego.",
            "Lo que sí cambia por región es el peso de cada juego: Free Fire manda en Latinoamérica, Roblox entre los más chicos, y el esports de PC pide nicks planos por regla de torneo. Diseña el nick para el juego más estricto de tu rotación y los demás lo aceptarán sin quejarse.",
          ],
          links: [{ slug: "free-fire-name-generator", label: "Nombres de Free Fire" }],
        },
      ],
      faq: [
        {
          q: "¿Por qué algunos juegos rechazan nombres con estilo?",
          a: "Los filtros anti-suplantación usan whitelist de caracteres permitidos; todo lo demás se rechaza. Es un bloqueo de guardado, no un baneo — cambia a caracteres planos.",
        },
        {
          q: "¿Un nombre con estilo puede parecerse al de un admin y causar problemas?",
          a: "Suplantar a administradores o moderadores es una infracción por sí misma — los caracteres estilizados no te protegen. Nunca decores un nombre para que parezca oficial.",
        },
        {
          q: "Un nombre para muchos juegos — ¿cómo lo elijo?",
          a: "Diséñalo para el juego más estricto que juegues (límite más corto, whitelist más dura); en los demás entrará solo.",
        },
        {
          q: "¿Los adornos cuentan dentro del límite de 6–16 caracteres?",
          a: "Sí — cada símbolo es un carácter, así que ꧁ACE꧂ cuesta 7, no 3. Primero arma el nombre base y añade marco solo si el contador del juego tiene espacio.",
        },
        {
          q: "¿El generador es gratis? ¿Necesito cuenta?",
          a: "Gratis, sin cuenta y sin instalar nada — los nombres con estilo son caracteres Unicode que copias y pegas tú mismo. Lo único que cuesta dinero queda dentro del juego, como las tarjetas de cambio de nombre.",
        },
        {
          q: "¿Qué estilos quedan bien en juegos anime o bonitos?",
          a: "Marcos suaves — ♡nombre♡, ✿nombre✿, versalitas — combinan mejor con ese arte que las pilas pesadas de shooter. Validan igual que cualquier otro carácter; la diferencia es puramente estética.",
        },
        {
          q: "¿Los símbolos funcionan igual en todos los juegos?",
          a: "No: los juegos móviles suelen ser flexibles (Free Fire y Roblox aceptan los marcos comunes), mientras que varios títulos de PC con matchmaking validan con lista blanca estricta. Regla práctica: arma el nick aquí y pruébalo en el juego más estricto que juegues antes de gastar tarjetas de cambio.",
        },
        {
          q: "¿Cómo escribo un nick con tilde, como «Ángel» o «Josué»?",
          a: "Los alfabetos estilizados solo cubren la A a la Z sin tildes: «Ángel» pasa a «Angel» estilizado. En los IDs eso va de fábrica — casi nadie lleva tilde en el nick. Si el tilde es parte de tu marca, déjalo en la bio o el perfil social en texto normal, que ahí sí se conserva.",
        },
      ],
    },
  },
};
