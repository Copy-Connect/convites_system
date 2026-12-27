import type { OriginalThemeSlug } from '@/invites/superheroes/catalog';

/** Textos das páginas públicas dos temas, lidos pelo Google. Cada tema precisa ter o seu: texto repetido não aparece na busca. */
export type ThemeText = {
  /** Como as pessoas procuram: "Convite de aniversário tema ...". Até 60 letras. */
  title: string;
  /** O que a arte mostra e para quem combina. */
  about: string;
  /** Mensagem pronta para mandar junto com o link. */
  message: string;
};

export const themeTexts: Record<OriginalThemeSlug, ThemeText> = {
  'boteco-do-aniversariante': {
    title: 'Convite de aniversário tema boteco',
    about: 'Duas canecas de chope brindam no balcão, com coxinha, amendoim e varal de luzes. Para quem vai comemorar em bar, em casa com petisco ou naquela festa de boteco com mesa de plástico e samba.',
    message: 'Tem mesa reservada com o seu nome! Vem brindar comigo. Os detalhes estão no convite, e confirma por lá para eu saber quantas cadeiras juntar.',
  },
  'boletos-vencidos': {
    title: 'Convite de aniversário engraçado: boletos',
    about: 'Um boleto vencido com cara de choro, uma chuva de contas e o aniversariante em desespero de chapeuzinho. Humor para quem já trocou a lista de presentes pela lista de contas a pagar.',
    message: 'Este aqui não é boleto, pode abrir sem medo! É o convite do meu aniversário. Confirma a presença por lá, sem juros nem multa.',
  },
  blogueirinha: {
    title: 'Convite de aniversário tema blogueirinha',
    about: 'Anel de luz, celular na mão, curtidas subindo e presentes no cantinho dos recebidos. Um convite rosa e bem-humorado para quem faz pose até para foto de documento.',
    message: 'Oi, meus amores! Chegou o recebido mais esperado: o convite do meu aniversário. Abre, confirma e já separa o look para as fotos.',
  },
  'churrasco-do-patrao': {
    title: 'Convite de aniversário tema churrasco',
    about: 'O churrasqueiro de avental escrito “O Patrão”, a grelha cheia de espetinho e as bandeirinhas no quintal. Feito para aniversário com carne na brasa, seja na laje, no sítio ou no salão do prédio.',
    message: 'A brasa já está acesa! Vem comemorar comigo no churrasco. Confirma a presença pelo convite, para eu calcular a carne.',
  },
  'sexta-feira-sua-linda': {
    title: 'Convite de aniversário tema sexta-feira',
    about: 'São 18h em ponto, os papéis voam e alguém dança em cima da mesa do escritório. Combina com happy hour de aniversário e com festa entre colegas de trabalho.',
    message: 'Reunião marcada, e desta vez vale a pena: é a minha festa! Aceita o convite pelo link e pode vir sem crachá.',
  },
  'a-coluna-ja-era': {
    title: 'Convite de aniversário 40, 50 e 60 anos engraçado',
    about: 'Uma fisgada nas costas, a poltrona do lado e a pomada em clima de festa. Para brincar com a chegada dos 40, dos 50 ou dos 60 junto de quem também já faz barulho ao levantar.',
    message: 'Estou ficando mais velho e a coluna já avisou. Vem comemorar comigo! Tem cadeira para todo mundo. Confirma pelo convite.',
  },
  'procurado-vivo-ou-cansado': {
    title: 'Convite de aniversário tema faroeste',
    about: 'Cartaz de “Procurado: vivo ou cansado”, pôr do sol no deserto e um cacto de chapéu de festa. Um faroeste divertido para aniversário adulto, com recompensa em bolo.',
    message: 'Procura-se gente animada para a minha festa. Recompensa: bolo e salgadinho. Entregue-se confirmando a presença pelo convite.',
  },
  'plantao-urgente': {
    title: 'Convite de aniversário tema plantão de notícias',
    about: 'A bancada do jornal, a apresentadora espantada e a manchete: “Alguém ficou mais velho(a)”. Para anunciar a festa com a urgência que ela merece.',
    message: 'Interrompemos a sua programação para uma notícia urgente: é o meu aniversário! A reportagem completa está no convite. Confirma por lá.',
  },
  'barraco-no-grupo-da-familia': {
    title: 'Convite de aniversário tema grupo da família',
    about: 'A tia, o tio e um celular com “Bom dia, grupo!”, áudio de sete minutos e um misterioso “Quem falou?!”. Para famílias grandes e barulhentas, daquelas em que todo mundo tem opinião.',
    message: 'Bom dia, grupo! Aqui vai o convite do meu aniversário. Quem não confirmar vai virar assunto. Beijo da tia inclusa.',
  },
  'academia-amanha-eu-vou': {
    title: 'Convite de aniversário tema academia',
    about: 'Uma coxinha levanta peso enquanto o chope torce ao lado da esteira parada em zero quilômetro. Para quem paga a mensalidade em dia e só exercita o garfo.',
    message: 'Hoje o treino é levantar copo e repetir o bolo. Vem fazer essa série comigo! Confirma a presença no convite.',
  },
  'louca-das-plantas': {
    title: 'Convite de aniversário tema plantas',
    about: 'Vasos por todo lado, samambaias penduradas, borboletas e um cacto recebendo abraço. Para quem conversa com as plantas e sempre leva para casa só mais uma mudinha.',
    message: 'Cresci mais um ano e quero comemorar com você! Vem para a festa. Confirma pelo convite, e muda de planta é bem-vinda.',
  },
  'mae-e-pai-de-pet': {
    title: 'Convite de aniversário tema pet: cachorro e gato',
    about: 'Um cachorro e um gato de chapeuzinho no sofá, com bolo de ossinho e a plaquinha “O humano é nosso!”. Serve para a festa do humano e também para a do bichinho.',
    message: 'Au, miau e parabéns! Tem festa aqui em casa e a sua presença já foi farejada. Confirma pelo convite.',
  },
  'modo-aviao': {
    title: 'Convite de aniversário tema viagem e avião',
    about: 'Uma mala de óculos escuros acena para o avião, com cartão de embarque só de ida para a festa. Para quem ama viajar ou vai comemorar em outra cidade.',
    message: 'Atenção, passageiros: embarque imediato para o meu aniversário! O cartão de embarque está no link. Confirma o seu assento.',
  },
  'karaoke-desafinado': {
    title: 'Convite de aniversário tema karaokê',
    about: 'Palco, caixas de som, globo de luz e um microfone preocupado com o que está por vir. Para festa em que ninguém canta bem e todo mundo canta alto.',
    message: 'O microfone é seu, a vergonha também! Vem cantar no meu aniversário. Confirma no convite e já escolhe a sua música.',
  },
  'novela-das-nove': {
    title: 'Convite de aniversário tema novela',
    about: 'Cortina vermelha, mocinha espantada, vilão de bigode e o letreiro de capítulo final. Para aniversariantes dramáticos, com direito a revelação e música de suspense.',
    message: 'No capítulo de hoje: uma festa, um segredo e muito bolo. Não perca! Confirma a presença pelo convite antes da reviravolta.',
  },
  'rainha-do-cafe': {
    title: 'Convite de aniversário tema café',
    about: 'Uma xícara de coroa, grãos por todo lado e alguém que claramente ainda não acordou. Ótimo para café da manhã, brunch ou chá da tarde de aniversário.',
    message: 'A majestade convida para um café com bolo no meu aniversário! Confirma pelo convite, que eu passo um fresquinho.',
  },
  'pix-da-amizade': {
    title: 'Convite de aniversário tema Pix engraçado',
    about: 'Moedas sorridentes e um celular avisando “Amizade recebida! R$ 0,00”. Para brincar com o presente em dinheiro sem precisar pedir na cara dura.',
    message: 'Você recebeu uma transferência de carinho! Para resgatar, abra o convite e confirme a presença no meu aniversário.',
  },
  'baile-da-saudade': {
    title: 'Convite de aniversário anos 80 e 90',
    about: 'Fita cassete dançando, patins, vinil e rádio num pôr do sol de néon. Para festa à fantasia dos anos 80 e 90, baile de flashback ou aniversário de quem rebobinava fita com caneta.',
    message: 'Tira a polaina do armário: tem baile no meu aniversário! Só sucesso antigo. Confirma a presença pelo convite.',
  },
  'vinho-e-fofoca': {
    title: 'Convite de aniversário tema vinho',
    about: 'Duas taças cochicham “Menina...” ao lado da garrafa “Segredo”, com queijo e uva na mesa. Para noite de queijos e vinhos e para aquela roda de amigas que não acaba cedo.',
    message: 'Menina, você não vai acreditar: é o meu aniversário! O resto eu conto pessoalmente, com vinho. Confirma pelo convite.',
  },
  'atualizacao-disponivel': {
    title: 'Convite de aniversário tema nerd e tecnologia',
    about: 'Um computador de chapeuzinho com a barra parada em 99% e o aviso “Erro: coluna não encontrada”. Para quem trabalha com tecnologia ou só entende a piada.',
    message: 'Nova versão de mim disponível! Para concluir a instalação, compareça à festa. Aceite os termos confirmando no convite.',
  },

  'leao-de-juda': {
    title: 'Convite de aniversário evangélico Leão de Judá',
    about: 'Um leão coroado entre raios dourados, com o versículo de Apocalipse 5:5 na abertura. Forte e solene, combina com aniversário de homem, de jovem ou de líder da igreja.',
    message: 'A paz do Senhor! Quero celebrar mais um ano de vida com você. Os detalhes estão no convite. Confirme a sua presença por lá.',
  },
  'o-senhor-e-meu-pastor': {
    title: 'Convite de aniversário Salmo 23',
    about: 'Ovelhas, cajado e um riacho de águas tranquilas entre campos verdes, com o Salmo 23:1. Um convite sereno, bom para aniversário de pai, mãe ou avós.',
    message: 'Bondade e misericórdia me seguiram por mais um ano, e quero agradecer com você por perto. Abra o convite e confirme a sua presença.',
  },
  'asas-como-aguia': {
    title: 'Convite de aniversário evangélico Asas como Águia',
    about: 'Uma águia de asas abertas sobre as montanhas ao amanhecer, com Isaías 40:31. Para celebrar um recomeço, uma vitória ou um ano de forças renovadas.',
    message: 'O Senhor renovou as minhas forças por mais um ano! Venha comemorar comigo. Confirme a sua presença pelo convite.',
  },
  'ate-aqui-nos-ajudou-o-senhor': {
    title: 'Convite Até Aqui nos Ajudou o Senhor',
    about: 'Uma estrada ao entardecer e as pedras empilhadas, lembrança de Ebenézer, com 1 Samuel 7:12. Feito para quem quer agradecer pela caminhada nos 50, 60, 70 ou 80 anos.',
    message: 'Até aqui nos ajudou o Senhor! Venha agradecer comigo por mais um ano de vida. O horário e o endereço estão no convite.',
  },
  'este-e-o-dia': {
    title: 'Convite de aniversário Este é o Dia do Senhor',
    about: 'Um campo florido ao nascer do sol, com pombas e o Salmo 118:24. Alegre e claro, combina com festa de dia, almoço em família e café na igreja.',
    message: 'Este é o dia que fez o Senhor, e eu quero me alegrar com você! Confirme a presença pelo convite.',
  },
  'mulher-virtuosa': {
    title: 'Convite de aniversário Mulher Virtuosa',
    about: 'Uma coroa de rosas em volta da Bíblia aberta, com pérolas e Provérbios 31:10. Delicado, para o aniversário de mãe, esposa, avó, pastora ou irmã da igreja.',
    message: 'Com o coração grato, convido você para celebrar mais um ano de vida. Confirme a sua presença pelo convite. Será uma alegria!',
  },
  'armadura-de-deus': {
    title: 'Convite de aniversário Armadura de Deus',
    about: 'Escudo com a cruz, capacete e espadas sob um feixe de luz, com Efésios 6:11. Para jovens, homens e grupos da igreja que querem um convite com cara de batalha vencida.',
    message: 'Mais um ano combatendo o bom combate! Venha celebrar comigo. Confirme a sua presença pelo convite.',
  },
  'videira-verdadeira': {
    title: 'Convite evangélico Videira Verdadeira',
    about: 'Cachos de uva, folhas verdes e o cesto cheio ao pôr do sol, com João 15:5. Para agradecer pelos frutos de mais um ano ao lado da família e da igreja.',
    message: 'Quero dividir com você a alegria de mais um ano na videira. Venha para a festa! Confirme pelo convite.',
  },
  'luz-do-mundo': {
    title: 'Convite de aniversário Luz do Mundo',
    about: 'Lamparinas acesas diante da cidade sobre o monte, sob um céu estrelado, com Mateus 5:14. Combina com jantar e festa à noite.',
    message: 'Acendemos a luz e estamos esperando por você! Venha celebrar o meu aniversário. Confirme a presença pelo convite.',
  },
  'noite-de-louvor': {
    title: 'Convite de aniversário Noite de Louvor',
    about: 'Violão no centro do palco, luzes coloridas e mãos levantadas, com o Salmo 150:6. Para aniversário com louvor, festa de jovens ou de quem toca na igreja.',
    message: 'Vai ter festa e vai ter louvor! Venha celebrar mais um ano de vida comigo. Confirme a sua presença pelo convite.',
  },

  'arca-de-noe': {
    title: 'Convite de aniversário Arca de Noé',
    about: 'A arca sorridente navega sob o arco-íris com leão, elefante, girafa e ovelha a bordo, com Gênesis 9:13. Colorido e cheio de bichinhos, serve para menino e menina desde o primeiro aninho.',
    message: 'A arca vai partir, e tem lugar guardado para você! Venha para a nossa festa. Confirme a presença pelo convite.',
  },
  'jardim-da-criacao': {
    title: 'Convite infantil evangélico Jardim da Criação',
    about: 'Leão com flor na juba, girafa, coelhinho e um sol sorridente no jardim que Deus fez, com Gênesis 1:31. Para quem quer bichinhos e natureza com mensagem cristã.',
    message: 'Deus fez tudo lindo, até este dia! Venha brincar no nosso jardim. Confirme a presença pelo convite.',
  },
  'ovelhinha-do-bom-pastor': {
    title: 'Convite de aniversário tema ovelhinha',
    about: 'Uma ovelhinha fofa de bochechas rosadas, cerquinha branca e o cajado do Bom Pastor, com João 10:11. Muito delicado, bom para festa de 1 ou 2 anos.',
    message: 'Bééé! Tem festa no rebanho e a sua família está convidada. Confirme a presença pelo convite.',
  },
  'davi-o-pequeno-valente': {
    title: 'Convite de aniversário Davi e Golias',
    about: 'Davi com a funda na mão, a ovelhinha ao lado e a sombra do gigante ao fundo, com 1 Samuel 17:45. Para crianças corajosas e, claro, para quem se chama Davi.',
    message: 'O valente da casa faz aniversário, e a festa vai ser gigante! Confirme a presença pelo convite.',
  },
  'daniel-e-os-leoes': {
    title: 'Convite de aniversário Daniel na cova dos leões',
    about: 'Daniel em oração, cercado de leõezinhos que caíram no sono, com Daniel 6:22. Doce e divertido, ótimo para quem gosta de leão ou se chama Daniel.',
    message: 'Os leões prometeram se comportar, então pode vir! Tem festa e a sua presença é muito esperada. Confirme pelo convite.',
  },
  'jonas-e-o-grande-peixe': {
    title: 'Convite de aniversário Jonas e a baleia',
    about: 'Jonas acena de dentro do peixão azul, no fundo do mar com corais e peixinhos, com Jonas 2:9. Une a história bíblica à festa fundo do mar e combina com piscina.',
    message: 'Prepare o mergulho: tem festa do tamanho de um peixão! Confirme a presença pelo convite.',
  },
  'moises-e-o-mar-aberto': {
    title: 'Convite infantil Moisés e o mar aberto',
    about: 'Moisés ergue o cajado e abre o caminho entre paredes de água cheias de peixes curiosos, com Êxodo 14:22. Aventura bíblica para festa de criança e para turma da escola dominical.',
    message: 'O mar se abriu e o caminho da festa está livre! Venha com a gente. Confirme a presença pelo convite.',
  },
  'jose-e-a-tunica-colorida': {
    title: 'Convite infantil José e a túnica colorida',
    about: 'José de braços abertos com a túnica de todas as cores, lua, estrelas e um camelo no deserto, com Gênesis 39:2. Colorido como arco-íris, bom também para quem se chama José.',
    message: 'Vista a sua cor mais alegre e venha sonhar com a gente! Confirme a presença pelo convite.',
  },
  'rainha-ester': {
    title: 'Convite de aniversário Rainha Ester',
    about: 'Ester de coroa e cetro no palácio cor-de-rosa, com flores e borboletas, com Ester 4:14. A festa de princesa com mensagem cristã, perfeita para meninas e para quem se chama Ester.',
    message: 'O palácio está em festa e a rainha pede a sua presença! Confirme pelo convite.',
  },
  'presente-de-deus': {
    title: 'Convite evangélico 1 aninho Presente de Deus',
    about: 'Um ursinho nas nuvens com balões em tons suaves e um presente, com 1 Samuel 1:27. Para o primeiro aninho e para celebrar um filho muito esperado e orado.',
    message: 'Nossa oração respondida faz aniversário! Venha agradecer e comemorar com a gente. Confirme a presença pelo convite.',
  },
};
