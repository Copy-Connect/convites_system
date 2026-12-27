import { adultThemeOptions, gospelKidsThemeOptions, gospelThemeOptions } from '@/invites/superheroes/catalog';
import type { OriginalThemeSlug } from '@/invites/superheroes/catalog';

export type SiteTheme = { slug: OriginalThemeSlug; name: string };

/** Grupos com página pública. O id é o endereço no Google: não mude depois de publicar. Só entram os temas de arte própria: os de personagens famosos ficam na área do cliente. */
export const siteGroups = [
  {
    id: 'aniversario-adulto',
    label: 'Aniversário adulto',
    search: 'aniversário adulto',
    heading: 'Convite de aniversário adulto, engraçado do seu jeito',
    title: 'Convite de aniversário adulto engraçado | ConviPlay',
    description: 'Convite digital de aniversário adulto com humor: boteco, churrasco, boletos, anos 80, karaokê e mais. Envie pelo WhatsApp e receba as confirmações.',
    intro: 'Festa de gente grande também merece convite caprichado. Aqui o tema é a vida real: o boleto, a coluna, o grupo da família e a academia que fica para segunda.',
    details: 'Os temas servem para qualquer idade: na abertura, a frase muda conforme os anos de quem faz aniversário. Para 30, 40, 50 ou 60 anos, para homem ou mulher, em casa, no bar ou no sítio.',
    themes: adultThemeOptions as readonly SiteTheme[],
  },
  {
    id: 'aniversario-evangelico',
    label: 'Aniversário evangélico',
    search: 'aniversário evangélico',
    heading: 'Convite de aniversário evangélico com versículo',
    title: 'Convite de aniversário evangélico com versículo | ConviPlay',
    description: 'Convites evangélicos digitais com versículo: Leão de Judá, Salmo 23, Mulher Virtuosa e mais. Envie pelo WhatsApp e receba as confirmações de presença.',
    intro: 'Cada convite abre com um versículo e uma arte feita para ele. Para comemorar o aniversário começando pela gratidão, em casa, no salão ou na igreja.',
    details: 'O convidado lê a passagem na abertura, vê o dia, o horário e o endereço e confirma a presença ali mesmo. Fica simples convidar a família e a igreja de uma vez.',
    themes: gospelThemeOptions as readonly SiteTheme[],
  },
  {
    id: 'infantil-evangelico',
    label: 'Infantil evangélico',
    search: 'aniversário infantil evangélico',
    heading: 'Convite infantil evangélico com histórias da Bíblia',
    title: 'Convite infantil evangélico: temas da Bíblia | ConviPlay',
    description: 'Convite de aniversário infantil evangélico: Arca de Noé, Davi, Ester, ovelhinha e mais. Digital, com versículo, para enviar pelo WhatsApp.',
    intro: 'As histórias que a criança conhece da escola dominical viram o convite da festa, com desenhos coloridos e um versículo curto em cada um.',
    details: 'Há temas suaves para 1 aninho, como a ovelhinha e o ursinho, e temas de aventura para os maiores, como Davi, Jonas e Moisés. Você pode colocar a foto da criança na abertura.',
    themes: gospelKidsThemeOptions as readonly SiteTheme[],
  },
] as const;

export type SiteGroup = (typeof siteGroups)[number];

export const findGroup = (id: unknown) => siteGroups.find((group) => group.id === id);
export const findTheme = (group: SiteGroup | undefined, slug: unknown) => group?.themes.find((theme) => theme.slug === slug);

export const inviteParts = [
  { title: 'Música do tema', text: 'Ao tocar no botão de abertura, começa uma música que combina com o tema.' },
  { title: 'Confirmação de presença', text: 'O convidado toca em “vou” ou “não vou” e informa quem vai junto. Você vê a lista pronta, com a idade de cada um.' },
  { title: 'Endereço com mapa', text: 'O local aparece com mapa e caminho, sem precisar mandar a localização para cada pessoa.' },
  { title: 'Lista de presentes', text: 'Quem quiser presentear escolhe um item e o reserva. Assim ninguém leva presente repetido.' },
  { title: 'Foto e nome na abertura', text: 'O nome entra com a letra do tema, e a foto do aniversariante aparece logo na primeira tela.' },
];

