import type { AdultThemeSlug, GospelKidsThemeSlug, GospelThemeSlug, OriginalThemeSlug } from './catalog';
import { adultThemeOptions, gospelKidsThemeOptions, gospelThemeOptions } from './catalog';
import { tint } from './themeKit';
import type { SuperheroThemeConfig } from './themes';

/*
 * Temas próprios do site: adultos, evangélicos e evangélicos infantis.
 * Para pôr a música de um tema, salve o arquivo como assets/music/Novos/<slug>.mp3. Não precisa mudar o código.
 */

const bySlug = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), url]));

const mobile = bySlug({
  ...import.meta.glob<string>('@/assets/images/Mobile/Adultos/*.webp', { eager: true, query: '?url', import: 'default' }),
  ...import.meta.glob<string>('@/assets/images/Mobile/Evangelicos/*.webp', { eager: true, query: '?url', import: 'default' }),
  ...import.meta.glob<string>('@/assets/images/Mobile/Evangelicos infantis/*.webp', { eager: true, query: '?url', import: 'default' }),
});
const desktop = bySlug({
  ...import.meta.glob<string>('@/assets/images/Desktop/Adultos/*.webp', { eager: true, query: '?url', import: 'default' }),
  ...import.meta.glob<string>('@/assets/images/Desktop/Evangelicos/*.webp', { eager: true, query: '?url', import: 'default' }),
  ...import.meta.glob<string>('@/assets/images/Desktop/Evangelicos infantis/*.webp', { eager: true, query: '?url', import: 'default' }),
});
const music = bySlug(import.meta.glob<string>('@/assets/music/Novos/*.mp3', { eager: true, query: '?url', import: 'default' }));
const sounds = bySlug(import.meta.glob<string>('@/assets/sound/Novos/*.wav', { eager: true, query: '?url', import: 'default' }));

type Look = {
  /** Nome da fonte em superhero-fonts.css, sem o "Invite". */
  font: string;
  primary: string;
  secondary: string;
  highlight: string;
  /** Cor escura por trás do texto e cor do brilho, em "r, g, b". */
  deep: string;
  glow: string;
  sound: 'brinde' | 'caixa' | 'camera' | 'pop' | 'aviso' | 'harpa' | 'violao' | 'sininho';
  visual: SuperheroThemeConfig['visual'];
  radius?: string;
  photo?: string;
  /** Frase da tela de abertura. */
  entry: string;
  eyebrow: string;
  /** Recebe a idade já escrita: "1 ano" ou "40 anos". */
  age: (years: string) => string;
};

