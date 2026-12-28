// All the words on the site. Every text is [English, Portuguese].
export const ui = {
  work: ["Work", "Trabalho"], services: ["Services", "Serviços"], contact: ["Contact", "Contacto"],
  skip: ["Skip to content", "Saltar para o conteúdo"], other: ["Português", "English"], otherShort: ["PT", "EN"],
  quote: ["Ask for a quote", "Pedir orçamento"], years: "2025-2027", place: ["Lisbon, Portugal", "Lisboa, Portugal"],
  next: ["Next project", "Projeto seguinte"], visit: ["Visit the website", "Visitar o site"],
  lostTitle: ["This page does not exist.", "Esta página não existe."], home: ["Go to the home page", "Ir para a página inicial"],
};

export const home = {
  title: ["Flanela Criativa | Websites, social media and graphic design in Lisbon", "Flanela Criativa | Websites, redes sociais e design gráfico em Lisboa"],
  desc: ["Flanela Criativa is a small design studio in Lisbon. Websites, social media and graphic design for small companies.", "A Flanela Criativa é um pequeno estúdio de design em Lisboa. Websites, redes sociais e design gráfico para pequenas empresas."],
  h1: ["The design department for businesses that don’t have one.", "O departamento de design de quem não tem um."],
  lead: ["Flanela Criativa is an independent studio in Lisbon. We make websites, social media, logos and even the sign above the door.", "A Flanela Criativa é um estúdio independente em Lisboa. Fazemos websites, redes sociais, logótipos e até a placa por cima da porta."],
  button: ["Get in touch", "Fale connosco"],
  // text: the short version on the home page. page, list, shot: the services page.
  services: [
    { id: "websites", name: ["Websites", "Websites"],
      text: ["Designed, built and online. You send us the basics, we do the rest.", "Desenhado, construído e online. Envie-nos o essencial, nós tratamos do resto."],
      page: ["Designed, built and online. You send us the basics: what you do, a few photos, your opening hours. We turn them into a site that is clear, quick to use and easy to find your way around.", "Desenhado, construído e online. Envie-nos o essencial: o que faz, algumas fotografias, o horário. Nós transformamos isso num site claro, rápido e fácil de usar."],
      list: [["Design for phone and computer", "Design para telemóvel e computador"], ["Build and launch", "Construção e lançamento"], ["Your own domain, connected", "Ligação ao seu domínio"], ["A contact form that reaches your inbox", "Um formulário que chega ao seu email"]],
      shot: "polly-work", project: "polly" },
    { id: "social", name: ["Social media", "Redes sociais"],
      text: ["As much help as you want: templates to post yourself, a month of posts ready to go, or the whole account in our hands.", "A ajuda que quiser: modelos para publicar, um mês de conteúdos prontos a sair, ou a conta toda nas nossas mãos."],
      page: ["As much help as you want. Start with one and change later, as your business does.", "A ajuda que quiser. Comece por uma opção e mude mais tarde, ao ritmo do seu negócio."],
      levels: [
        [["Templates", "Modelos"], ["Post and story designs made for your brand. You change the words and the picture, and post when it suits you.", "Posts e stories desenhados para a sua marca. Muda o texto e a imagem e publica quando lhe der jeito."]],
        [["A month at a time", "Mês a mês"], ["We design a month of posts and send them ready to publish.", "Desenhamos um mês de publicações e enviamos tudo pronto a sair."]],
        [["The whole account", "A conta toda"], ["Planning, design, captions, posting and replies. You get on with your day.", "Planeamento, design, legendas, publicação e respostas. E o seu dia segue."]],
      ] },
    { id: "design", name: ["Graphic design", "Design gráfico"],
      text: ["A logo that feels like you, and brand guidelines to keep it that way, from the menu to the shopfront.", "Um logótipo com a sua cara e um manual de marca para o manter assim, da ementa à montra."],
      page: ["A logo that feels like you, and brand guidelines to keep it that way. Then everything it goes on, from the menu to the shopfront.", "Um logótipo com a sua cara e um manual de marca para o manter assim. Depois, tudo o que o leva, da ementa à montra."],
      list: [["Logo and visual identity", "Logótipo e identidade visual"], ["Brand guidelines", "Manual de marca"], ["Menus, cards and print", "Ementas, cartões e impressão"], ["Signs and packaging", "Placas e embalagens"]],
      shot: "lisboa-logos", project: "lisboabar" },
    { id: "events", name: ["Events", "Eventos"],
      text: ["Signage, wristbands, passes and print, for a shop opening or a whole festival.", "Sinalética, pulseiras, passes e impressão, para a abertura de uma loja ou um festival inteiro."],
      page: ["For a shop opening or a whole festival. People should know where to go, who gets in and what is happening, without having to ask.", "Para a abertura de uma loja ou um festival inteiro. As pessoas devem saber para onde ir, quem entra e o que está a acontecer, sem precisarem de perguntar."],
      list: [["Signage and directions", "Sinalética e direções"], ["Wristbands and passes", "Pulseiras e passes"], ["Invitations and print", "Convites e impressão"], ["Social media for the event", "Redes sociais do evento"]],
      shot: "rir-bands", project: "rockinrio" },
  ],
};

