/* CONFIGURAÇÕES DA DABI VISUAL — revise antes de publicar. */
window.DABI = {
  // Número lido no print do perfil: CONFIRA se está correto antes de publicar.
  // Deixe vazio se ainda não souber. Formato: 55 + DDD + número (somente dígitos).
  whatsapp: "5531971088923",
  instagram: "https://www.instagram.com/dabivisualdesign/",
  tiktok: "https://www.tiktok.com/@dabivisual.design",
  products: [
    { id: "essencial", name: "Convite Essencial", format: "IMAGEM OU PDF", price: 40, art: "essential", description: "Um convite delicado e personalizado, pronto para compartilhar.", features: ["Design conforme a identidade visual", "Entrega em imagem ou PDF", "Compartilhamento digital"] },
    { id: "interativo", name: "Convite Interativo", format: "PDF COM BOTÕES", price: 50, art: "interactive", description: "Um convite que reúne informações e atalhos em um só arquivo.", features: ["Design personalizado", "Botão de localização", "Confirmação via WhatsApp"] },
    { id: "premium", name: "Convite Premium", format: "SITE INTERATIVO", price: 90, art: "premium", featured: true, description: "Uma experiência digital para seus convidados, do primeiro toque ao grande dia.", features: ["Abertura interativa personalizada", "Localização e contagem regressiva", "Confirmação de presença automatizada"] },
    { id: "monograma", name: "Monograma personalizado", format: "IDENTIDADE VISUAL", price: null, art: "monogram", description: "Iniciais trabalhadas para representar sua história.", features: [] },
    { id: "manual", name: "Manual dos padrinhos", format: "PAPELARIA DIGITAL", price: null, art: "manual", description: "Orientações e detalhes especiais para quem estará ao seu lado.", features: [] }
  ],
  // Para substituir uma demonstração pelo seu projeto real, adicione demoUrl e/ou image.
  // Ex.: demoUrl: "https://SEUUSUARIO.github.io/convite/", image: "assets/modelo-01.jpg".
  styles: [
    {id:"classico", name:"Clássico & elegante", detail:"Marfim, preto e atemporalidade", art:"classic", initials:"M L", colors:["#f6f0e5","#d9c8b2","#b39a68","#232120"]},
    {id:"romantico", name:"Romântico & delicado", detail:"Tons suaves e detalhes afetivos", art:"romantic", initials:"E R", colors:["#f5e7e2","#d9a7aa","#b66c7d","#73504c"]},
    {id:"natural", name:"Natural & sofisticado", detail:"Verde oliva e textura orgânica", art:"natural", initials:"A L", colors:["#f1eddd","#c0c4a4","#8a9473","#465139"]},
    {id:"minimalista", name:"Minimalista & moderno", detail:"Tipografia e linhas essenciais", art:"minimal", initials:"B B", colors:["#f8f6f2","#d6d1cc","#9e9596","#40333b"]}
  ],
  palettes: [
    {id:"none", name:"Ainda não decidi", colors:["#f5f1eb","#e6ded5","#c8bdb4","#a79c94"]},
    {id:"classic", name:"Clássica", colors:["#f6f0e5","#d9c8b2","#b39a68","#232120"]},
    {id:"olive", name:"Verde oliva", colors:["#f1eddd","#c0c4a4","#8a9473","#465139"]},
    {id:"rose", name:"Rosé", colors:["#f5e7e2","#d9a7aa","#b66c7d","#73504c"]},
    {id:"blue", name:"Azul", colors:["#edf1f5","#b5c6d9","#7391a9","#364d67"]},
    {id:"custom", name:"Minha própria paleta", colors:["#f4dfce","#b9bb92","#bb8ca4","#665173"]}
  ],
  // Confirme as políticas comerciais e edite as respostas conforme a sua operação.
  faqs: [
    ["Qual a diferença entre os três tipos de convite?", "O Essencial é um convite em imagem ou PDF. O Interativo é um PDF com botões clicáveis, como localização e confirmação via WhatsApp. O Premium funciona como um site interativo, com contagem regressiva e confirmação de presença automatizada."],
    ["Posso personalizar as cores, fontes e detalhes?", "Sim. Os convites são personalizados conforme a identidade visual do seu evento. Você pode escolher um estilo de inspiração ou nos contar sobre outra referência."],
    ["Como funciona a confirmação de presença?", "No Interativo, o botão direciona a confirmação para o WhatsApp. No Premium, a confirmação é automatizada. Os detalhes da configuração são combinados no atendimento."],
    ["Qual é o prazo de entrega?", "Informe a data do evento no pré-pedido para que possamos confirmar a disponibilidade e o prazo antes de fechar a encomenda."],
    ["Como funciona o pagamento e as alterações?", "As condições de pagamento e o processo de ajustes serão informados e combinados no atendimento antes da confirmação do pedido."],
    ["O monograma está incluso no convite?", "O monograma personalizado é um serviço que também pode ser solicitado. Informe seu interesse no pré-pedido para confirmar o que estará incluso e os valores."],
    ["O pré-pedido já confirma minha encomenda?", "Não. O formulário organiza suas preferências e prepara uma mensagem para você enviar. A encomenda só será acertada após o atendimento e a confirmação das condições."]
  ]
};