const adultos: Record<AdultThemeSlug, Look> = {
  'boteco-do-aniversariante': {
    font: 'Mundo Bita', primary: '#c9572a', secondary: '#0d5a3f', highlight: '#ffd05a', deep: '4, 46, 34', glow: '255, 180, 60', sound: 'brinde', visual: 'retro',
    entry: 'Hoje a saideira não tem hora.', eyebrow: 'Mesa reservada no boteco', age: (years) => `${years} e a conta ainda não chegou.`,
  },
  'boletos-vencidos': {
    font: 'Roblox', primary: '#d23a3a', secondary: '#2f4664', highlight: '#ffd84d', deep: '22, 36, 62', glow: '255, 110, 90', sound: 'caixa', visual: 'comic', radius: '10px', photo: '14px',
    entry: 'Mais um ano vencido. E sem desconto!', eyebrow: 'Última cobrança: venha à festa', age: (years) => `${years} pagos à vista, sem parcelar.`,
  },
  blogueirinha: {
    font: 'Minnie', primary: '#d6338a', secondary: '#7b2f9e', highlight: '#ffc2e2', deep: '92, 20, 82', glow: '255, 120, 200', sound: 'camera', visual: 'dots',
    entry: 'Oi, meus amores! Recebidos do dia: mais um ano.', eyebrow: 'Publi: minha festa', age: (years) => `${years} sem filtro. Mentira, tem filtro sim.`,
  },
  'churrasco-do-patrao': {
    font: 'Brawl Stars', primary: '#c8381f', secondary: '#6b2f14', highlight: '#ffc04a', deep: '66, 22, 12', glow: '255, 120, 40', sound: 'brinde', visual: 'smash', radius: '14px',
    entry: 'Traga a fome. A carne é por minha conta... ou não.', eyebrow: 'A brasa já está acesa', age: (years) => `${years} no ponto: nem mal passado, nem queimado.`,
  },
  'sexta-feira-sua-linda': {
    font: 'Stitch', primary: '#e0582a', secondary: '#1f5f9c', highlight: '#ffd166', deep: '16, 44, 88', glow: '255, 160, 80', sound: 'aviso', visual: 'sky',
    entry: 'Reunião importante. Pauta: comemorar.', eyebrow: 'Expediente encerrado', age: (years) => `${years} de carteira assinada na alegria.`,
  },
  'a-coluna-ja-era': {
    font: 'Incredibles', primary: '#2f7f8f', secondary: '#5a3f7a', highlight: '#ffcf86', deep: '38, 34, 70', glow: '150, 200, 220', sound: 'pop', visual: 'toon',
    entry: 'A festa vai até tarde: umas 22h.', eyebrow: 'Traga a pomada', age: (years) => `${years} de juventude acumulada nas costas.`,
  },
  'procurado-vivo-ou-cansado': {
    font: 'Woody', primary: '#a4431c', secondary: '#5a3516', highlight: '#ffcf7a', deep: '64, 34, 14', glow: '230, 150, 70', sound: 'violao', visual: 'retro', radius: '6px', photo: '6px',
    entry: 'Crime: fazer aniversário de novo.', eyebrow: 'Recompensa: bolo e salgadinho', age: (years) => `${years} fugindo da academia e dos boletos.`,
  },
  'plantao-urgente': {
    font: 'Captain', primary: '#cf2233', secondary: '#123a78', highlight: '#ffdc4a', deep: '8, 28, 68', glow: '80, 150, 255', sound: 'aviso', visual: 'speed', radius: '6px', photo: '10px',
    entry: 'Interrompemos a programação: alguém ficou mais velho.', eyebrow: 'Notícia de última hora', age: (years) => `Fontes confirmam: são ${years}.`,
  },
  'barraco-no-grupo-da-familia': {
    font: 'Bob Esponja', primary: '#1f8f5a', secondary: '#0f5c52', highlight: '#ffe27a', deep: '8, 62, 54', glow: '90, 220, 150', sound: 'aviso', visual: 'dots',
    entry: 'Bom dia, grupo! Quem não for vai virar assunto.', eyebrow: 'Mensagem encaminhada com frequência', age: (years) => `${years} e a tia ainda pergunta do casamento.`,
  },
  'academia-amanha-eu-vou': {
    font: 'Hulk', primary: '#d8541c', secondary: '#33415c', highlight: '#c9f24a', deep: '26, 32, 56', glow: '255, 130, 50', sound: 'brinde', visual: 'smash', radius: '12px',
    entry: 'O treino de hoje é levantar copo.', eyebrow: 'Série única: comer bolo', age: (years) => `${years} começando a dieta na segunda.`,
  },
  'louca-das-plantas': {
    font: 'Encanto', primary: '#3b8a3f', secondary: '#7a4a24', highlight: '#ffc9a0', deep: '18, 58, 34', glow: '130, 210, 110', sound: 'pop', visual: 'amazon', radius: '34px 10px',
    entry: 'Cresci mais um ano. Só faltou adubo.', eyebrow: 'Só mais uma mudinha', age: (years) => `${years} bem regados e pegando sol.`,
  },
  'mae-e-pai-de-pet': {
    font: 'Bluey', primary: '#2f7fc4', secondary: '#8a4a2a', highlight: '#ffd27a', deep: '20, 52, 92', glow: '255, 190, 110', sound: 'pop', visual: 'toon',
    entry: 'Meu humano faz aniversário. Traga petiscos.', eyebrow: 'Convite assinado com a pata', age: (years) => `${years} humanos. Em anos de cachorro, nem conto.`,
  },
  'modo-aviao': {
    font: 'Digimon', primary: '#1f7fd0', secondary: '#17417c', highlight: '#ffd45c', deep: '12, 48, 100', glow: '120, 200, 255', sound: 'aviso', visual: 'sky', radius: '22px',
    entry: 'Destino: festa. Bagagem: só alegria.', eyebrow: 'Embarque imediato', age: (years) => `${years} de milhas acumuladas.`,
  },
  'karaoke-desafinado': {
    font: 'Teen Titans', primary: '#c82a9a', secondary: '#3b2391', highlight: '#5cf0ff', deep: '36, 14, 82', glow: '240, 70, 200', sound: 'violao', visual: 'graffiti',
    entry: 'Ninguém canta bem. Todo mundo canta alto.', eyebrow: 'O microfone é seu', age: (years) => `${years} de carreira. No chuveiro.`,
  },
  'novela-das-nove': {
    font: 'Zelda', primary: '#a8243c', secondary: '#4a1440', highlight: '#f4cf7a', deep: '60, 10, 34', glow: '240, 120, 100', sound: 'harpa', visual: 'night', radius: '6px 30px',
    entry: 'Neste capítulo, um segredo: a idade verdadeira.', eyebrow: 'Hoje, um capítulo imperdível', age: (years) => `${years}! Close no rosto, música de suspense.`,
  },
  'rainha-do-cafe': {
    font: 'Princesa Peach', primary: '#a85a24', secondary: '#4d2a18', highlight: '#ffdca0', deep: '56, 28, 16', glow: '230, 160, 90', sound: 'brinde', visual: 'retro',
    entry: 'Antes do café, nem parabéns.', eyebrow: 'Majestade só atende depois da xícara', age: (years) => `${years} passados na hora, sem açúcar.`,
  },
  'pix-da-amizade': {
    font: 'Free Fire', primary: '#128f82', secondary: '#1f4f6e', highlight: '#ffe06a', deep: '4, 60, 62', glow: '60, 220, 200', sound: 'caixa', visual: 'tech', radius: '18px',
    entry: 'Sua presença é o presente. Mas aceito Pix.', eyebrow: 'Transferência de carinho recebida', age: (years) => `${years} com saldo positivo de amigos.`,
  },
  'baile-da-saudade': {
    font: 'Moana', primary: '#d1477a', secondary: '#4a2a8c', highlight: '#ffcf4a', deep: '52, 20, 78', glow: '255, 130, 90', sound: 'violao', visual: 'retro',
    entry: 'Do tempo em que a gente rebobinava a fita.', eyebrow: 'Só sucesso antigo', age: (years) => `${years} e ainda sabe todos os passinhos.`,
  },
  'vinho-e-fofoca': {
    font: 'A Pequena Sereia', primary: '#a32450', secondary: '#4f1a4a', highlight: '#ffd58a', deep: '62, 12, 44', glow: '220, 80, 130', sound: 'brinde', visual: 'noir', radius: '28px 8px',
    entry: 'O vinho é seco. A conversa, não.', eyebrow: 'Senta que lá vem história', age: (years) => `${years}, igual ao vinho: melhor a cada safra.`,
  },
  'atualizacao-disponivel': {
    font: 'Buzz Lightyear', primary: '#2f6fe0', secondary: '#2a2f7c', highlight: '#7df0c8', deep: '16, 24, 72', glow: '90, 150, 255', sound: 'aviso', visual: 'tech', radius: '14px', photo: '18px',
    entry: 'Nova versão instalada. Os defeitos continuam.', eyebrow: 'Atualização obrigatória: festa', age: (years) => `Versão ${years.split(' ')[0]}.0, com pouca memória.`,
  },
};

