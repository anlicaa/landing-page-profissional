// Todo o conteúdo da página fica neste arquivo.

export const pessoa = {
  nome: 'Analice Ferreira da Silva',
  titulo: 'Técnica em Informática',
  frase:
    'Crio sites e sistemas web simples de usar e cuido dos computadores e redes que mantêm tudo funcionando.',
  cidade: 'Antônio Martins, RN',
  ano: 2026,
  foto: '/foto-analice.png',
  fotoAlt:
    'Analice, jovem de cabelo escuro e cacheado, com jaqueta preta e blusa clara, em um ambiente decorado com plantas',
  sobre: [
    'Sou estudante do curso Técnico Integrado em Informática no Instituto Federal do Rio Grande do Norte (IFRN), com interesse no desenvolvimento de soluções tecnológicas, na organização da informação e na construção de projetos que conectem tecnologia e conhecimento. Ao longo da minha formação, venho desenvolvendo habilidades em programação, desenvolvimento web, modelagem de bancos de dados e análise de sistemas, utilizando tecnologias como Python, JavaScript, React, HTML, CSS e PostgreSQL. Tenho especial interesse em pesquisa, inovação e produção acadêmica, buscando constantemente ampliar meus conhecimentos e transformar o aprendizado em projetos práticos. Acredito na tecnologia não apenas como ferramenta de desenvolvimento, mas também como meio de preservar informações, compartilhar conhecimento e criar possibilidades.'
  ],
}

export const menu = [
  { id: 1, texto: 'Sobre', href: '#sobre' },
  { id: 2, texto: 'Serviços', href: '#servicos' },
  { id: 3, texto: 'Habilidades', href: '#habilidades' },
  { id: 4, texto: 'Projetos', href: '#projetos' },
  { id: 5, texto: 'Trajetória', href: '#trajetoria' },
  { id: 6, texto: 'Contato', href: '#contato' },
]

export const servicos = [
  {
    id: 1,
    nome: 'Criação de sites',
    descricao:
      'Páginas e sistemas web responsivos, que funcionam bem no celular e no computador.',
  },
  {
    id: 2,
    nome: 'Manutenção de computadores',
    descricao:
      'Limpeza, formatação, instalação de programas e troca de componentes.',
  },
  {
    id: 3,
    nome: 'Redes',
    descricao:
      'Configuração de roteadores e Wi-Fi e organização de redes pequenas em casa ou no comércio.',
  },
  {
    id: 4,
    nome: 'Suporte técnico',
    descricao:
      'Ajuda para resolver problemas do dia a dia com computadores, sistemas e internet.',
  },
]

export const habilidades = [
  {
    id: 1,
    grupo: 'Desenvolvimento',
    itens: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Banco de dados e ORM', 'PostgreSQL', 'FastAPI'],
  },
  {
    id: 2,
    grupo: 'Infraestrutura',
    itens: ['Manutenção de computadores', 'Redes de computadores', 'Instalação de sistemas'],
  },
  {
    id: 3,
    grupo: 'Ferramentas',
    itens: ['Git e GitHub', 'VS Code', 'Vite', 'Vercel'],
  },
  {
    id: 4,
    grupo: 'Comportamentais',
    itens: ['Organização', 'Vontade de aprender', 'Trabalho em equipe', 'Comunicação'],
  },
]

export const projetos = [
  {
    id: 1,
    nome: 'Sistema Escolar Completo',
    descricao:
      'Sistema web para organizar a rotina de uma escola, com cadastro e consulta de informações em uma interface simples de usar.',
    imagem: '/projetos/sistema-escolar.svg',
    imagemAlt:
      'Ilustração de uma tela de sistema com menu lateral e tabela de registros',
    tecnologias: ['JavaScript', 'CSS', 'HTML'],
    codigo: 'https://github.com/anlicaa/Sistema-Escolar-Completo',
    online: '',
  },
  {
    id: 2,
    nome: 'Cadastro de Livros',
    descricao:
      'Sistema para cadastrar livros, com formulário de entrada de dados e lista dos livros já registrados. Feito na disciplina de Programação para Internet.',
    imagem: '/projetos/cadastro-livros.svg',
    imagemAlt:
      'Ilustração de um formulário de cadastro ao lado de uma fileira de livros coloridos',
    tecnologias: ['JavaScript', 'CSS', 'HTML'],
    codigo: 'https://github.com/anlicaa/PPI-cadastro-livros',
    online: '',
  },
  {
    id: 3,
    nome: 'Código final com ORM',
    descricao:
      'Projeto final da disciplina de Programação para Banco de Dados. Usa ORM, uma técnica que conecta os objetos do programa às tabelas de um banco de dados relacional.',
    imagem: '/projetos/codigo-orm.svg',
    imagemAlt:
      'Ilustração de um código à esquerda ligado por uma seta a uma tabela de banco de dados à direita',
    tecnologias: ['Python', 'ORM', 'Banco de dados relacional'],
    codigo: 'https://github.com/Projetos-sala-nalice-e-kaue/C-digo-FINAL-com-ORM',
    online: '',
  },
]

export const trajetoria = [
  {
    id: 1,
    marco: 'Entrada no curso',
    descricao:
      'Comecei o Técnico Integrado em Informática no IFRN, Campus Pau dos Ferros.',
  },
  {
    id: 2,
    marco: 'Primeiros projetos',
    descricao:
      'Criei meus primeiros sistemas com python, html e css.',
  },
  {
    id: 3,
    marco: 'Banco de dados',
    descricao:
      'Aprendi a ligar programas a bancos de dados com Python e ORM.',
  },
  {
    id: 4,
    marco: 'Projeto Integrador',
    descricao:
      'Etapa do curso em que junto o que aprendi em um projeto maior, feito em grupo.',
  },
  {
    id: 5,
    marco: 'Próximos passos',
    descricao:
      'Conquistar o primeiro estágio em desenvolvimento web e seguir aprendendo.',
  },
]

export const contatos = [
  {
    id: 1,
    nome: 'E-mail',
    texto: 'analice.f@escolar.ifrn.edu.br',
    href: 'mailto:analice.f@escolar.ifrn.edu.br',
  },
  {
    id: 2,
    nome: 'LinkedIn',
    texto: 'https://www.linkedin.com/in/analice-ferreira-da-silva-80b645453/',
    href: 'https://www.linkedin.com/in/analice-ferreira-da-silva-80b645453/',
  },
  {
    id: 3,
    nome: 'GitHub',
    texto: 'github.com/anlicaa',
    href: 'https://github.com/anlicaa',
  },
]