export const servicesPage = {
  title: ["Services | Flanela Criativa", "Serviços | Flanela Criativa"],
  desc: ["Websites, social media, graphic design and event materials from Flanela Criativa, an independent design studio in Lisbon.", "Websites, redes sociais, design gráfico e materiais para eventos da Flanela Criativa, um estúdio de design independente em Lisboa."],
  h1: ["Four ways we can help. Pick one, or hand us the lot.", "Quatro formas de ajudar. Escolha uma, ou entregue-nos tudo."],
  stepsH: ["How it works", "Como funciona"],
  steps: [
    [["We talk", "Conversamos"], ["You tell us about the business and what you need.", "Fala-nos do negócio e do que precisa."]],
    [["You get a quote", "Recebe um orçamento"], ["In writing, with what is included and when it will be ready.", "Por escrito, com o que está incluído e a data de entrega."]],
    [["We design", "Desenhamos"], ["You see it early, while it is still easy to change.", "Vê o trabalho cedo, enquanto ainda é fácil mudar."]],
    [["It goes live", "Fica pronto"], ["Site online, posts ready or files sent to print.", "Site online, publicações prontas ou ficheiros na gráfica."]],
  ],
};

export const contact = {
  title: ["Contact | Flanela Criativa", "Contacto | Flanela Criativa"],
  h1: ["Tell us what you need.", "Diga-nos do que precisa."],
  aboutH: ["Who you will talk to", "Com quem vai falar"],
  about: [
    ["Flávia Noronha is a Brazilian designer in Lisbon and the person behind Flanela Criativa. She has worked in creative agencies in Spain and Portugal, for luxury brands and on digital products.", "Flávia Noronha é uma designer brasileira a viver em Lisboa e a pessoa por trás da Flanela Criativa. Trabalhou em agências criativas em Espanha e Portugal, com marcas de luxo e em produtos digitais."],
  ],
  form: {
    name: ["Name", "Nome"], email: ["Email", "Email"], need: ["What do you need?", "Do que precisa?"], way: ["How should we start?", "Como começamos?"],
    byQuote: ["Send me a quote", "Quero um orçamento"], byCall: ["Book a call", "Quero marcar uma chamada"],
    when: ["Phone number and a good time to call", "Telefone e melhor hora para ligar"], msg: ["Message", "Mensagem"], send: ["Send", "Enviar"],
    privacy: ["We only use your details to answer you.", "Só usamos os seus dados para lhe responder."],
    missing: ["Please fill in your name, a valid email and a message.", "Preencha o nome, um email válido e a mensagem."], sending: ["Sending…", "A enviar…"],
    ok: ["Thank you. Your message was sent.", "Obrigado. A sua mensagem foi enviada."], fail: ["That did not send. Please try again.", "Não foi possível enviar. Tente novamente."],
    off: ["This form is not connected yet, so nothing was sent.", "Este formulário ainda não está ligado, por isso nada foi enviado."],
  },
};

