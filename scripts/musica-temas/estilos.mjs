// Acompanhamentos. Cada letra é uma parte do compasso; "x" forte, "o" fraco, "-" segura, "." silêncio.
// Baixo: 1 fundamental, 3 terça, 5 quinta, 8 oitava. Dedilhado (arp): número da nota do acorde, do grave ao agudo.
const D = { bumbo: 36, aro: 37, caixa: 38, palma: 39, chimbal: 42, aberto: 46, prato: 49, conducao: 51, pandeiro: 54, bongoA: 60, bongoG: 61, congaM: 62, congaA: 63, congaG: 64, agogoA: 67, agogoG: 68, maraca: 70, reco: 73, clave: 75, bloco: 76, blocoG: 77, cuica: 79, trianguloM: 80, triangulo: 81, ganza: 82, surdoM: 86, surdo: 87, tomG: 45, tomM: 47, tomA: 50 };
export const percussao = D;

export const estilos = {
  samba: {
    bateria: { surdo: '....x.......x...', surdoM: 'o.......o.......', ganza: 'xooxxooxxooxxoox', bloco: 'x.x.xx.x.x.xx.x.', pandeiro: '..o...o...o..oo.', cuica: '..........o..o..' },
    baixo: '1.....55....5.1.', prog: 32,
    comp: [{ prog: 24, pat: 'x.xo.x.xx.xo.x.o', centro: 69, vol: 72, pan: 40 }, { prog: 24, tipo: 'arp', pat: '1..34.3.1..34.2.', centro: 55, vol: 60, pan: 80 }],
  },
  choro: {
    bateria: { ganza: 'xooxxooxxooxxoox', pandeiro: 'x..ox.o.x..ox.o.', bloco: 'x..x..x.x..x..x.' },
    baixo: '1...5...8...5.3.', prog: 32,
    comp: [{ prog: 24, pat: 'xxox.xoxxxox.xox', centro: 70, vol: 62, pan: 40 }, { prog: 24, pat: '..x...x...x...x.', centro: 57, vol: 62, pan: 86 }],
  },
  sertanejo: {
    bateria: { bumbo: 'x.....x.x.......', aro: '....x.......x..o', ganza: 'x.oox.oox.oox.oo', trianguloM: '..o...o...o...o.' },
    baixo: '1-----5-1---5---', prog: 33,
    comp: [{ prog: 25, pat: 'x..ox.xo.ox.x.xo', centro: 60, vol: 74, pan: 36 }, { prog: 21, pat: 'x---....x-x-....', centro: 64, vol: 44, pan: 92 }],
  },
  forro: {
    bateria: { bumbo: 'x..x....x..x....', aro: '......x.......x.', triangulo: '..x...x...x...x.', trianguloM: 'oo.ooo.ooo.ooo.o', ganza: 'x.xxx.xxx.xxx.xx' },
    baixo: '1--1--5-1--1--5-', prog: 33,
    comp: [{ prog: 21, pat: '..x-..x-..x-..xx', centro: 62, vol: 64, pan: 84 }, { prog: 25, pat: 'x.oxx.oxx.oxx.ox', centro: 60, vol: 52, pan: 36 }],
  },
  pop: {
    bateria: { bumbo: 'x...x...x...x...', palma: '....x.......x...', chimbal: 'x.ooo.oox.ooo.oo', aberto: '..x...x...x...x.' },
    baixo: '1.1..1.1..1.1.8.', prog: 38,
    comp: [{ prog: 81, pat: 'x..x..x...x..x..', centro: 64, vol: 34, pan: 44 }, { prog: 5, pat: 'x..x..x-..x..x-.', centro: 60, vol: 62, pan: 84 }],
    pad: { prog: 89, vol: 40 },
  },
  funk: {
    bateria: { bumbo: 'x..x..x....x..x.', palma: '....x..x....x...', chimbal: 'x.x.x.x.x.x.x.xo', congaA: '..x..x....x..x..', congaG: '......xx......x.' },
    baixo: '1..1..5...1.8.5.', prog: 38,
    comp: [{ prog: 62, pat: 'x..x......x.x...', centro: 63, vol: 46, pan: 44 }, { prog: 27, pat: '..x..xx...x..xx.', centro: 62, vol: 50, pan: 88 }],
  },
  comedia: {
    bateria: { bloco: '....x.......x...', aro: 'x.......x.......', triangulo: '............o...' },
    baixo: '1.......5.......', prog: 58,
    comp: [{ prog: 45, pat: '....x.......x...', centro: 64, vol: 80, pan: 46 }, { prog: 70, pat: '....x.......x...', centro: 53, vol: 54, pan: 84 }],
  },
  faroeste: {
    bateria: { bloco: 'x..xx..xx..xx..x', bumbo: 'x.......x.......', pandeiro: '....x.......x...' },
    baixo: '1..1..5.1..1..5.', prog: 32,
    comp: [{ prog: 25, pat: 'x..xx..xx..xx..x', centro: 57, vol: 66, pan: 38 }, { prog: 27, tipo: 'arp', pat: '1-------3-------', centro: 52, vol: 50, pan: 88 }],
    pad: { prog: 48, vol: 34 },
  },
  jornal: {
    bateria: { bumbo: 'x.....x.x.....x.', caixa: '....x..x....x.xx', chimbal: 'xoxoxoxoxoxoxoxo' },
    baixo: '1.11.11.1.11.11.', prog: 38, prato: true,
    comp: [{ prog: 48, tipo: 'arp', pat: '1213121312131213', centro: 67, vol: 58, pan: 44 }, { prog: 61, pat: 'x.......x..x....', centro: 60, vol: 66, pan: 84 }],
    pad: { prog: 50, vol: 44 },
  },
  treino: {
    bateria: { bumbo: 'x...x...x...x...', palma: '....x.......x...', chimbal: '..x...x...x...x.', caixa: '..............oo' },
    baixo: '..11..11..11..11', prog: 39, prato: true,
    comp: [{ prog: 81, tipo: 'arp', pat: '1323142313231423', centro: 66, vol: 36, pan: 46 }, { prog: 90, pat: '..x-..x-..x-..x-', centro: 62, vol: 34, pan: 82 }],
  },
  bossa: {
    bateria: { bumbo: 'o..oo..oo..oo..o', aro: 'x..x..x...x..x..', ganza: 'xoxoxoxoxoxoxoxo' },
    baixo: '1-----5-5-----1-', prog: 32,
    comp: [{ prog: 24, pat: 'x-.x-.x-..x-.x-.', centro: 60, vol: 74, pan: 40 }],
    pad: { prog: 48, vol: 24 },
  },
  uke: {
    bateria: { bumbo: 'x.......x.......', palma: '....o.......o...', ganza: 'x.o.x.o.x.o.x.o.', bloco: '......x.......x.' },
    baixo: '1---5---1---5---', prog: 32,
    comp: [{ prog: 24, pat: 'x.x.oxo.x.x.oxo.', centro: 69, vol: 84, pan: 40 }, { prog: 11, pat: 'x-------........', centro: 72, vol: 26, pan: 90 }],
  },
  tropical: {
    bateria: { bumbo: 'x...x...x...x...', palma: '....x.......x...', ganza: 'xoxoxoxoxoxoxoxo', congaA: '...x..x....x..x.', congaG: '.......x.......x' },
    baixo: '1..1...5..1...5.', prog: 38,
    comp: [{ prog: 12, tipo: 'arp', pat: '1.3.2.4.1.3.4.2.', centro: 72, vol: 66, pan: 42 }, { prog: 5, pat: 'x..x..x...x..x..', centro: 60, vol: 54, pan: 84 }],
    pad: { prog: 89, vol: 36 },
  },
  anos80: {
    bateria: { bumbo: 'x.......x.x.....', caixa: '....x.......x...', chimbal: 'x.x.x.x.x.x.x.x.', pandeiro: '....o.......o...' },
    baixo: '1.1.1.1.1.1.1.8.', prog: 38, prato: true,
    comp: [{ prog: 5, tipo: 'arp', pat: '1.2.3.4.3.2.3.2.', centro: 64, vol: 64, pan: 44 }, { prog: 62, pat: '..........x.x...', centro: 65, vol: 42, pan: 84 }],
    pad: { prog: 50, vol: 44 },
  },
  disco: {
    bateria: { bumbo: 'x...x...x...x...', caixa: '....x.......x...', chimbal: 'x.oox.oox.oox.oo', aberto: '..x...x...x...x.', pandeiro: 'x.x.x.x.x.x.x.x.' },
    baixo: '1.8.1.8.1.8.1.8.', prog: 33, prato: true,
    comp: [{ prog: 28, pat: '..xo..xo.xxo..xo', centro: 64, vol: 54, pan: 36 }, { prog: 48, pat: 'x-------..x.x.x.', centro: 70, vol: 46, pan: 88 }],
  },
  bolero: {
    bateria: { bumbo: 'x.......x.......', maraca: 'x.xxx.x.x.x.x.x.', bongoA: 'x.o.x.o.x.o...o.', bongoG: '............x...', aro: '....x.....x.....' },
    baixo: '1-----..5---1---', prog: 32,
    comp: [{ prog: 24, tipo: 'arp', pat: '1.3.4.3.2.3.4.3.', centro: 59, vol: 74, pan: 40 }],
    pad: { prog: 48, vol: 50 },
  },
  jazz: {
    bateria: { conducao: 'x...x..xx...x..x', chimbal: '....x.......x...', bumbo: 'o.......o.......' },
    baixo: '1---3---5---3---', prog: 32, suingue: true,
    comp: [{ prog: 0, pat: '...x..x-.......x', centro: 60, vol: 58, pan: 44 }],
  },
  bregafunk: {
    bateria: { bumbo: 'x..x..x.x..x..x.', caixa: '...x..x....x..x.', palma: '....x.......x...', chimbal: 'x.x.x.x.x.x.x.x.', agogoA: 'x..x........x...', agogoG: '......x.........' },
    baixo: '1..1..5.1..1..8.', prog: 38,
    comp: [{ prog: 81, pat: '...x..x....x..x.', centro: 64, vol: 34, pan: 44 }, { prog: 13, tipo: 'arp', pat: '1..2..3.4..3..2.', centro: 72, vol: 60, pan: 86 }],
  },
  chip: {
    bateria: { bumbo: 'x.....x.x.......', caixa: '....x.......x...', chimbal: 'x.x.x.x.x.x.x.x.' },
    baixo: '1.8.1.8.1.8.1.8.', prog: 80, volBaixo: 58,
    comp: [{ prog: 80, tipo: 'arp', pat: '1234123412341234', centro: 72, vol: 26, pan: 90 }],
  },
  epico: {
    bateria: { bumbo: 'x.......x.....x.', tomG: 'x..x..x.x..x..xx', caixa: '........o..o..oo' },
    baixo: '1-------1---5---', prog: 43, prato: true,
    comp: [{ prog: 48, pat: 'x.xxx.xxx.xxx.xx', centro: 57, vol: 60, pan: 44 }, { prog: 60, pat: 'x-------x-------', centro: 57, vol: 60, pan: 84 }],
    pad: { prog: 52, vol: 54 },
  },
  piano: {
    bateria: {}, baixo: '1---------------', prog: 32, volBaixo: 58,
    comp: [{ prog: 0, tipo: 'arp', pat: '1.2.3.4.3.4.3.2.', centro: 57, vol: 66, pan: 58 }],
    pad: { prog: 49, vol: 38 },
  },
  violao: {
    bateria: { ganza: 'o...o...o...o...' }, baixo: '1-------5-------', prog: 32, volBaixo: 60,
    comp: [{ prog: 25, tipo: 'arp', pat: '1.3.4.2.3.4.3.2.', centro: 58, vol: 84, pan: 48 }],
    pad: { prog: 49, vol: 32 },
  },
  hino: {
    bateria: {}, baixo: '1---1---1---1---', prog: 32, volBaixo: 48,
    comp: [{ prog: 0, pat: 'x---x---x---x---', centro: 58, vol: 66, pan: 56 }],
    pad: { prog: 19, vol: 24 },
  },
  crescente: {
    bateria: { bumbo: 'x.......x.......', caixa: '........x.......', tomG: 'o..o..o.o..o..o.', chimbal: 'o.o.o.o.o.o.o.o.' },
    baixo: '1.1.1.1.1.1.1.1.', prog: 33, prato: true,
    comp: [{ prog: 0, tipo: 'arp', pat: '1.3.4.3.1.3.4.3.', centro: 64, vol: 62, pan: 48 }, { prog: 27, tipo: 'arp', pat: '4..3..2.4..3..2.', centro: 70, vol: 42, pan: 88 }],
    pad: { prog: 48, vol: 50 },
  },
  louvor: {
    bateria: { bumbo: 'x.....x.x.....x.', caixa: '....x.......x...', palma: '....x.......x...', chimbal: 'x.x.x.x.x.x.x.x.', pandeiro: 'x.oox.oox.oox.oo' },
    baixo: '1...1.1.5.1...5.', prog: 33, prato: true,
    comp: [{ prog: 25, pat: 'x..xo.xo.xo.x.xo', centro: 60, vol: 72, pan: 38 }, { prog: 0, pat: 'x-----x---x-----', centro: 62, vol: 58, pan: 78 }],
    pad: { prog: 16, vol: 26 },
  },
  crianca: {
    bateria: { bumbo: 'x.......x.......', palma: '....x.......x...', triangulo: '......o.......o.', ganza: 'x.o.x.o.x.o.x.o.', bloco: '..x...x...x...x.' },
    baixo: '1...5...1...5...', prog: 32,
    comp: [{ prog: 24, pat: '..x...x...x...x.', centro: 67, vol: 76, pan: 40 }, { prog: 12, tipo: 'arp', pat: '1...3...2...3...', centro: 72, vol: 56, pan: 90 }],
  },
  selva: {
    bateria: { congaG: 'x.....x.x.....x.', congaA: '..x.x....x..x...', congaM: '...o...o...o...o', bloco: 'x..x..x...x.x...', ganza: 'x.x.x.x.x.x.x.x.', palma: '....x.......x...' },
    baixo: '1..1..5...1.5...', prog: 32,
    comp: [{ prog: 12, pat: 'x..x..x...x.x...', centro: 64, vol: 72, pan: 42 }, { prog: 24, pat: '..x...x...x...x.', centro: 62, vol: 54, pan: 86 }],
  },
  oriente: {
    bateria: { congaG: 'x.....x.........', congaA: '..x.x.......x...', pandeiro: 'x.x.x.xxx.x.x.xx', palma: '....x.......x.x.' },
    baixo: '1..1..1.5...1...', prog: 32,
    comp: [{ prog: 24, pat: 'x..xx.x.x..xx.x.', centro: 60, vol: 66, pan: 40 }, { prog: 46, tipo: 'arp', pat: '1.2.3.4.5.4.3.2.', centro: 64, vol: 48, pan: 88 }],
  },
  // Compassos de três: 12 partes.
  marujo: {
    bateria: { bumbo: 'x.....x.....', caixa: '...o.....o..', pandeiro: 'x.xo.ox.xo.o', palma: '......x.....' },
    baixo: '1.....5.....', prog: 32, partes: 12,
    comp: [{ prog: 21, pat: 'x--..xx--..x', centro: 62, vol: 58, pan: 84 }, { prog: 25, pat: 'x..x.xx..x.x', centro: 60, vol: 64, pan: 38 }],
  },
  valsa: {
    bateria: { triangulo: 'o...........' }, baixo: '1-----------', prog: 32, volBaixo: 62, partes: 12,
    comp: [{ prog: 46, tipo: 'arp', pat: '1.2.3.4.3.2.', centro: 62, vol: 66, pan: 44 }, { prog: 45, pat: '....x...x...', centro: 64, vol: 46, pan: 84 }],
    pad: { prog: 49, vol: 34 },
  },
  ninar: {
    bateria: {}, baixo: '1-----5-----', prog: 32, volBaixo: 56, partes: 12,
    comp: [{ prog: 24, tipo: 'arp', pat: '1.2.3.4.3.2.', centro: 60, vol: 74, pan: 44 }],
    pad: { prog: 49, vol: 34 },
  },
};