const evangelicos: Record<GospelThemeSlug, Look> = {
  'leao-de-juda': {
    font: 'A Bela e a Fera', primary: '#a86a12', secondary: '#4a2a10', highlight: '#ffd984', deep: '52, 26, 8', glow: '255, 180, 60', sound: 'harpa', visual: 'league', radius: '6px 26px',
    entry: '“Eis aqui o Leão da tribo de Judá, a Raiz de Davi, que venceu.” Apocalipse\u00a05:5', eyebrow: 'Uma vida para celebrar o Rei', age: (years) => `${years} de vitória em Cristo.`,
  },
  'o-senhor-e-meu-pastor': {
    font: 'Zelda', primary: '#3c7a4a', secondary: '#24503c', highlight: '#ffe2a0', deep: '18, 54, 40', glow: '255, 210, 130', sound: 'harpa', visual: 'amazon',
    entry: '“O Senhor é o meu pastor; nada me faltará.” Salmos\u00a023:1', eyebrow: 'Bondade e misericórdia me seguem', age: (years) => `${years} guiados pelo Bom Pastor.`,
  },
  'asas-como-aguia': {
    font: 'Aladdin', primary: '#2b6ea6', secondary: '#1c3c66', highlight: '#ffd596', deep: '16, 40, 76', glow: '255, 180, 120', sound: 'harpa', visual: 'sky',
    entry: '“Subirão com asas como águias; correrão e não se cansarão.” Isaías\u00a040:31', eyebrow: 'Forças renovadas no Senhor', age: (years) => `${years} voando mais alto com Deus.`,
  },
  'ate-aqui-nos-ajudou-o-senhor': {
    font: 'Totoro', primary: '#9a5a34', secondary: '#4a3a5e', highlight: '#ffdca8', deep: '52, 34, 52', glow: '255, 180, 110', sound: 'sininho', visual: 'retro', radius: '20px',
    entry: '“Até aqui nos ajudou o Senhor.” 1\u00a0Samuel\u00a07:12', eyebrow: 'Um dia de gratidão', age: (years) => `${years} de cuidado e fidelidade.`,
  },
  'este-e-o-dia': {
    font: 'Aladdin', primary: '#c4661a', secondary: '#7a3a4e', highlight: '#ffe08a', deep: '92, 42, 32', glow: '255, 200, 90', sound: 'sininho', visual: 'sky',
    entry: '“Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele.” Salmos\u00a0118:24', eyebrow: 'Dia de alegria e gratidão', age: (years) => `${years} de motivos para agradecer.`,
  },
  'mulher-virtuosa': {
    font: 'Rapunzel', primary: '#a8395c', secondary: '#6a2a4a', highlight: '#ffd9c2', deep: '82, 24, 50', glow: '255, 160, 180', sound: 'harpa', visual: 'dots', radius: '40px 12px',
    entry: '“Mulher virtuosa, quem a achará? O seu valor muito excede o de rubins.” Provérbios\u00a031:10', eyebrow: 'Força e dignidade são seus vestidos', age: (years) => `${years} de graça, fé e valor.`,
  },
  'armadura-de-deus': {
    font: 'Aquaman', primary: '#a83246', secondary: '#1f3a6e', highlight: '#f2cf72', deep: '12, 26, 60', glow: '120, 160, 230', sound: 'sininho', visual: 'shield', radius: '6px 24px',
    entry: '“Revesti-vos de toda a armadura de Deus.” Efésios\u00a06:11', eyebrow: 'Firme na fé', age: (years) => `${years} combatendo o bom combate.`,
  },
  'videira-verdadeira': {
    font: 'A Pequena Sereia', primary: '#6f3a94', secondary: '#3a5a2a', highlight: '#e2d98a', deep: '44, 24, 62', glow: '170, 120, 210', sound: 'harpa', visual: 'amazon', radius: '32px 10px',
    entry: '“Eu sou a videira, vós, as varas.” João\u00a015:5', eyebrow: 'Quem permanece, dá fruto', age: (years) => `${years} dando frutos na videira.`,
  },
  'luz-do-mundo': {
    font: 'Aladdin', primary: '#b8701c', secondary: '#27346e', highlight: '#ffe08a', deep: '16, 22, 58', glow: '255, 200, 90', sound: 'sininho', visual: 'night',
    entry: '“Vós sois a luz do mundo.” Mateus\u00a05:14', eyebrow: 'Uma luz que não se esconde', age: (years) => `${years} brilhando para Jesus.`,
  },
  'noite-de-louvor': {
    font: 'Incredibles', primary: '#8a3fc4', secondary: '#2a1f78', highlight: '#ffcf70', deep: '30, 14, 74', glow: '190, 90, 240', sound: 'violao', visual: 'galaxy',
    entry: '“Tudo quanto tem fôlego louve ao Senhor.” Salmos\u00a0150:6', eyebrow: 'Vamos celebrar juntos', age: (years) => `${years} com um novo cântico nos lábios.`,
  },
};