export const steps = [
  { title: 'Escolha o tema', text: 'Veja como cada um fica no celular antes de decidir.' },
  { title: 'Preencha os dados da festa', text: 'Nome, idade, dia, horário e endereço. A foto e a lista de presentes são opcionais.' },
  { title: 'Veja a prévia', text: 'Você só paga quando o convite estiver do seu jeito.' },
  { title: 'Envie o link', text: 'Mande pelo WhatsApp e acompanhe quem confirmou.' },
];

export type PhraseGroup = { id: string; title: string; note: string; phrases: string[] };

export const phraseGroups: PhraseGroup[] = [
  {
    id: 'infantil',
    title: 'Frases para convite de aniversário infantil',
    note: 'Curtas e na voz da criança costumam funcionar melhor. Troque o nome e a idade.',
    phrases: [
      'Vou fazer 5 anos e a festa só fica completa com você!',
      'Tem bolo, brigadeiro e muita brincadeira. Só falta você!',
      'Prepare a energia: minha festa vai ser uma aventura!',
      'Meu primeiro aninho chegou! Venha comemorar essa alegria com a gente.',
      'Guardei um pedaço de bolo com o seu nome. Vem buscar?',
      'Estou crescendo e quero você pertinho neste dia especial.',
    ],
  },
  {
    id: 'adulto',
    title: 'Frases para convite de aniversário adulto',
    note: 'Diga logo o clima da festa: se é jantar, bar ou almoço, a pessoa já se programa.',
    phrases: [
      'Mais um ano de histórias, e quero você na próxima.',
      'Sem motivo para ficar em casa: é o meu aniversário!',
      'Boa comida, boa conversa e as minhas pessoas preferidas. Vem?',
      'Reserve a data. O resto da festa é por minha conta.',
      'Cheguei aos 40 e quero brindar com quem fez parte do caminho.',
      'O melhor presente é a sua presença.',
    ],
  },
  {
    id: 'engracadas',
    title: 'Frases engraçadas para convite de aniversário',
    note: 'Humor bom é o que o seu grupo entende. Se tiver dúvida, faça a piada com você mesmo.',
    phrases: [
      'Mais um ano vencido, e sem desconto!',
      'A festa vai até tarde: umas 22h.',
      'O treino de hoje é levantar copo.',
      'Não estou ficando velho, estou ficando clássico.',
      'Sua presença é o presente. Mas aceito Pix.',
      'Venha ver de perto quantas velinhas cabem em um bolo.',
    ],
  },
  {
    id: 'evangelicas',
    title: 'Frases evangélicas para convite de aniversário',
    note: 'Um versículo curto na abertura e o convite em seguida deixam o texto leve de ler.',
    phrases: [
      '“Até aqui nos ajudou o Senhor.” 1 Samuel 7:12',
      '“O Senhor é o meu pastor; nada me faltará.” Salmos 23:1',
      'Com o coração grato a Deus, convido você para celebrar mais um ano de vida.',
      'Deus me deu mais um ano, e quero agradecer com você por perto.',
      'Nossa oração respondida faz aniversário. Venha comemorar com a gente!',
      'Um dia de festa, louvor e gratidão. Sua presença nos alegra.',
    ],
  },
  {
    id: 'whatsapp',
    title: 'Mensagens para enviar o convite pelo WhatsApp',
    note: 'Mande o texto junto com o link e peça a confirmação com uma data limite.',
    phrases: [
      'Oi! Este é o convite do meu aniversário. Abre o link e confirma a presença por lá, por favor.',
      'Pessoal, o convite da festa está no link. Confirmem até sexta para eu fechar a quantidade de comida.',
      'Passando para lembrar da festa no sábado! O endereço com mapa está no convite.',
      'Ainda não vi a sua confirmação. Você consegue ir? É só tocar no link e avisar.',
    ],
  },
];