const row = (...n) => n;
export const work = [
  { id: "polly", name: "Polly Creative Studios", year: "2026", cover: "polly-home", url: "https://pollycreativestudios.com/",
    kind: ["Website", "Website"],
    line: ["A website that gets out of the way of the photographs.", "Um site que sai da frente das fotografias."],
    facts: [[["What we did", "O que fizemos"], ["Website design, build and launch", "Design, construção e lançamento do site"]], [["Client", "Cliente"], ["Creative studio in Lisbon", "Estúdio criativo em Lisboa"]], [["Services", "Serviços"], ["Websites", "Websites"]]],
    parts: [
      { h: ["The job", "O pedido"], p: [["Polly is an independent studio in Lisbon. They do creative direction, social media, content, photography and event coverage, so they had plenty to show and needed one place to show it.", "A Polly é um estúdio independente em Lisboa. Faz direção criativa, redes sociais, conteúdos, fotografia e cobertura de eventos. Tinha muito para mostrar e precisava de um sítio para o fazer."]], imgs: [row("polly-work")] },
      { h: ["The idea", "A ideia"], p: [["Their pictures are the pitch. The home page opens on one full-screen photograph, then goes straight into the work. White background, one typeface, and every project in the same tall frame so nothing competes.", "As imagens são o argumento de venda. A página inicial abre com uma fotografia em ecrã inteiro e segue direta para o trabalho. Fundo branco, um só tipo de letra e todos os projetos na mesma moldura vertical, para nada competir."], ["Services, studio and contact are one click away from anywhere, and the form lands in their inbox.", "Serviços, estúdio e contacto estão sempre a um clique, e o formulário chega à caixa de email da Polly."]], imgs: [row("polly-services", "polly-mobile")] },
    ] },
  { id: "rockinrio", name: "Rock in Rio Lisboa", year: "2026", cover: "rir-hand",
    kind: ["Signage and event materials", "Sinalética e materiais de evento"],
    line: ["If you made it past security, you saw this work.", "Se passou pela segurança, viu este trabalho."],
    facts: [[["Flávia's role", "Papel da Flávia"], ["Signage designer, accreditation team", "Designer de sinalética, equipa de acreditação"]], [["Where", "Onde"], ["Parque Tejo, Lisbon, June 2026", "Parque Tejo, Lisboa, junho de 2026"]], [["Scale", "Escala"], ["330,000 attendees, 15,000 accredited professionals", "330 000 visitantes, 15 000 profissionais acreditados"]]],
    parts: [
      { h: ["A venue the size of a small city", "Um recinto do tamanho de uma pequena cidade"], p: [["Four days, four main stages and dozens of access levels. Artists, crews, press, bar staff, security, drivers and VIPs all had different permissions, and some changed from one day to the next.", "Quatro dias, quatro palcos principais e dezenas de níveis de acesso. Artistas, equipas técnicas, imprensa, bares, segurança, motoristas e VIP tinham permissões diferentes, e algumas mudavam de um dia para o outro."], ["The system had to be read in a split second by a guard under pressure, and be very hard to forge.", "O sistema tinha de ser lido numa fração de segundo por um segurança sob pressão, e ser muito difícil de falsificar."]], imgs: [row("rir-bands"), row("rir-passes")] },
      { h: ["From the dressing room to the parking gate", "Do camarim ao parque de estacionamento"], p: [["Wristbands by zone and by date. Credentials and pit cards. Boards at every stage door showing exactly which pass gets you in. Vehicle passes by circulation zone, vouchers, and traffic signs around the venue.", "Pulseiras por zona e por data. Credenciais e cartões de pit. Painéis em cada porta de palco com os passes que dão acesso. Passes de viatura por zona de circulação, vouchers e sinalização de trânsito à volta do recinto."], ["Every board was checked against the real combinations of credential, wristband and seal: stage by stage, gate by gate, day by day.", "Cada painel foi verificado com as combinações reais de credencial, pulseira e selo: palco a palco, porta a porta, dia a dia."]], imgs: [row("rir-board", "rir-stickers"), row("rir-stack", "rir-night", "rir-tags", "rir-pit")] },
    ] },
  { id: "lisboabar", name: "Lisboa Bar", year: "2026", cover: "lisboa-hero",
    kind: ["Logo and visual identity", "Logótipo e identidade visual"],
    line: ["The staircase was already there. We made it the logo.", "A escadaria já lá estava. Fizemos dela o logótipo."],
    facts: [[["What we did", "O que fizemos"], ["Logo, colour palette and applications", "Logótipo, paleta de cores e aplicações"]], [["Where", "Onde"], ["Next to the Escadinhas do Duque, Lisbon", "Junto às Escadinhas do Duque, Lisboa"]], [["Services", "Serviços"], ["Graphic design", "Design gráfico"]]],
    parts: [
      { h: ["The brief", "O briefing"], p: [["Lisboa Bar sits between Calçada do Carmo, the Escadinhas do Duque and Rossio station, in a building from the 1940s. Its old logo, a crest with laurel leaves, could have belonged to anyone. The job was to modernise it without losing the place.", "O Lisboa Bar fica entre a Calçada do Carmo, as Escadinhas do Duque e a estação do Rossio, num edifício dos anos 40. O logótipo antigo, um brasão com folhas de louro, podia ser de qualquer um. Era preciso modernizar sem perder o lugar."]], imgs: [row("lisboa-logos")] },
      { h: ["The idea came from the street", "A ideia veio da rua"], p: [["The mark takes its stepped outline from the staircase and the profile of the façade. LIS, BOA and BAR stack down the steps. The reds come from the building itself.", "O símbolo vai buscar o contorno em degraus à escadaria e ao perfil da fachada. LIS, BOA e BAR descem os degraus. Os vermelhos vêm do próprio edifício."], ["It works outlined, filled or in one colour, on a coaster or over the door.", "Funciona em contorno, cheio ou a uma cor, numa base de copo ou por cima da porta."]], imgs: [row("lisboa-coasters", "lisboa-sign"), row("lisboa-tote", "lisboa-beer")] },
    ] },
  { id: "onna", name: "ONNA", year: "2026", cover: "onna-bag",
    kind: ["Brand identity", "Identidade de marca"],
    line: ["A Portuguese kimono label for women, designed by a woman who trains.", "Uma marca portuguesa de kimonos para mulheres, desenhada por uma mulher que treina."],
    facts: [[["What we did", "O que fizemos"], ["Logo, palette, typography and brand presentation", "Logótipo, paleta, tipografia e apresentação de marca"]], [["Sector", "Setor"], ["Jiu-jitsu apparel", "Vestuário de jiu-jitsu"]], [["Services", "Serviços"], ["Graphic design", "Design gráfico"]]],
    parts: [
      { h: ["No pastels. No apologies.", "Sem tons pastel. Sem desculpas."], p: [["Jiu-jitsu builds real strength in women, and most sports brands still treat them as an afterthought. The client wanted an identity that spoke to them directly, without softening the sport.", "O jiu-jitsu dá força real às mulheres, e a maioria das marcas de desporto ainda as trata como detalhe. A cliente queria uma identidade que lhes falasse diretamente, sem suavizar a modalidade."], ["Flávia trains, so nobody had to imagine the audience.", "A Flávia treina, por isso ninguém teve de imaginar o público."]], imgs: [row("onna-stitch")] },
      { h: ["A name that carries its history", "Um nome com história"], p: [["Onna means woman in Japanese, and the Onna-musha were the warrior women of feudal Japan. Red brings urgency and ceremony. Cream keeps it warm.", "Onna significa mulher em japonês, e as Onna-musha eram as guerreiras do Japão feudal. O vermelho traz urgência e cerimónia. O creme dá-lhe calor."], ["The mark holds from a pin badge to a building sign.", "O símbolo aguenta-se num crachá ou na fachada de um edifício."]], imgs: [row("onna-tees"), row("onna-badges", "onna-bottles")] },
    ] },
  { id: "cineark", name: "CineArk", year: "2025", cover: "cineark-mark",
    kind: ["Brand strategy and identity", "Estratégia e identidade de marca"],
    line: ["Trusted on set. Unnamed off it. Not any more.", "De confiança no set. Sem nome fora dele. Até agora."],
    facts: [[["What we did", "O que fizemos"], ["Strategy, messaging and visual identity", "Estratégia, mensagem e identidade visual"]], [["Client", "Cliente"], ["Remote production and equipment rental, UK", "Produção remota e aluguer de equipamento, Reino Unido"]], [["Delivered", "Entrega"], ["48 page brand playbook", "Manual de marca com 48 páginas"]]],
    parts: [
      { h: ["A reputation that ran ahead of its brand", "Uma reputação à frente da marca"], p: [["CineArk supplies data, video, comms and internet to film sets where nothing is allowed to fail. Crews knew them well. The website and social media told a different story each time.", "A CineArk fornece dados, vídeo, comunicações e internet a rodagens onde nada pode falhar. As equipas conheciam-na bem. O site e as redes sociais contavam uma história diferente de cada vez."]], imgs: [row("cineark-stage"), row("cineark-hill", "cineark-salt")] },
      { h: ["One arc, three readings", "Um arco, três leituras"], p: [["The arc over the name is an ark that keeps the material safe, a horizon, and a quiet nod to the lens. The palette is led by blue, with one vermilion accent for energy.", "O arco sobre o nome é uma arca que protege o material, um horizonte e uma referência discreta à lente. A paleta é dominada pelo azul, com um só acento vermelhão para dar energia."], ["All of it, from purpose to hex codes, lives in a single playbook that anyone on the team can use without breaking it.", "Tudo, do propósito aos códigos de cor, vive num único manual que qualquer pessoa da equipa pode usar sem o estragar."]], imgs: [row("cineark-palette")] },
    ] },
];

