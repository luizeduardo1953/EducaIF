export type Course = {
  slug: string;
  title: string;
  category: string;
  level: string;
  hours: number;
  description: string;
  instructor: string;
  bio: string;
  initials: string;
  art: string;
  skills: string[];
  modules: { title: string; lessons: string[] }[];
};
export const courses: Course[] = [
  {
    slug: "introducao-a-programacao",
    title: "Introdução à programação",
    category: "Tecnologia",
    level: "Iniciante",
    hours: 30,
    description:
      "Dê seus primeiros passos no mundo da programação. Aprenda a pensar de forma lógica e transforme suas ideias em soluções com Python, mesmo começando do zero.",
    instructor: "Ana Souza",
    bio: "Professora de tecnologia e desenvolvedora. Acredita que aprender programação pode ser simples, criativo e acessível para todo mundo.",
    initials: "AS",
    art: "code",
    skills: [
      "Entender lógica, variáveis e tipos de dados",
      "Criar condições, repetições e funções em Python",
      "Construir um projeto prático para seu portfólio",
    ],
    modules: [
      {
        title: "Primeiros passos na programação",
        lessons: [
          "O que é um algoritmo e como pensar em soluções",
          "Instalação do Python e primeiro programa",
          "Variáveis, tipos de dados e operadores",
        ],
      },
      {
        title: "Decisões e repetições",
        lessons: [
          "Condições com if, elif e else",
          "Repetições com for e while",
          "Exercícios de lógica com listas",
        ],
      },
      {
        title: "Funções e organização do código",
        lessons: [
          "Criando e reutilizando funções",
          "Parâmetros, retornos e tratamento de erros",
          "Organizando seu primeiro projeto",
        ],
      },
      {
        title: "Projeto prático: controle de gastos",
        lessons: [
          "Planejamento e entrada de dados",
          "Implementação e testes do programa",
          "Publicação e próximos passos",
        ],
      },
    ],
  },
  {
    slug: "matematica-basica",
    title: "Matemática básica",
    category: "Exatas",
    level: "Iniciante",
    hours: 24,
    description:
      "Fortaleça sua base e ganhe confiança para resolver problemas do dia a dia. Revise conceitos essenciais com exemplos claros e exercícios aplicados.",
    instructor: "Carlos Lima",
    bio: "Professor de matemática com foco em aprendizagem prática e resolução de problemas. Ensina a enxergar a matemática para além das fórmulas.",
    initials: "CL",
    art: "math",
    skills: [
      "Resolver operações com frações e números decimais",
      "Aplicar porcentagens e regra de três",
      "Interpretar problemas e resolver equações",
    ],
    modules: [
      {
        title: "Números e operações",
        lessons: [
          "Números inteiros, racionais e decimais",
          "Operações fundamentais e suas propriedades",
          "Frações e expressões numéricas",
        ],
      },
      {
        title: "Proporção no cotidiano",
        lessons: [
          "Razão e proporção",
          "Regra de três simples",
          "Porcentagens, descontos e juros simples",
        ],
      },
      {
        title: "Álgebra sem complicação",
        lessons: [
          "Expressões algébricas",
          "Equações do primeiro grau",
          "Problemas aplicados e revisão final",
        ],
      },
    ],
  },
  {
    slug: "gestao-de-projetos",
    title: "Gestão de projetos",
    category: "Gestão",
    level: "Intermediário",
    hours: 20,
    description:
      "Tire boas ideias do papel. Aprenda a planejar atividades, organizar uma equipe e acompanhar entregas com ferramentas simples de gestão de projetos.",
    instructor: "Mariana Costa",
    bio: "Gestora de projetos e educadora. Ajuda equipes a trabalhar com clareza, colaboração e objetivos possíveis de alcançar.",
    initials: "MC",
    art: "project",
    skills: [
      "Definir escopo, objetivos e entregas",
      "Organizar tarefas, prazos e responsabilidades",
      "Acompanhar riscos e avaliar resultados",
    ],
    modules: [
      {
        title: "Da ideia ao planejamento",
        lessons: [
          "O que define um projeto",
          "Objetivos, público e escopo",
          "Entregas e critérios de sucesso",
        ],
      },
      {
        title: "Organização e execução",
        lessons: [
          "Cronograma e responsabilidades",
          "Kanban e acompanhamento de tarefas",
          "Comunicação e gestão de riscos",
        ],
      },
      {
        title: "Entrega e aprendizado",
        lessons: [
          "Monitoramento dos indicadores",
          "Apresentação dos resultados",
          "Retrospectiva e projeto final",
        ],
      },
    ],
  },
];
