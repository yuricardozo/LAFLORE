// =============================================================================
//  LA FLORE PRESENTES — PAINEL DE CONTEÚDO
//  Arquivo: conteudo.js
//
//  ✅ Edite aqui qualquer texto, foto ou link do site.
//  ✅ Não é necessário tocar no index.html.
//
//  ──────────────────────────────────────────────────
//  COMO TROCAR UMA FOTO:
//    1. Salve a nova foto com o MESMO NOME do arquivo original.
//    2. Cole dentro da pasta  /imagens/
//    3. Atualize o navegador. Pronto — nenhuma linha de código precisa mudar!
//
//  Se preferir usar um nome diferente, troque o nome abaixo:
//    img: 'imagens/meu-novo-arquivo.jpg'
//
//  COMO TROCAR UM TEXTO:
//    Edite o texto entre aspas na linha correspondente.
//    Para quebrar linha use: <br>
// =============================================================================

const SITE = {

  // ---------------------------------------------------------------------------
  //  🏪 INFORMAÇÕES GERAIS
  // ---------------------------------------------------------------------------
  loja: {
    nome:        'La Flore Presentes',
    slogan:      'CRIAÇÃO · FLORES · PRESENTES',
    logo:        'LOGO/LOGO.png',   // ← troque o arquivo dentro de /imagens/
    anoFundacao: '2025',
    cidade:      'Sorriso - MT',
    copyright:   '© 2025 La Flore Presentes. Todos os direitos reservados.',
    rodape:      'Feito com 🌸 em Sorriso - MT',
  },

  // ---------------------------------------------------------------------------
  //  📱 CONTATO
  // ---------------------------------------------------------------------------
  contato: {
    whatsappSorriso: {
      numero:  '5566996392125',
      link:    'https://api.whatsapp.com/send/?phone=5566996392125&text&type=phone_number&app_absent=0',
      display: '(66) 99639-2125',
    },
    whatsappMatupa: {
      link:    'https://chat.whatsapp.com/FlQjsU5iFugBFVq1Gqs2XG',
      display: 'WhatsApp Matupá',
    },
    instagram: '#',   // cole aqui o link do Instagram
    facebook:  '#',   // cole aqui o link do Facebook
  },

  // ---------------------------------------------------------------------------
  //  🔗 MENU DE NAVEGAÇÃO
  // ---------------------------------------------------------------------------
  nav: [
    { label: 'Categorias',        href: '#categorias'     },
    { label: 'Flores',            href: '#flores'         },
    { label: 'Personalizados',    href: '#personalizados' },
    { label: '💍 Buquê de Noiva', href: '#noiva', destaque: true },
    { label: 'Sobre',             href: '#sobre'          },
    { label: 'Contato',           href: '#contato', cta: true },
  ],

  // ---------------------------------------------------------------------------
  //  🦸 HERO — seção principal
  // ---------------------------------------------------------------------------
  hero: {
    badge:      '🌸 Flores & Presentes Personalizados',
    titulo:     'Presentes que<br>tocam o <em>coração</em>',
    descricao:  'Criamos experiências únicas com flores frescas e presentes personalizados para tornar cada momento inesquecível.',
    btnPrimario:   { label: '💬 Fazer Pedido',  href: 'https://api.whatsapp.com/send/?phone=5566996392125' },
    btnSecundario: { label: 'Ver Catálogo →',   href: '#categorias' },

    // 4 fotos do mosaico lateral
    // → salve as fotos em /imagens/ com os nomes abaixo
    imagens: [
      { src: 'imagens/flores-1.jpg', alt: 'Buquê de flores'       },
      { src: 'imagens/flores-2.jpg', alt: 'Presente personalizado' },
      { src: 'imagens/flores-3.jpg', alt: 'Caixa de presente'      },
      { src: 'imagens/flores-4.jpg', alt: 'Arranjo floral'         },
    ],
  },

  // ---------------------------------------------------------------------------
  //  📊 BARRA DE ESTATÍSTICAS
  // ---------------------------------------------------------------------------
  stats: [
    { numero: '+5.000', label: 'Clientes Felizes'   },
    { numero: '+300',   label: 'Tipos de Presentes' },
    { numero: '2',      label: 'Lojas no MT'        },
    { numero: '100%',   label: 'Personalizados'     },
  ],

  // ---------------------------------------------------------------------------
  //  🗂️ CATEGORIAS
  // ---------------------------------------------------------------------------
  categorias: {
    titulo:    'O presente<br><em>perfeito</em> para cada momento',
    subtitulo: 'Do romântico ao corporativo, encontre aqui tudo para surpreender quem você ama.',
    items: [
      {
        nome:     'Buquês & Arranjos',
        sub:      'Rosas, gérberas, girassóis e mais',
        img:      'imagens/flores-5.jpg',
        href:     'https://api.whatsapp.com/send/?phone=5566996392125',
        destaque: true,   // esta ocupa 2 linhas de altura
      },
      {
        nome: 'Cestas Especiais',
        sub:  'Montadas com carinho',
        img:  'imagens/presentes-1-7.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        nome: 'Personalizados',
        sub:  'Feitos sob medida',
        img:  'imagens/presentes-1-2.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        nome: 'Chocolates & Doces',
        sub:  'Para adoçar o momento',
        img:  'imagens/flores-8.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        nome: 'Aniversários',
        sub:  'Celebre com estilo',
        img:  'imagens/flores-9.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        nome: 'Casamentos & Eventos',
        sub:  'Decorações especiais',
        img:  'imagens/buque.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        nome: 'Bebê & Maternidade',
        sub:  'Receba com amor',
        img:  'imagens/flores-11.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  //  🌸 GALERIA DE FLORES
  // ---------------------------------------------------------------------------
  galeria: {
    titulo:    'Nossas <em>Flores</em>',
    subtitulo: 'Selecionamos as flores mais belas e frescas para compor arranjos únicos e especiais.',
    items: [
      { src: 'imagens/flores-12.jpg', label: 'Rosas Premium'      },
      { src: 'imagens/flores-13.jpg', label: 'Tulipas Coloridas'  },
      { src: 'imagens/flores-14.jpg', label: 'Girassóis Alegres'  },
      { src: 'imagens/flores-15.jpg', label: 'Orquídeas Exóticas' },
      { src: 'imagens/flores-16.jpg', label: 'Lírios Delicados'   },
      { src: 'imagens/flores-17.jpg', label: 'Gérberas Vibrantes' },
      { src: 'imagens/flores-18.jpg', label: 'Bouquet Romântico'  },
      { src: 'imagens/flores-18.jpg', label: 'Arranjo Especial'   },
    ],
  },

  // ---------------------------------------------------------------------------
  //  ⭐ DIFERENCIAIS (seção fundo escuro)
  // ---------------------------------------------------------------------------
  diferenciais: {
    titulo:    'Feito com <em>amor</em> e dedicação',
    subtitulo: 'Cada detalhe é pensado para que seu presente chegue perfeito e encante quem você ama.',
    items: [
      {
        icone:  '🌹',
        titulo: 'Flores Sempre Frescas',
        texto:  'Trabalhamos com flores de alta qualidade, selecionadas diariamente para garantir frescor e beleza.',
      },
      {
        icone:  '🎁',
        titulo: '100% Personalizado',
        texto:  'Cada presente é único. Customizamos cores, mensagens, embalagens e detalhes especiais.',
      },
      {
        icone:  '🚀',
        titulo: 'Entrega Rápida',
        texto:  'Entregamos com cuidado e pontualidade em Sorriso e região, para o momento certo.',
      },
      {
        icone:  '💬',
        titulo: 'Atendimento Especial',
        texto:  'Nossa equipe está pronta para ajudar você a criar o presente dos sonhos pelo WhatsApp.',
      },
    ],
    imagens: [
      { src: 'imagens/presentes-1.jpg', alt: 'Presente' },
      { src: 'imagens/presentes-1-5.jpg', alt: 'Cesta'    },
      { src: 'imagens/presentes-1-4.jpg', alt: 'Buquê'    },
    ],
  },

  // ---------------------------------------------------------------------------
  //  🎁 PRESENTES PERSONALIZADOS
  // ---------------------------------------------------------------------------
  personalizados: {
    titulo:    'Presentes <em>Personalizados</em>',
    subtitulo: 'Criamos presentes únicos que carregam a personalidade de quem presenteia e emocionam quem recebe.',
    items: [
      {
        tag:  '✨ Mais Pedido',
        nome: 'Kit Chá de Bebê',
        desc: 'Cesta personalizada com itens delicados para receber o novo membro da família com muito amor e carinho.',
        img:  'imagens/presentes-1.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        tag:  '❤️ Romântico',
        nome: 'Caixa do Amor',
        desc: 'Arranjo de rosas com chocolates finos, perfume e uma mensagem personalizada para surpreender na data especial.',
        img:  'imagens/presentes-1-2.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        tag:  '🎂 Aniversário',
        nome: 'Surpresa de Aniversário',
        desc: 'Kit completo com flores, bolo, balões e mimo personalizados para fazer o aniversariante se sentir especial.',
        img:  'imagens/presentes-1-3.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        tag:  '🏢 Corporativo',
        nome: 'Kit Corporativo',
        desc: 'Presentes elegantes e personalizados com a identidade da sua empresa para colaboradores e clientes especiais.',
        img:  'imagens/presentes-1-4.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        tag:  '💍 Casamento',
        nome: 'Decoração para Casamentos',
        desc: 'Arranjos, buquês e decoração floral completa para tornar seu dia mais especial e inesquecível.',
        img:  'imagens/buque-2.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        tag:  '🏆 Conquistas',
        nome: 'Kit Celebração',
        desc: 'Para celebrar conquistas, formatura, promoção ou qualquer vitória que merece ser lembrada com um presente único.',
        img:  'imagens/presentes-1-6.jpg',
        href: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  //  👰 BUQUÊS DE NOIVA
  // ---------------------------------------------------------------------------
  noiva: {
    heroBg:    'imagens/noiva-hero.jpg',   // ← foto de fundo tela cheia
    titulo:    'Buquê de Noiva',
    subtitulo: 'Para o dia mais especial da sua vida',
    descricao: 'Criamos buquês únicos que refletem a personalidade e o estilo de cada noiva. Das rosas clássicas às flores tropicais, cada arranjo é uma obra de arte personalizada para o seu grande dia.',
    btnConsultoria: {
      label: '💍 Agendar Consultoria Gratuita',
      href:  'https://api.whatsapp.com/send/?phone=5566996392125&text=Olá! Gostaria de saber mais sobre os buquês de noiva personalizados.',
    },
    galeria: [
      { src: 'imagens/buque.jpg', nome: 'Buquê Clássico',  sub: 'Rosas brancas & Lírios'       },
      { src: 'imagens/buque-2.jpg', nome: 'Buquê Romântico', sub: 'Rosas rosa & Peônias'         },
      { src: 'imagens/buque-3.jpg', nome: 'Estilo Boho',     sub: 'Flores silvestres & Eucalipto' },
      { src: 'imagens/buque-4.jpg', nome: 'Buquê Moderno',   sub: 'Rosas marsala & Orquídeas'    },
      { src: 'imagens/buque-5.jpg', nome: 'Toque Tropical',  sub: 'Heliconias & Flores exóticas' },
      { src: 'imagens/buque-6.jpg', nome: 'Buquê de Luxo',   sub: 'Rosas garden & Magnólias'     },
    ],
    estilos: [
      { icone: '🌹', label: 'Clássico & Elegante' },
      { icone: '🌿', label: 'Boho & Natural'       },
      { icone: '🌸', label: 'Romântico & Delicado' },
      { icone: '🌺', label: 'Tropical & Vibrante'  },
      { icone: '🤍', label: 'Minimalista'          },
      { icone: '💜', label: 'Luxo & Sofisticado'   },
      { icone: '🌻', label: 'Rústico & Campestre'  },
    ],
    ctaInterno: {
      titulo:   'Vamos criar o buquê dos seus sonhos?',
      texto:    'Agende uma consultoria gratuita pelo WhatsApp e nossa especialista criará um buquê exclusivo para o seu casamento.',
      btnLabel: '💬 Falar com Especialista',
      btnHref:  'https://api.whatsapp.com/send/?phone=5566996392125&text=Olá! Gostaria de agendar uma consultoria para buquê de noiva.',
    },
  },

  // ---------------------------------------------------------------------------
  //  📢 BANNER CTA
  // ---------------------------------------------------------------------------
  ctaBanner: {
    titulo:    'Pronto para surpreender alguém especial?',
    texto:     'Fale conosco pelo WhatsApp e criamos o presente perfeito para você — rápido, fácil e personalizado.',
    btnSorriso: { label: '💬 WhatsApp Sorriso', href: 'https://api.whatsapp.com/send/?phone=5566996392125' },
    btnMatupa:  { label: '💬 WhatsApp Matupá',  href: 'https://chat.whatsapp.com/FlQjsU5iFugBFVq1Gqs2XG' },
  },

  // ---------------------------------------------------------------------------
  //  🏠 SOBRE A LOJA
  // ---------------------------------------------------------------------------
  sobre: {
    titulo: 'Com amor em cada <em>detalhe</em>',
    texto1: 'A La Flore Presentes nasceu do desejo de transformar momentos simples em memórias eternas. Com criatividade, carinho e flores frescas, criamos presentes que falam pelo coração.',
    texto2: 'Com duas lojas em Mato Grosso — em Sorriso e Matupá — atendemos famílias, casais e empresas que buscam presentear com originalidade e emoção.',
    imagens: [
      { src: 'imagens/flores-22.jpg', alt: 'La Flore'  },
      { src: 'imagens/flores-23.jpg', alt: 'Flores'    },
      { src: 'imagens/flores-25.jpg', alt: 'Presente'  },
    ],
    valores: [
      { icone: '🌸', titulo: 'Qualidade',    texto: 'Flores selecionadas com frescor garantido para cada arranjo.'    },
      { icone: '💛', titulo: 'Carinho',      texto: 'Cada pedido é tratado com atenção e cuidado especial.'           },
      { icone: '✨', titulo: 'Criatividade', texto: 'Presentes únicos e originais para cada ocasião.'                 },
      { icone: '🤝', titulo: 'Confiança',    texto: 'Milhares de clientes satisfeitos em toda a região.'              },
    ],
  },

  // ---------------------------------------------------------------------------
  //  📍 ENDEREÇOS DAS LOJAS
  // ---------------------------------------------------------------------------
  lojas: {
    titulo:    'Nossas <em>Lojas</em>',
    subtitulo: 'Visite-nos pessoalmente ou faça seu pedido pelo WhatsApp com toda comodidade.',
    items: [
      {
        badge:        '📍 Loja Principal',
        nome:         'La Flore — Sorriso',
        endereco:     'Av. Tancredo Neves, 1258 - B - Centro<br>Sorriso - MT, 78890-000',
        horario:      'Segunda a Sábado: 8h às 19h<br>Domingo: 9h às 14h',
        telefone:     '(66) 99639-2125',
        whatsappLink: 'https://api.whatsapp.com/send/?phone=5566996392125',
      },
      {
        badge:        '📍 Segunda Loja',
        nome:         'La Flore — Matupá',
        endereco:     'Rua 18, Nº 2304<br>Bairro Centro — Matupá - MT',
        horario:      'Segunda a Sábado: 8h às 19h<br>Domingo: 9h às 14h',
        telefone:     'WhatsApp Matupá',
        whatsappLink: 'https://chat.whatsapp.com/FlQjsU5iFugBFVq1Gqs2XG',
      },
    ],
  },

  // ---------------------------------------------------------------------------
  //  🦶 RODAPÉ
  // ---------------------------------------------------------------------------
  rodape: {
    descricao: 'Flores frescas e presentes personalizados para tornar cada momento da sua vida mais especial e inesquecível.',
    colunaCategorias: [
      'Buquês & Arranjos',
      'Cestas Especiais',
      'Presentes Personalizados',
      'Chocolates & Doces',
      'Casamentos & Eventos',
      'Corporativo',
    ],
    colunaContato: [
      { label: 'Sorriso - Av. Tancredo Neves, 1258', href: '#' },
      { label: 'Matupá - Rua 18, Nº 2304',           href: '#' },
      { label: '(66) 99639-2125 — Sorriso',          href: 'https://api.whatsapp.com/send/?phone=5566996392125' },
      { label: 'WhatsApp — Matupá',                  href: 'https://chat.whatsapp.com/FlQjsU5iFugBFVq1Gqs2XG'  },
    ],
  },

};