export const alt = {
  "polly-home": ["Polly Creative Studios home page with a full-screen photograph of an egg, tomatoes and cheese on blue", "Página inicial da Polly Creative Studios com uma fotografia em ecrã inteiro de um ovo, tomates e queijo em fundo azul"],
  "polly-work": ["Polly's work page with three tall photographs from a shoe factory", "Página de trabalho da Polly com três fotografias verticais de uma fábrica de calçado"],
  "polly-services": ["Polly's services page, black text on white", "Página de serviços da Polly, texto preto sobre branco"], "polly-mobile": ["Polly's website on a phone", "O site da Polly no telemóvel"],
  "rir-hand": ["Raised hand wearing a Rock in Rio backstage wristband in front of a stage", "Mão levantada com uma pulseira de backstage do Rock in Rio em frente ao palco"],
  "rir-bands": ["Two festival wristbands, one black and one purple", "Duas pulseiras do festival, uma preta e uma roxa"], "rir-passes": ["Purple and green vehicle passes", "Passes de viatura roxos e verdes"],
  "rir-board": ["Access board listing which credentials and wristbands are valid", "Painel de acesso com as credenciais e pulseiras válidas"], "rir-stickers": ["Seals in yellow, pink, green and orange", "Selos em amarelo, rosa, verde e laranja"],
  "rir-pit": ["Blue Pit Guest sticker", "Autocolante azul Pit Guest"], "rir-tags": ["Backstage Tour and Smart City hanging passes", "Passes Backstage Tour e Smart City"],
  "rir-stack": ["Printed access boards stacked and ready to install", "Painéis de acesso impressos e prontos a instalar"], "rir-night": ["Rock in Rio sign lit red at night", "Letras do Rock in Rio iluminadas a vermelho à noite"],
  "lisboa-hero": ["Lisboa Bar logo over a rooftop terrace at sunset", "Logótipo do Lisboa Bar sobre um terraço ao pôr do sol"], "lisboa-logos": ["Six versions of the stepped Lisboa Bar logo", "Seis versões do logótipo em degraus do Lisboa Bar"],
  "lisboa-coasters": ["Lisboa Bar coasters in red, black and white", "Bases de copo do Lisboa Bar em vermelho, preto e branco"], "lisboa-sign": ["Illuminated Lisboa Bar street sign", "Placa luminosa do Lisboa Bar"], "lisboa-tote": ["Tote bag with the Lisboa Bar logo", "Saco de pano com o logótipo do Lisboa Bar"], "lisboa-beer": ["Three beer glasses with the logo", "Três copos de cerveja com o logótipo"],
  "onna-bag": ["Hand holding an ONNA training bag against a blue sky", "Mão a segurar um saco de treino ONNA contra o céu azul"], "onna-stitch": ["ONNA mark embroidered in red on white cloth", "Símbolo ONNA bordado a vermelho em tecido branco"], "onna-tees": ["Navy and cream ONNA t-shirts, front and back", "T-shirts ONNA em azul-marinho e creme, frente e costas"], "onna-badges": ["ONNA pin badges", "Crachás ONNA"], "onna-bottles": ["Three black ONNA bottles", "Três garrafas pretas ONNA"],
  "cineark-mark": ["CineArk logo, white on navy", "Logótipo CineArk, branco sobre azul-marinho"], "cineark-stage": ["Film crew at work in front of a desert scene on a curved screen", "Equipa de filmagem em frente a um deserto num ecrã curvo"], "cineark-hill": ["Film crew on a rocky hill", "Equipa de filmagem numa encosta rochosa"], "cineark-salt": ["Production trucks on a salt flat under a deep blue sky", "Camiões de produção num deserto de sal"], "cineark-palette": ["CineArk colour palette", "Paleta de cores da CineArk"],
};