const infantis: Record<GospelKidsThemeSlug, Look> = {
  'arca-de-noe': {
    font: 'Encanto', primary: '#2f7fc4', secondary: '#8a4e22', highlight: '#ffe066', deep: '14, 58, 104', glow: '120, 210, 255', sound: 'sininho', visual: 'ocean',
    entry: 'Entre na arca, a festa vai começar! “O meu arco tenho posto nas nuvens.” Gênesis\u00a09:13', eyebrow: 'Tem lugar para todos os bichinhos', age: (years) => `${years} debaixo do arco-íris de Deus.`,
  },
  'jardim-da-criacao': {
    font: 'Bluey', primary: '#3a8a3c', secondary: '#1f6a5e', highlight: '#ffe27a', deep: '14, 66, 50', glow: '150, 230, 120', sound: 'sininho', visual: 'amazon',
    entry: 'Deus fez tudo lindo, até o meu dia! “E eis que era muito bom.” Gênesis\u00a01:31', eyebrow: 'Feito com carinho pelo Criador', age: (years) => `${years} florescendo no jardim de Deus.`,
  },
  'ovelhinha-do-bom-pastor': {
    font: 'My Melody', primary: '#d14f78', secondary: '#3b7a4a', highlight: '#ffe2a8', deep: '36, 74, 104', glow: '255, 180, 200', sound: 'pop', visual: 'toon',
    entry: 'Vem pular de alegria comigo! “Eu sou o bom Pastor.” João\u00a010:11', eyebrow: 'Mais um dia no rebanho', age: (years) => `${years} no colinho do Bom Pastor.`,
  },
  'davi-o-pequeno-valente': {
    font: 'Patrulha', primary: '#b8562a', secondary: '#6a3a1c', highlight: '#ffdb7a', deep: '74, 38, 20', glow: '255, 180, 90', sound: 'harpa', visual: 'comic',
    entry: 'Sou pequeno, mas minha festa é gigante! “Eu venho a ti em nome do Senhor.” 1\u00a0Samuel\u00a017:45', eyebrow: 'Coragem de gente grande', age: (years) => `${years} de coragem e muita fé.`,
  },
  'daniel-e-os-leoes': {
    font: 'Monica', primary: '#c47a1a', secondary: '#4a3482', highlight: '#ffd670', deep: '46, 28, 84', glow: '255, 190, 90', sound: 'pop', visual: 'night',
    entry: 'Aqui até os leões são convidados! “O meu Deus enviou o seu anjo.” Daniel\u00a06:22', eyebrow: 'Os leões prometeram se comportar', age: (years) => `${years} rodeados de bons amigos.`,
  },
  'jonas-e-o-grande-peixe': {
    font: 'Bob Esponja', primary: '#1c86b4', secondary: '#1c4f86', highlight: '#ffe27a', deep: '4, 54, 92', glow: '70, 200, 240', sound: 'pop', visual: 'ocean',
    entry: 'Mergulhe nessa aventura! “Do Senhor vem a salvação.” Jonas\u00a02:9', eyebrow: 'Uma festa do tamanho de um peixão', age: (years) => `${years} navegando com Deus.`,
  },
  'moises-e-o-mar-aberto': {
    font: 'Minions', primary: '#1f83a4', secondary: '#8a5424', highlight: '#ffdf86', deep: '6, 60, 88', glow: '100, 215, 235', sound: 'harpa', visual: 'ocean',
    entry: 'O caminho da festa está aberto! “Entraram pelo meio do mar em seco.” Êxodo\u00a014:22', eyebrow: 'Pode passar, é por aqui', age: (years) => `${years} vendo maravilhas pelo caminho.`,
  },
  'jose-e-a-tunica-colorida': {
    font: 'Kuromi', primary: '#b8408a', secondary: '#4a3a9c', highlight: '#ffdc6a', deep: '56, 24, 84', glow: '255, 150, 110', sound: 'sininho', visual: 'retro',
    entry: 'Um dia cheio de sonhos e cores! “E o Senhor estava com José.” Gênesis\u00a039:2', eyebrow: 'Vista a sua cor mais alegre', age: (years) => `${years} de sonhos dados por Deus.`,
  },
  'rainha-ester': {
    font: 'Princesa Peach', primary: '#b83a8a', secondary: '#6a2f96', highlight: '#ffdf8a', deep: '80, 22, 84', glow: '255, 150, 220', sound: 'harpa', visual: 'dots',
    entry: 'Uma festa digna de rainha! “Quem sabe se para tal tempo como este...” Ester\u00a04:14', eyebrow: 'O palácio está em festa', age: (years) => `${years} de coragem e doçura.`,
  },
  'presente-de-deus': {
    font: 'Pato Donald', primary: '#3a7fc8', secondary: '#a8487a', highlight: '#ffe4a0', deep: '36, 56, 112', glow: '255, 210, 150', sound: 'sininho', visual: 'sky',
    entry: 'A resposta de uma oração faz aniversário! “O Senhor me concedeu a minha petição.” 1\u00a0Samuel\u00a01:27', eyebrow: 'Sonhado, orado e muito amado', age: (years) => `${years} sendo o nosso presente.`,
  },
};

