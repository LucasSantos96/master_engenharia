export interface Article {
  slug: string
  image: string
  category: string
  date: string
  title: string
  excerpt: string
  content: ArticleSection[]
}

export interface ArticleSection {
  heading?: string
  body: string
}

export const articles: Article[] = [
  {
    slug: "quando-seu-condominio-precisa-de-inspecao-predial",
    image: "/images/blog-1.png",
    category: "Inspeção Predial",
    date: "12 Mar 2025",
    title: "Quando o seu condomínio precisa de uma inspeção predial?",
    excerpt:
      "Entenda os prazos, a obrigatoriedade da NBR 16747 e como a inspeção protege moradores e o patrimônio.",
    content: [
      {
        body: "A inspeção predial é um dos instrumentos mais importantes para garantir a segurança de uma edificação. Mas muitos síndicos ainda têm dúvidas sobre quando ela é obrigatória, com que frequência deve ser realizada e quais consequências podem surgir pela sua ausência.",
      },
      {
        heading: "O que diz a NBR 16747",
        body: "A norma ABNT NBR 16747, publicada em 2020, estabelece os requisitos para a realização de inspeções prediais em edificações de uso residencial, comercial e de serviços. Ela define inspeção predial como a análise isolada ou combinada das condições técnicas, de uso e de manutenção da edificação, com o objetivo de identificar anomalias e falhas que comprometam a segurança, o desempenho e a vida útil da construção.",
      },
      {
        heading: "Periodicidade recomendada",
        body: "A periodicidade ideal da inspeção varia de acordo com a idade e o estado de conservação da edificação:\n\n• Edificações com até 5 anos: inspeção a cada 5 anos;\n• De 6 a 20 anos: a cada 3 anos;\n• Acima de 20 anos: anualmente.\n\nMuitos municípios brasileiros, incluindo São Paulo, possuem legislações próprias que tornam a inspeção obrigatória e podem exigir prazos ainda mais curtos. Por isso, é essencial verificar a legislação local além da norma federal.",
      },
      {
        heading: "O que é avaliado na inspeção",
        body: "Durante a inspeção predial, o engenheiro avalia estrutura, fachadas, cobertura, impermeabilização, instalações elétricas, hidráulicas e de gás, além de sistemas de prevenção e combate a incêndio. O resultado é um laudo técnico que classifica as anomalias por grau de urgência e orienta as ações corretivas e preventivas necessárias.",
      },
      {
        heading: "Responsabilidade do síndico",
        body: "O síndico é o representante legal do condomínio e, por isso, responde civil e criminalmente por omissões que resultem em acidentes. Manter a inspeção predial em dia é uma das formas mais objetivas de demonstrar que o gestor está cumprindo com seus deveres e agindo com diligência na proteção do patrimônio e dos moradores.",
      },
      {
        heading: "Por onde começar",
        body: "O primeiro passo é contratar um engenheiro habilitado — com registro ativo no CREA — para realizar a inspeção e emitir o laudo. A partir do diagnóstico, é possível montar um plano de manutenção estruturado e priorizar as intervenções de acordo com o grau de risco identificado. A Master Engenharia Condominial está pronta para apoiar o seu condomínio em todo esse processo.",
      },
    ],
  },
  {
    slug: "manutencao-preventiva-como-reduzir-custos-no-longo-prazo",
    image: "/images/blog-2.png",
    category: "Manutenção",
    date: "28 Fev 2025",
    title: "Manutenção preventiva: como reduzir custos no longo prazo",
    excerpt:
      "Um plano de manutenção bem estruturado evita gastos emergenciais e valoriza o imóvel. Veja por onde começar.",
    content: [
      {
        body: "Manutenção não é custo — é investimento. Essa distinção pode parecer simples, mas ainda é um obstáculo cultural em muitos condomínios brasileiros. O resultado de adiar reparos preventivos costuma ser um custo corretivo muito maior, além de riscos à segurança dos moradores.",
      },
      {
        heading: "Preventiva vs. Corretiva",
        body: "A manutenção preventiva é planejada com antecedência, executada em intervalos regulares e baseada no histórico e nas especificações dos fabricantes. A corretiva, por outro lado, acontece após a falha — quando o dano já ocorreu. Estudos do setor da construção civil indicam que cada R$ 1,00 gasto em manutenção preventiva evita entre R$ 5,00 e R$ 7,00 em manutenção corretiva. O contraste é ainda mais expressivo quando a falha resulta em sinistros ou interdições.",
      },
      {
        heading: "O que um plano de manutenção deve conter",
        body: "A ABNT NBR 5674 define as diretrizes para a manutenção de edificações e serve como referência para estruturar um plano eficiente. Um bom plano deve incluir:\n\n• Inventário de todos os sistemas e equipamentos da edificação;\n• Frequências de inspeção e manutenção por sistema (mensal, semestral, anual);\n• Histórico de ocorrências e intervenções realizadas;\n• Responsáveis técnicos por cada atividade;\n• Registro de garantias e manuais dos fabricantes.",
      },
      {
        heading: "Sistemas mais críticos em condomínios",
        body: "Alguns sistemas demandam atenção especial por seu impacto direto na segurança e no funcionamento cotidiano do condomínio:\n\n• Elevadores: manutenção mensal obrigatória por empresa especializada;\n• Sistema elétrico: verificação semestral do quadro de distribuição e SPDA;\n• Impermeabilização: inspeção anual de lajes, calhas e áreas úmidas;\n• Sistema de combate a incêndio: manutenção semestral de extintores, hidrantes e alarmes;\n• Fachadas: vistoria periódica de revestimentos, especialmente em edifícios acima de 5 pavimentos.",
      },
      {
        heading: "Como priorizar as intervenções",
        body: "Nem sempre é possível executar tudo de uma vez. A priorização deve considerar o grau de risco de cada anomalia, seguindo a classificação técnica: grau crítico (risco imediato à segurança), grau regular (exige atenção no curto prazo) e grau mínimo (pode ser planejado). Anomalias críticas nunca devem ser postergadas.",
      },
      {
        heading: "O papel da assessoria técnica",
        body: "Condomínios que contam com assessoria de engenharia têm maior facilidade para estruturar e manter o plano de manutenção atualizado, negociar contratos com fornecedores e tomar decisões baseadas em dados técnicos. A Master Engenharia Condominial oferece esse suporte de forma contínua, ajudando síndicos a transformar manutenção em gestão estratégica.",
      },
    ],
  },
  {
    slug: "o-papel-do-sindico-na-seguranca-tecnica-da-edificacao",
    image: "/images/blog-3.png",
    category: "Gestão",
    date: "10 Fev 2025",
    title: "O papel do síndico na segurança técnica da edificação",
    excerpt:
      "Responsabilidades legais e como a assessoria de engenharia apoia o síndico nas decisões certas.",
    content: [
      {
        body: "O síndico ocupa uma posição de alta responsabilidade na gestão condominial. Além das tarefas administrativas e financeiras, ele é o responsável legal pela conservação da edificação e pela segurança de todos os seus ocupantes. Compreender o alcance dessa responsabilidade é fundamental para uma gestão segura e eficiente.",
      },
      {
        heading: "O que diz a lei",
        body: "O Código Civil Brasileiro (Lei 10.406/2002), em seu artigo 1.348, estabelece que compete ao síndico conservar e guardar as partes comuns e zelar pela prestação dos serviços que interessem aos possuidores. O Código Penal também pode responsabilizar o síndico em casos de omissão que resultem em acidentes — caracterizando crime culposo por negligência ou imprudência.",
      },
      {
        heading: "Responsabilidades técnicas do síndico",
        body: "Na prática, o síndico é responsável por:\n\n• Garantir que inspeções prediais sejam realizadas nos prazos exigidos pela legislação;\n• Contratar prestadores de serviço habilitados e com registro nos conselhos profissionais;\n• Manter o Plano de Manutenção da edificação atualizado;\n• Zelar pelo funcionamento dos sistemas de segurança (SPDA, combate a incêndio, CFTV);\n• Comunicar os condôminos sobre riscos e providências tomadas;\n• Documentar todas as intervenções realizadas.",
      },
      {
        heading: "O risco da tomada de decisão sem suporte técnico",
        body: "Uma das principais armadilhas enfrentadas pelos síndicos é tomar decisões técnicas baseadas apenas em orçamentos recebidos de fornecedores — sem ter uma visão independente e qualificada sobre o problema. Isso pode levar à contratação de serviços desnecessários, à escolha de soluções inadequadas ou à postergação de intervenções urgentes.",
      },
      {
        heading: "Como a assessoria de engenharia apoia o síndico",
        body: "A assessoria técnica especializada oferece ao síndico uma visão imparcial e fundamentada sobre o estado da edificação. O engenheiro assessor atua como um parceiro estratégico, auxiliando na:\n\n• Leitura e interpretação de laudos e relatórios técnicos;\n• Avaliação e aprovação de orçamentos e escopo de serviços;\n• Fiscalização de obras e serviços contratados;\n• Tomada de decisões baseadas em critérios técnicos e normativos;\n• Representação perante órgãos públicos quando necessário.",
      },
      {
        heading: "Documentação como proteção",
        body: "Manter registros organizados de todas as inspeções, manutenções e intervenções realizadas é uma das melhores formas de o síndico demonstrar que agiu com responsabilidade. Em caso de questionamentos por condôminos ou processos judiciais, a documentação técnica é a principal linha de defesa do gestor.",
      },
      {
        heading: "Conte com quem entende de engenharia condominial",
        body: "Gerir um condomínio com segurança exige mais do que boa vontade — exige conhecimento técnico. A Master Engenharia Condominial foi criada para ser esse suporte especializado para síndicos que querem tomar as decisões certas, reduzir riscos e garantir o bem-estar de todos os moradores.",
      },
    ],
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}
