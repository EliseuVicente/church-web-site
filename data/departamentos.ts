export type Foto = {
  src: string;
  alt: string;
};

export type Atividade = {
  titulo: string;
  quando: string;
  descricao?: string;
};

export type ContatoDepto = {
  whatsapp?: string;
  instagram?: string;
};

export type Departamento = {
  slug: string;
  sigla: string;
  nome: string;
  publico: string;
  descricao: string;
  descricaoLonga: string;
  encontros: string;
  versiculo: { texto: string; referencia: string };
  atividades: Atividade[];
  fotos: Foto[];
  contato?: ContatoDepto;
  cor: "purple" | "blue";
};

export const departamentos: Departamento[] = [
  {
    slug: "jni",
    sigla: "JNI",
    nome: "Juventude Nazarena Internacional",
    publico: "Jovens (a partir de 16 anos)",
    descricao:
      "Espaço para os jovens crescerem na fé, na comunhão e na missão.",
    descricaoLonga:
      "A JNI é mais que um departamento — é uma família. Aqui os jovens encontram um ambiente vibrante de adoração, ensino bíblico aprofundado e relacionamentos genuínos. Promovemos cultos jovens, células nas casas, retiros, congressos regionais e ações sociais que marcam esta fase tão importante da vida. Nosso desejo é formar uma geração comprometida com Cristo, com a Palavra e com a missão da igreja no mundo.",
    encontros: "Sábados, 19h30",
    versiculo: {
      texto:
        "Ninguém despreze a tua mocidade; pelo contrário, torna-te padrão dos fiéis na palavra, no procedimento, no amor, na fé, na pureza.",
      referencia: "1 Timóteo 4:12",
    },
    atividades: [
      {
        titulo: "Culto Jovem",
        quando: "Todo sábado, 19h30",
        descricao: "Louvor, mensagem e momentos de oração.",
      },
      {
        titulo: "Células",
        quando: "Quartas, à noite, em casas",
        descricao: "Pequenos grupos para estudo e comunhão.",
      },
      {
        titulo: "Retiro anual",
        quando: "Janeiro",
        descricao: "Final de semana de imersão fora da cidade.",
      },
      {
        titulo: "Ações sociais",
        quando: "Mensalmente",
        descricao: "Servimos a comunidade e instituições parceiras.",
      },
    ],
    fotos: [
      {
        src: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=1200&auto=format&fit=crop",
        alt: "Jovens reunidos em culto",
      },
      {
        src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&auto=format&fit=crop",
        alt: "Momento de louvor",
      },
      {
        src: "https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=1200&auto=format&fit=crop",
        alt: "Comunhão entre os jovens",
      },
    ],
    contato: {
      instagram: "https://instagram.com/jni_SEU_USUARIO",
      whatsapp: "https://wa.me/5500000000000",
    },
    cor: "purple",
  },
  {
    slug: "teens",
    sigla: "Teens",
    nome: "Ministério de Adolescentes",
    publico: "Adolescentes (12 a 15 anos)",
    descricao:
      "Acompanhamos os adolescentes em uma fase de descobertas e fé firme.",
    descricaoLonga:
      "O ministério Teens existe para caminhar lado a lado com os adolescentes em uma das fases mais marcantes da vida. Nossos encontros combinam diversão, ensino bíblico relevante e relacionamentos saudáveis. Trabalhamos identidade, propósito, amizades, escolhas e fé prática — com muita criatividade e linguagem que conecta. Acreditamos que adolescentes podem viver com Cristo agora, e não só no futuro.",
    encontros: "Domingos, 17h30",
    versiculo: {
      texto:
        "Lembra-te do teu Criador nos dias da tua mocidade.",
      referencia: "Eclesiastes 12:1",
    },
    atividades: [
      {
        titulo: "Encontro semanal",
        quando: "Domingos, 17h30",
        descricao: "Dinâmicas, louvor e Palavra.",
      },
      {
        titulo: "Game Nights",
        quando: "Uma vez por mês",
        descricao: "Noite de jogos, comida e devocional.",
      },
      {
        titulo: "Acampatena",
        quando: "Anual",
        descricao: "Acampamento exclusivo de adolescentes.",
      },
    ],
    fotos: [
      {
        src: "https://images.unsplash.com/photo-1526976668912-1a811878dd37?w=1200&auto=format&fit=crop",
        alt: "Adolescentes em atividade",
      },
      {
        src: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=1200&auto=format&fit=crop",
        alt: "Grupo de adolescentes sorrindo",
      },
      {
        src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&auto=format&fit=crop",
        alt: "Momento de comunhão",
      },
    ],
    contato: {
      instagram: "https://instagram.com/teens_SEU_USUARIO",
    },
    cor: "blue",
  },
  {
    slug: "kids",
    sigla: "Kids",
    nome: "Ministério Infantil",
    publico: "Crianças (0 a 11 anos)",
    descricao:
      "Cuidamos das nossas crianças com amor, segurança e excelência.",
    descricaoLonga:
      "O Kids existe para apresentar Jesus às nossas crianças de forma alegre, criativa e acessível. Trabalhamos com aulas dinâmicas divididas por faixa etária, louvor infantil, atividades lúdicas e contação de histórias bíblicas. Nossa equipe é treinada e voluntária, e seguimos protocolos de segurança em todos os ambientes. Acreditamos que a fé semeada na infância dá frutos por toda a vida.",
    encontros: "Domingos, durante o culto da manhã",
    versiculo: {
      texto:
        "Deixai vir a mim os pequeninos, não os embaraceis, porque dos tais é o reino de Deus.",
      referencia: "Marcos 10:14",
    },
    atividades: [
      {
        titulo: "Kids no culto",
        quando: "Domingos, 09h00",
        descricao: "Aulas divididas por idade durante o culto.",
      },
      {
        titulo: "Férias Kids",
        quando: "Janeiro e julho",
        descricao: "Semana especial nas férias escolares.",
      },
      {
        titulo: "Dia das Crianças",
        quando: "Outubro",
        descricao: "Festa especial com mensagem e brincadeiras.",
      },
    ],
    fotos: [
      {
        src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1200&auto=format&fit=crop",
        alt: "Crianças brincando",
      },
      {
        src: "https://images.unsplash.com/photo-1587653263995-422546a7a569?w=1200&auto=format&fit=crop",
        alt: "Atividade infantil",
      },
      {
        src: "https://images.unsplash.com/photo-1602030638412-bb8dcc0bc8b0?w=1200&auto=format&fit=crop",
        alt: "Momento criativo das crianças",
      },
    ],
    contato: {
      whatsapp: "https://wa.me/5500000000000",
    },
    cor: "purple",
  },
  {
    slug: "dni",
    sigla: "DNI",
    nome: "Discipulado Nazareno Internacional",
    publico: "Toda a igreja",
    descricao:
      "Promove o crescimento espiritual por meio da Palavra e do discipulado.",
    descricaoLonga:
      "O DNI cuida da formação cristã de toda a igreja. Coordena a Escola Bíblica Dominical (EBD) com classes para todas as idades, materiais de discipulado da denominação, formação de novos discipuladores e o acompanhamento de novos convertidos. Cremos que cada cristão deve ser discipulado e discipular alguém — esta é a marca de uma igreja viva.",
    encontros: "Domingos, 9h (EBD)",
    versiculo: {
      texto:
        "Ide, portanto, fazei discípulos de todas as nações, batizando-os em nome do Pai, e do Filho, e do Espírito Santo.",
      referencia: "Mateus 28:19",
    },
    atividades: [
      {
        titulo: "Escola Bíblica Dominical",
        quando: "Domingos, 09h00",
        descricao: "Classes por faixa etária com estudo bíblico sistemático.",
      },
      {
        titulo: "Classe de novos convertidos",
        quando: "Quando há novos membros",
        descricao: "Acompanhamento dos primeiros passos na fé.",
      },
      {
        titulo: "Formação de discipuladores",
        quando: "Anual",
        descricao: "Capacitação para quem deseja discipular outros.",
      },
    ],
    fotos: [
      {
        src: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?w=1200&auto=format&fit=crop",
        alt: "Estudo da Bíblia em grupo",
      },
      {
        src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&auto=format&fit=crop",
        alt: "Bíblia aberta",
      },
      {
        src: "https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200&auto=format&fit=crop",
        alt: "Pessoas estudando juntas",
      },
    ],
    cor: "blue",
  },
  {
    slug: "mni",
    sigla: "MNI",
    nome: "Missão Nazarena Internacional",
    publico: "Toda a igreja",
    descricao:
      "Mobiliza a igreja para a missão global: oração, contribuição e envio.",
    descricaoLonga:
      "A MNI é o coração missionário da Igreja do Nazareno. Aqui mobilizamos a congregação por meio de três pilares: orar pelos missionários e povos não alcançados, contribuir com o Fundo Mundial de Missões, e enviar — apoiando vocacionados ao campo. Promovemos cultos missionários, recebemos missionários para testemunhar, e envolvemos crianças e jovens (através da Caravana e dos Embaixadores) com a paixão pela missão.",
    encontros: "Reuniões mensais — confira a agenda",
    versiculo: {
      texto:
        "E vereis a glória do Senhor, porque ouviu as vossas murmurações contra o Senhor; pois quem somos nós, para que murmureis contra nós?",
      referencia: "Atos 1:8",
    },
    atividades: [
      {
        titulo: "Culto missionário",
        quando: "Mensal",
        descricao: "Mensagem missionária e oferta para missões.",
      },
      {
        titulo: "Caravana e Embaixadores",
        quando: "Encontros semanais",
        descricao: "Crianças e adolescentes envolvidos com a missão.",
      },
      {
        titulo: "Visita de missionários",
        quando: "Conforme calendário",
        descricao: "Testemunhos de missionários do campo nacional e mundial.",
      },
    ],
    fotos: [
      {
        src: "https://images.unsplash.com/photo-1526512340740-9217d0159da9?w=1200&auto=format&fit=crop",
        alt: "Mapa-múndi e missões",
      },
      {
        src: "https://images.unsplash.com/photo-1604881991720-f91add269bed?w=1200&auto=format&fit=crop",
        alt: "Pessoas em oração",
      },
      {
        src: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1200&auto=format&fit=crop",
        alt: "Missão e serviço",
      },
    ],
    contato: {
      instagram: "https://instagram.com/mni_SEU_USUARIO",
    },
    cor: "purple",
  },
];

export function getDepartamento(slug: string): Departamento | undefined {
  return departamentos.find((d) => d.slug === slug);
}