const toYears = (age?: number) => `${age ?? ''} ${Number(age) === 1 ? 'ano' : 'anos'}`.trim();

function build(options: readonly { slug: OriginalThemeSlug; name: string }[], looks: Partial<Record<OriginalThemeSlug, Look>>, confirmation: (name: string) => string) {
  return options.map(({ slug, name }): [OriginalThemeSlug, SuperheroThemeConfig] => {
    const look = looks[slug]!;
    return [slug, {
      slug, name, backgroundUrl: mobile[slug], desktopBackgroundUrl: desktop[slug],
      musicUrl: music[slug] ?? '', clickSoundUrl: sounds[look.sound], fontFamily: `'${look.font} Invite', sans-serif`,
      primary: look.primary, secondary: look.secondary, highlight: look.highlight,
      panel: `rgba(${look.deep}, .78)`, panelStrong: `rgba(${look.deep}, .92)`, line: `rgba(${look.glow}, .34)`,
      overlay: tint(look.deep), glow: `rgba(${look.glow}, .42)`,
      cardRadius: look.radius ?? '30px', photoRadius: look.photo ?? '50%', headingTracking: '.01em', backgroundPosition: 'center', visual: look.visual,
      copy: { entry: look.entry, heroEyebrow: look.eyebrow, age: (age) => look.age(toYears(age)), confirmation },
    }];
  });
}

export const originalThemes = Object.fromEntries([
  ...build(adultThemeOptions, adultos, (name) => `Confirmado! Agora não vale desistir: a festa de ${name} conta com você.`),
  ...build(gospelThemeOptions, evangelicos, (name) => `Que alegria! Sua presença está confirmada na festa de ${name}. Deus abençoe!`),
  ...build(gospelKidsThemeOptions, infantis, (name) => `Oba! Sua presença está confirmada na festa de ${name}. Deus abençoe!`),
]) as Record<OriginalThemeSlug, SuperheroThemeConfig>;
