// Brazilian Portuguese platform pages, populated with hand-written copy.
// Instagram, WhatsApp, TikTok, Roblox and Free Fire. Limits are "about"
// values — the platform's own counter is always the source of truth.
// See platform-pages-en.ts for the reference.

import type { Locale } from "../i18n";
import type { PlatformPageCopy } from "../platform-pages";

export const platformPagesPtBr: Record<string, { [L in Locale]?: PlatformPageCopy }> = {
  "instagram-fonts": {
    "pt-br": {
      navName: "Fontes do Instagram",
      h1: "Gerador de Fontes para Instagram",
      title: "Gerador de Fontes para Instagram — nome 30 e bio 150",
      description:
        "Ⓘⓝⓢⓣⓐ — letras fancy para sua bio e legendas do Instagram. 180+ estilos Unicode, prévia ao vivo, copie num toque. Grátis.",
      platform: "Instagram",
      intro: [
        "O nome de exibição e a bio do Instagram aceitam caracteres Unicode estilizados — 𝓈𝓊𝓃𝓈ℯ𝓉 e ｖａｐｏｒｗａｖｅ são clássicos da IG. Digite abaixo, veja a prévia ao vivo, toque para copiar.",
        "O limite é o seu @: o nome de usuário aceita só letras, números, pontos e sublinhados — caracteres estilizados são rejeitados. Deixe os estilos para o nome e a bio; @ e hashtags ficam simples.",
      ],
      limits: [
        { label: "Nome de exibição", value: "30 caracteres, símbolos estilizados contam" },
        { label: "Bio", value: "150 caracteres, aceita quebras de linha e caracteres estilizados" },
        { label: "@usuário", value: "Só letras/números/pontos/sublinhados — nada de caracteres estilizados" },
      ],
      compat: [
        "Nome de exibição: cursiva, fullwidth e molduras todas funcionam",
        "Bio: caracteres estilizados aceitos; combine com quebras de linha para montar o layout",
        "Texto em Stories/Reels: usa o sistema de fontes do app — não tem a ver com estilos de caractere",
        "Hashtags: caracteres estilizados quebram a correspondência — deixe as tags simples",
      ],
      examples: ["𝓈𝓊𝓃𝓈ℯ𝓉", "ｖａｐｏｒｗａｖｅ", "୨୧melody୨୧", "♡verão♡", "ᴍɪʟᴋ ᴛᴇᴀ"],
      steps: [
        "Abra o Instagram → Editar perfil → Nome ou Bio.",
        "Gere as candidatas aqui — cursiva e fullwidth são os clássicos da IG.",
        "Cole e confira os contadores de 30/150 caracteres.",
        "Depois de salvar, faça uma busca por você mesmo — mantenha uma versão simples na bio para ser encontrado.",
      ],

      extraSections: [
        {
          heading: "Nomes com acento: José, Vitória e a regra do A ao Z",
          paragraphs: [
            "No Brasil, tudo tem acento — José, Vitória, Conceição, até cidade tipo São Paulo — e aqui mora o detalhe: os alfabetos estilizados (cursiva, negrito, gótico) só cobrem as letras de A a Z sem acento. Na conversão, o é cai fora e José vira Jose; às vezes o acento reaparece torto sobre outra letra. Não é defeito do gerador: o Unicode simplesmente não tem versão estilizada para letra acentuada.",
            "Resolve de três jeitos. Um: nome em texto comum com decoração em volta — ✦José✦ guarda o acento porque as letras são normais. Dois: soltar o acento e ficar com Jose, praxe antiga em apelido brasileiro na internet. Três, o híbrido que a gente recomenda: Nome do perfil estilizado sem acento e a grafia completa na bio, para quem procura te encontrar.",
          ],
          links: [
            { slug: "cursive-fonts", label: "Fontes cursivas para testar com nomes sem acento" },
            { slug: "aesthetic-fonts", label: "Estilos aesthetic para a bio completa" },
          ],
        },
      ],
      faq: [
        {
          q: "Nome e @usuário — qual a diferença?",
          a: "O @usuário é o seu login e o seu identificador de busca, só com caracteres simples. O Nome é a linha de exibição, 30 caracteres com estilos permitidos. Fontes estilizadas valem só para o Nome e a Bio.",
        },
        {
          q: "Riscado funciona na bio?",
          a: "Os caracteres colam normalmente, mas a renderização da IG pode desalinhar marcas de combinação. Para layout de bio prefira estilos de glifo inteiro, como cursiva e fullwidth.",
        },
        {
          q: "Um nome estilizado atrapalha as marcações?",
          a: "Não — as @menções casam com o @usuário, que não muda quando o nome de exibição é estilizado.",
        },
        {
          q: "Caracteres estilizados gastam mais rápido os meus 30/150 caracteres?",
          a: "Em geral não — letras em cursiva, negrito e fullwidth contam uma a uma, igual às letras comuns. Alguns símbolos pesados podem contar como largura de exibição 2, então confira o contador da própria IG depois de colar.",
        },
        {
          q: "Fontes estilizadas funcionam em Stories ou Reels?",
          a: "Não como estilos de caractere — o texto de Stories e Reels usa o menu de fontes do próprio Instagram, separado do que você cola. O Unicode estilizado pertence ao Nome e à Bio; nos Stories, escolha entre os estilos nativos.",
        },
        {
          q: "Essa ferramenta de fontes para Instagram é grátis?",
          a: "Sim — grátis, sem cadastro, e nada é instalado ou conectado à sua conta. Você copia os caracteres aqui e cola você mesmo no Instagram.",
        },
        {
          q: "Por que o acento do meu nome some quando eu estilizo?",
          a: "Porque os alfabetos estilizados só cobrem as 26 letras sem acento — não existe É cursivo nem Ã em negrito. O conversor troca letra por letra e o acento fica sem assento. Para não perder, decore o texto normal (✦Vitória✦) ou adote a versão sem acento, que é o padrão em nickname por aqui.",
        },
        {
          q: "E o ç de Conceição? Também some na conversão?",
          a: "Some junto — a cedilha não tem versão estilizada nesses alfabetos. Vale a mesma saída do José: símbolos em volta do texto normal preservam o ç, e Conceicao sem cedilha é coisa comum em @ e nickname. Se o ç for inegociável, deixe o nome simples e invista o estilo em outra parte da bio.",
        },
      ],
    },
  },
  "whatsapp-fonts": {
    "pt-br": {
      navName: "Fontes do WhatsApp",
      h1: "Gerador de Fontes para WhatsApp",
      title: "Gerador de Fontes para WhatsApp — nome ~25 e recado ~139",
      description:
        "Fontes bonitas para o WhatsApp: nome com cerca de 25 e recado com cerca de 139; renderiza ao digitar e copia com um toque. As mensagens mantêm o estilo.",
      platform: "WhatsApp",
      intro: [
        "O nome do perfil e o recado do WhatsApp aceitam caracteres Unicode estilizados, e as mensagens mantêm o estilo de ponta a ponta porque tudo é texto comum. Digite abaixo, toque para copiar.",
        "Decore com moderação — o WhatsApp é onde moram sua família e seus colegas de trabalho. Molduras finas e versalete envelhecem melhor do que pilhas gamer pesadas.",
      ],
      limits: [
        { label: "Nome do perfil", value: "Cerca de 25 caracteres" },
        { label: "Recado", value: "Cerca de 139 caracteres" },
        { label: "Mensagens", value: "Cerca de 65.536 caracteres — texto estilizado conta normalmente" },
      ],
      compat: [
        "Nome do perfil: caracteres estilizados aceitos",
        "Recado: aceito, aparece no seu cartão de contato",
        "Mensagens: o estilo sobrevive até o fim — o caractere é o estilo",
        "Grupos: seu nome aparece em cada grupo; mantenha-o reconhecível nos grupos de trabalho",
      ],
      examples: ["𝓈𝓊𝓃𝓈ℯ𝓉", "★彡drifter彡★", "✧foco✧", "⋆o n l i n e⋆", "『modo tranquilo』"],
      steps: [
        "Abra o WhatsApp → Configurações → seu perfil → Nome (ou Recado).",
        "Gere as candidatas aqui e copie uma.",
        "Cole no campo e salve.",
        "Pergunte a um contato como ficou — Androids antigos são os campeões dos quadradinhos.",
      ],

      extraSections: [
        {
          heading: "Brasil, país do WhatsApp: bom dia, grupos da família e recado",
          paragraphs: [
            "O Brasil é o maior mercado do WhatsApp do planeta — o app virou canal de família, da igreja e do trabalho ao mesmo tempo. Daí a cena mais brasileira que existe: a rodada de bom dia com figurinha brilhante e texto enfeitado. Um ✧bom dia✧ estilizado ou um nome de perfil decorado conversa com essa cultura, porque o estilo viaja no próprio caractere e chega inteiro do outro lado.",
            "Para estilizar o nome do grupo — ✨Família Amor Eterno✨, por exemplo — só quem é admin pode editar as informações do grupo. Não é o seu caso? Gere aqui a versão pronta e mande para um admin colar. Já nos grupos de trabalho, vale o contrário: seu nome de perfil reconhecível e texto puro nas mensagens, estilo guardado para o recado.",
          ],
          links: [
            { slug: "cute-fonts", label: "Estilos fofos para o grupo da família" },
            { slug: "bold-fonts", label: "Negrito e estilos firmes para avisos" },
          ],
        },
      ],
      faq: [
        {
          q: "Fontes estilizadas funcionam nas mensagens do WhatsApp?",
          a: "Sim — melhor que na maioria dos apps, porque o estilo está nos próprios caracteres. A sintaxe nativa do WhatsApp (*negrito* _itálico_) é outra camada e continua funcionando sem conflito.",
        },
        {
          q: "Um nome estilizado confunde meus contatos?",
          a: "Pode — as pessoas procuram contatos pelo nome, e um nome decorado pode não ser encontrado. Deixe seu nome real localizável no recado.",
        },
        {
          q: "E nos grupos de família e de trabalho?",
          a: "Vale a mesma dica para todos os grupos: no trabalho, prefira o nome real com um toque leve (versalete ou moldura fina) para ser reconhecido de cara; guarde os visuais mais chamativos para os grupos de amigos.",
        },
        {
          q: "Misturar caracteres estilizados com a formatação nativa dá conflito?",
          a: "Não — *negrito* e _itálico_ são sintaxe em volta de texto comum, e os caracteres estilizados não interferem nela. Dá para combinar os dois na mesma mensagem sem problema.",
        },
        {
          q: "Por que meu nome aparece como quadradinhos para alguns contatos?",
          a: "O celular deles não tem as fontes para esses glifos — Androids antigos são os campeões. Pergunte a um contato como ficou antes de valer e mantenha uma versão mais simples favoritada como reserva.",
        },
        {
          q: "Leitores de tela leem nomes estilizados do WhatsApp?",
          a: "Eles tentam, mas 𝓂𝒾𝓁𝓀 𝓉𝑒𝒶 pode sair como uma lista de letras “cursivas”. Reserve os estilos para o nome do perfil e o recado; escreva mensagens que precisam ser entendidas em texto comum.",
        },
        {
          q: "Quem pode colocar fonte estilizada no nome do grupo?",
          a: "Só um admin do grupo — a edição das informações é restrita a quem tem o cargo. Para renomear o grupo da família para ✨Família Amor Eterno✨, gere a versão aqui e mande um admin colar. Em grupo de trabalho, sugira manter o nome como o RH criou e deixe a decoração para o seu recado.",
        },
        {
          q: "O bom dia estilizado chega bonito para todo mundo do grupo?",
          a: "Chega — o estilo está nos próprios caracteres, então a mensagem renderiza decorada em qualquer celular que conheça os glifos. Com tia e vovó no grupo, prefira molduras leves (✧ ★ ♡), que renderizam bem até em aparelho mais velho, e mantenha o recado do perfil limpo para quem precisar te identificar rápido.",
        },
      ],
    },
  },
  "tiktok-fonts": {
    "pt-br": {
      navName: "Fontes do TikTok",
      h1: "Gerador de Fontes para TikTok",
      title: "Gerador de Fontes para TikTok — nickname ~24 e bio ~80",
      description:
        "𝗧𝗶𝗸𝗧𝗼𝗸 — letras que se destacam em legendas e bios. 180+ estilos, prévia ao vivo, copie num toque. Grátis.",
      platform: "TikTok",
      intro: [
        "Nicknames do TikTok aceitam caracteres Unicode estilizados, e a bio aceita a maioria dos estilos. Digite seu nickname abaixo — molduras gamer, cursiva, fullwidth — e toque para copiar.",
        "Fique de olho no limite: o seu @ só aceita caracteres simples, e hashtags com caracteres estilizados não são encontradas. Os estilos pertencem ao nickname e à bio.",
      ],
      limits: [
        { label: "Nickname", value: "Cerca de 24 caracteres — confie no contador da tela de edição" },
        { label: "Bio", value: "Cerca de 80 caracteres, símbolos estilizados contam" },
        { label: "@", value: "Só letras/números/pontos/sublinhados — nada de caracteres estilizados" },
      ],
      compat: [
        "Nickname: caracteres estilizados funcionam; a edição de nickname tem limite de frequência",
        "Bio: a maioria dos estilos ok; marcas de combinação pesadas podem quebrar em Androids antigos",
        "Comentários: aceitos, mas paredes de símbolos podem ser recolhidas",
        "Busca: nicknames estilizados podem não casar na busca exata — deixe um apelido simples na bio",
      ],
      examples: ["꧁estrela꧂", "ｖａｐｏｒｗａｖｅ", "𝓈𝓊𝓃𝓈ℯ𝓉", "★彡hype彡★", "♡mel♡"],
      steps: [
        "Abra o TikTok → Perfil → Editar perfil → Nome.",
        "Gere as candidatas aqui e favorite duas ou três.",
        "Cole no campo de nome e acompanhe o contador.",
        "Salve e abra seu perfil em outro aparelho para conferir a renderização.",
      ],

      extraSections: [
        {
          heading: "Fandom brasileiro: bio enfeitada, nickname curto e a regra do acento",
          paragraphs: [
            "O Brasil está entre os maiores mercados do TikTok do mundo, e a cultura de fandom transborda para a bio: coração, estrela, versalete e o nome do idol com moldura. Com cerca de 24 caracteres de nickname, estilo bom é estilo compacto — ♡nome♡ e letras pequenas rendem mais do que molduras compridas que devoram metade do espaço.",
            "Vale a regra do acento para os nomes daqui: Vitória estilizada perde o é e vira Vitoria, porque os alfabetos estilizados só cobrem A a Z sem acento; Sofia, que não tem acento, passa limpa. Ou entregue o apelido sem acento — leitura natural por aqui — ou preserve a grafia completa na bio, com símbolos em volta do texto normal.",
          ],
          links: [
            { slug: "cute-fonts", label: "Estilos fofos para bio de fandom" },
            { slug: "small-fonts", label: "Letras pequenas que economizam os 24 caracteres" },
          ],
        },
      ],
      faq: [
        {
          q: "Um nickname estilizado derruba meu alcance?",
          a: "Não — caracteres estilizados são texto comum; alcance depende do conteúdo. O preço real é a busca: um nickname estilizado pode não casar na busca exata, então coloque uma versão simples na bio.",
        },
        {
          q: "Posso usar fontes estilizadas nas legendas?",
          a: "Pode, as legendas aceitam os caracteres. Mas as hashtags precisam ficar simples, senão a tag não é resolvida.",
        },
        {
          q: "Por que meu nome não salvou?",
          a: "O TikTok valida nicknames com uma lista de bloqueio, e alguns símbolos exóticos a ativam. Troque a decoração por uma mais segura (♡ ★ 『』) e tente de novo.",
        },
        {
          q: "Por que meu nickname aparece com quadradinhos em Androids antigos?",
          a: "Esses aparelhos não têm fontes para os estilos mais pesados — marcas de combinação e pilhas raras falham primeiro. Cursiva, negrito e molduras comuns (꧁꧂ ★ ♡) sobrevivem na maior variedade de celulares.",
        },
        {
          q: "Caracteres estilizados contam mais no limite do nickname ou da bio?",
          a: "Normalmente um cada — mas alguns símbolos pesados contam como largura de exibição 2. Com cerca de 24 caracteres de nome, acompanhe o contador da tela de edição antes de salvar.",
        },
        {
          q: "De quanto em quanto tempo posso trocar meu nickname no TikTok?",
          a: "A edição de nickname tem limite de frequência, então um salvamento que falha pode te deixar esperando por um tempo. Decida aqui primeiro, favorite duas candidatas e cole só a que você mais confia.",
        },
        {
          q: "Vitória estilizada vira o quê? E nome sem acento tipo Sofia?",
          a: "Vitória perde o acento e vira Vitoria — cursiva, negrito e companhia só cobrem letras de A a Z limpas. Sofia já nasce pronta: todas as letras existem nos alfabetos estilizados e nada se perde. Se o acento for marca registrada, deixe Vitória em texto comum na bio, decorada com ♡ ★, e use a versão curta no nickname.",
        },
        {
          q: "Fan account pode usar nome estilizado?",
          a: "Pode — caracteres estilizados são texto comum e não infringem regra nenhuma da plataforma. O cuidado é de espaço e de busca: com cerca de 24 caracteres, molduras de fandom grandes comem o nome do idol, e um nickname todo decorado pode dificultar o pessoal de te achar. Deixe uma pista simples na bio.",
        },
      ],
    },
  },
  "roblox-name-generator": {
    "pt-br": {
      navName: "Nomes do Roblox",
      h1: "Gerador de Nomes para Roblox",
      title: "Gerador de Nomes para Roblox — exibição 3–20 e @ 3–20",
      description:
        "Nomes bonitos para o Roblox: negrito, cursiva e vazado no nome de exibição (3–20). Renderiza ao digitar e copia com um toque; o @usuário continua simples.",
      platform: "Roblox",
      intro: [
        "O Roblox tem dois nomes: o @usuário (caracteres simples, único) e o nome de exibição (o que os outros veem). Os caracteres estilizados vão no nome de exibição — digite abaixo e toque para copiar.",
        "O Roblox valida nomes com um filtro, e os caracteres estilizados passam de forma irregular. Sempre cole um teste na tela de configurações antes de confirmar a troca.",
      ],
      limits: [
        { label: "Nome de exibição", value: "3–20 caracteres; trocas podem ter limite de frequência" },
        { label: "@usuário", value: "3–20 caracteres, só letras/números/sublinhado" },
        { label: "Validação", value: "O Roblox filtra nomes — caracteres estilizados podem ser recusados" },
      ],
      compat: [
        "Nome de exibição: negrito/cursiva/vazado costumam passar na validação",
        "Marcas de combinação (riscado, zalgo): costumam ser recusadas — evite no nome principal",
        "@usuário: só caracteres simples, nunca aceita estilos",
        "Busca: amigos te encontram pelo @usuário exato — mantenha-o fácil de compartilhar",
      ],
      examples: ["𝐒𝐡𝐚𝐝𝐨𝐰", "ᴘʀᴏxʏ", "⚡Blitz⚡", "꧁ACE꧂", "𝕊𝕡𝕒𝕣𝕜"],
      steps: [
        "Abra o Roblox → Configurações → Informações da conta → Nome de exibição.",
        "Gere as candidatas aqui; mantenha 2–3 favoritas de reserva.",
        "Cole, passe no filtro, salve.",
        "Se recusar, passe para a próxima candidata em vez de fuçar nos símbolos.",
      ],

      extraSections: [
        {
          heading: "O maior cenário do Roblox mora no Brasil: @ travado, exibição livre",
          paragraphs: [
            "O Brasil tem uma das maiores comunidades de Roblox do mundo, e o primeiro limite é o @usuário: só letras, números e sublinhado, de 3 a 20 caracteres — nem caractere estilizado, nem acento. O @ não aceita João, aceita joao. Tudo o que brilha fica para o nome de exibição, o “Exibir Como” da conta, que é o que aparece para a galera nos servidores.",
            "É lá que os estilos entram, junto com os nomes dos grupos. Nas comunidades BR de roleplay — as famílias do Berry Avenue são o exemplo clássico — o grupo inteiro combina o mesmo estilo para pai, mãe e filhos. Como o filtro do Roblox recusa decoração exótica, valide aqui antes e deixe candidatas simples de reserva.",
          ],
          links: [
            { slug: "bold-fonts", label: "Negrito e gótico que passam com frequência no filtro" },
            { slug: "cute-fonts", label: "Estilos fofos para família de roleplay" },
          ],
        },
      ],
      faq: [
        {
          q: "Por que meu nome estilizado foi rejeitado?",
          a: "O Roblox passa os nomes por um filtro que rejeita caracteres fora do conjunto permitido — marcas de combinação são as vítimas mais comuns. Estilos de glifo inteiro (negrito, cursiva) passam com mais frequência.",
        },
        {
          q: "Meu @usuário é afetado?",
          a: "Nunca — @usuários são simples por definição. Estilos só vão no nome de exibição.",
        },
        {
          q: "Com que frequência posso trocar o nome de exibição?",
          a: "O Roblox limita a frequência das trocas de nome de exibição, então decida aqui primeiro e gaste uma tentativa na sua favorita.",
        },
        {
          q: "Caracteres estilizados gastam os 20 caracteres do nome de exibição?",
          a: "Sim — letras estilizadas contam uma a uma no limite de 3–20, igual às simples. Uma moldura como ⚡…⚡ adiciona 2, então planeje as decorações dentro do total.",
        },
        {
          q: "Meus amigos continuam me encontrando com o nome de exibição estilizado?",
          a: "Sim — a busca e os pedidos de amizade casam com o @usuário, que continua simples. O nome de exibição é só o que as pessoas veem; compartilhe o @usuário, não a versão estilizada.",
        },
        {
          q: "Essa ferramenta pede meu login do Roblox?",
          a: "Não — nunca pede credenciais e não se conecta a nada. Você gera e copia os nomes aqui e cola você mesmo na tela de configurações do Roblox.",
        },
        {
          q: "Consigo acento no @ do Roblox, tipo joãozinho?",
          a: "Não — o @usuário aceita apenas letras sem acento, números e sublinhado, então João vira joao já no cadastro. O acento só existe em texto comum, e mesmo no nome de exibição os estilos não o acompanham. Por isso nick brasileiro no Roblox roda sem acento mesmo, e ninguém estranha.",
        },
        {
          q: "E no Berry Avenue e nas famílias de roleplay, vale nome estilizado?",
          a: "Vale nas mesmas frentes de sempre: nome de exibição e nome do grupo, nunca no @. O filtro do Roblox manda em todo servidor, então negrito, cursiva e vazado são a aposta mais segura. Combine o padrão da família no chat do grupo e cada membro cola a versão aprovada no próprio perfil.",
        },
      ],
    },
  },
  "free-fire-name-generator": {
    "pt-br": {
      navName: "Nomes do Free Fire",
      h1: "Gerador de Nome para Free Fire",
      title: "Nomes para Free Fire — gerador, aprox. 6–12 caracteres",
      description:
        "Nomes bonitos para o Free Fire: molduras ꧁꧂, negrito e vazado, que aparecem ao digitar e copiam com um toque. O nickname aceita aprox. 6–12 caracteres.",
      platform: "Free Fire",
      intro: [
        "꧁ACE꧂, ★彡sniper彡★, 𝐒𝐡𝐚𝐝𝐨𝐰 — molduras gamer são o idioma comum dos IDs de shooter, e o Free Fire não é exceção. Digite seu nome, veja os estilos, copie para a tela de renomear.",
        "Trocar de nome custa moeda do jogo, então decida aqui: favorite duas ou três candidatas e gaste uma tentativa só na que passar na validação.",
      ],
      limits: [
        { label: "Nickname", value: "Aprox. 6–12 caracteres" },
        { label: "Custo da troca", value: "Moeda do jogo / diamantes — veja a prévia antes de gastar" },
        { label: "Validação", value: "Lista branca de caracteres; falhas avisam “caracteres inválidos”" },
      ],
      compat: [
        "Molduras comuns ꧁꧂ ★彡彡★ costumam passar na validação",
        "Marcas de combinação (riscado/zalgo): recusadas — evite",
        "Nome curto rende mais: com 6–12 caracteres, duas letras + ꧁꧂ encaixam perfeito",
        "Busca de amigos: IDs estilizados dificultam a busca exata — compartilhe sua string de ID",
      ],
      examples: ["꧁ACE꧂", "★彡sniper彡★", "𝐒𝐡𝐚𝐝𝐨𝐰", "꧁Líder꧂", "『elite』"],
      steps: [
        "Gere as candidatas aqui e favorite as duas melhores.",
        "Abra o jogo → perfil → trocar nome → digite o novo nome.",
        "Cole a primeira candidata; se o filtro recusar, use a reserva.",
        "Entre na squad e peça para um colega conferir seu nome na lista.",
      ],

      extraSections: [
        {
          heading: "Free Fire no Brasil: tag de clã, nick curto e a lista branca da Garena",
          paragraphs: [
            "O Free Fire é fenômeno nacional — o Brasil está entre os maiores mercados do jogo no mundo — e a cultura de clã explica boa parte do visual do nick por aqui. A tag entre colchetes na frente do nome, tipo [𝐌𝐅], é tradição que identifica a squad no lobby e na lista de abates. Com nick de cerca de 6–12 caracteres, a fórmula clássica é tag curta + nome curto + moldura.",
            "Dois avisos de quem joga por aqui: a Garena ajusta a lista branca de caracteres a cada atualização, então símbolo que validava no mês passado pode dar recusa hoje; e acento não tem vez no nick estilizado — Líder entra como 𝐋𝐢𝐝𝐞𝐫 sem acento ou Lider em texto comum. Favorite suas candidatas e reteste depois de cada update antes de gastar diamantes.",
          ],
          links: [
            { slug: "gothic-fonts", label: "Negrito e gótico para a tag do clã" },
            { slug: "fancy-numbers", label: "Números estilizados para tag e ID" },
          ],
        },
      ],
      faq: [
        {
          q: "Nome estilizado dá ban?",
          a: "Não — os caracteres são texto, não trapaça. Bans miram comportamento e palavras ofensivas; falha de validação só recusa o salvamento.",
        },
        {
          q: "Por que deu “caracteres inválidos”?",
          a: "O jogo só aceita caracteres de uma lista branca, e o seu símbolo não está nela. Escolha uma moldura mais comum ou solte as decorações.",
        },
        {
          q: "A troca de nome custa mesmo diamantes?",
          a: "A troca usa moeda do jogo, então veja a prévia aqui antes de gastar e leve uma candidata reserva para não queimar a tentativa.",
        },
        {
          q: "Como coloco a tag do clã no nick?",
          a: "Colchetes + letras estilizadas antes do nome, no estilo [𝐌𝐅]ACE. Cada símbolo conta no limite de 6–12 caracteres, então tag curta sobra espaço para o nick de verdade. Se o clã já tem tag definida, gere aqui as variações em negrito e gótico e passe para os membros colarem no jogo.",
        },
        {
          q: "Meu nick validava antes e agora dá recusa — foi update da Garena?",
          a: "Provavelmente sim — a lista branca de caracteres é ajustada a cada atualização, e símbolo que passava ontem pode ser barrado hoje. O nome salvo em geral continua, mas a próxima troca passa pelo filtro novo. Reteste as candidatas aqui antes de gastar a troca de nome.",
        },
      ],
    },
  },

  "game-name-generator": {
    "pt-br": {
      navName: "Nomes para jogos",
      h1: "Gerador de nomes para jogos",
      title: "Nomes para jogos — gerador com molduras e símbolos",
      description:
        "Nicks gamer com molduras ꧁꧂, estilos Unicode e símbolos para qualquer jogo — o campo costuma pedir de 6 a 16 caracteres. Prévia ao digitar, cópia em um toque.",
      platform: "Jogos",
      intro: [
        "꧁ACE꧂, ♛ʀᴇʏ♛, 𝗦𝗧𝗢𝗥𝗠 — a gramática universal do nick gamer, igual em shooters, MOBAs e gacha. Digite seu nome, escolha um estilo e copie na tela de troca de nome.",
        "O suporte varia por jogo: a maioria aceita molduras comuns e as whitelists recusam as exóticas. Trocar de nome costuma custar moedas ou cartas — salve candidatas aqui antes de gastar.",
      ],
      limits: [
        { label: "Nick típico", value: "De 6 a 16 caracteres por jogo — o contador do jogo manda" },
        { label: "Custo da troca", value: "Cartas ou moeda na maioria; teste aqui antes de gastar" },
        { label: "Validação", value: "Whitelist em alguns títulos; a recusa avisa «caracteres inválidos»" },
      ],
      compat: [
        "Shooters e MOBAs: molduras comuns ꧁꧂ ༺༻ ★彡彡★ quase sempre aceitas",
        "Jogos de anime: os símbolos passam, mas molduras suaves combinam melhor com a arte",
        "Contas de competição: só letras e números simples, por regra de torneio",
        "Busca de amigos: IDs estilizados são difíceis de achar — compartilhe o código de jogador",
      ],
      examples: ["꧁ᴀᴄᴇ꧂", "♛ʀᴇʏ♛", "𝗦𝗡𝗜𝗣𝗘𝗥", "⚡ᴛᴏʀʙᴇɴ⚡", "꧔꧇1v5꧇꧕"],
      steps: [
        "Digite seu nome de jogo e favorite 2–3 candidatas.",
        "Abra a tela de troca de nome e cole a primeira.",
        "Se o filtro recusar, teste a próxima — não brigue com a whitelist.",
        "Peça para um companheiro conferir como seu ID aparece na lista.",
      ],

      extraSections: [
        {
          heading: "Como o Brasil busca: nomes estéticos, nomes para ff e nomes de times",
          paragraphs: [
            "No Brasil, a caça ao nick tem três apelidos famosos. “Nomes estéticos” puxa para o lado suave e limpo — coração, versalete, letras pequenas. “Nomes para ff” é o universo Free Fire, com molduras ꧁꧂ e tag de clã. “Nomes de times” é a squad querendo visual igual para todo mundo. O mesmo gerador atende os três; o que muda é a família de estilo que você favorita.",
            "A regra de ouro segue de pé: desenhe o nick para o jogo mais rigoroso da sua lista — limite mais curto, lista branca mais dura — e ele entra nos outros sem ajuste. E não estranhe a falta de acento: nick de jogo no Brasil já nasce sem acento, então Tóxico vira Toxico e ninguém sente falta. Para times, feche a moldura e varie as letras — ꧁REY꧂, ꧁MAX꧂, ꧁LEO꧂.",
          ],
          links: [
            { slug: "free-fire-name-generator", label: "Nomes para ff com moldura e tag de clã" },
            { slug: "aesthetic-fonts", label: "Estilos aesthetic para nomes estéticos" },
          ],
        },
      ],
      faq: [
        {
          q: "Por que alguns jogos recusam nomes estilizados?",
          a: "Filtros anti-personificação usam whitelist de caracteres permitidos; todo o resto é recusado. É uma trava de salvamento, não um ban — volte a caracteres simples.",
        },
        {
          q: "Um nome estilizado pode parecer de admin e dar problema?",
          a: "Personificar administradores ou moderadores é infração por si só — os caracteres estilizados não te protegem. Nunca decore um nome para parecer oficial.",
        },
        {
          q: "Um nome para muitos jogos — como escolher?",
          a: "Desenhe para o jogo mais rigoroso que você joga (limite mais curto, whitelist mais dura); nos outros ele entra automaticamente.",
        },
        {
          q: "Os enfeites contam no limite de 6–16 caracteres?",
          a: "Sim — cada símbolo é um caractere, então ꧁ACE꧂ custa 7, não 3. Monte o nome base primeiro e só acrescente moldura se o contador do jogo tiver espaço.",
        },
        {
          q: "O gerador é grátis? Preciso de conta?",
          a: "Grátis, sem conta e sem instalar nada — nomes estilizados são caracteres Unicode que você mesmo copia e cola. O que custa dinheiro fica dentro do jogo, como as cartas de troca de nome.",
        },
        {
          q: "Quais estilos combinam com jogos de anime ou fofos?",
          a: "Molduras suaves — ♡nome♡, ✿nome✿, versalete — combinam melhor com essa arte do que as pilhas pesadas de shooter. Validam igual a qualquer outro caractere; a diferença é puramente estética.",
        },
        {
          q: "Como faço nomes de times iguais para a squad toda?",
          a: "Feche o visual primeiro: uma moldura combinada e o nome de cada membro dentro dela — ꧁REY꧂, ꧁MAX꧂, ꧁LEO꧂. Respeite o limite do jogo mais apertado da galera: se o mais exigente só aceita 6 caracteres, moldura + nome precisa caber nele. Gere a série aqui e mande cada um colar a sua no jogo.",
        },
        {
          q: "Nome estético é outra coisa diferente de nome gamer?",
          a: "No vocabulário daqui, “nome estético” aponta para o estilo suave — coração, versalete, letras pequenas e espaçadas — enquanto “nome para ff” remete às molduras de shooter. Nos bastidores é a mesma tecnologia: caracteres Unicode que validam igual em qualquer campo. Escolha pelo clima da squad, não por regra diferente.",
        },
      ],
    },
  },
};
