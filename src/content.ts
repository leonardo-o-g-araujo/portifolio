export type Language = 'pt' | 'en'

export const profile = {
  name: 'Leonardo Araújo',
  email: 'leogutharaujo@gmail.com',
  website: 'https://leonardoogaraujo.com',
  linkedin: 'https://www.linkedin.com/in/leonardo-o-g-araujo/',
  github: 'https://github.com/leonardo-o-g-araujo',
}

const commonProjects = [
  { title: 'My CGPP', style: 'store', tags: ['React', 'TypeScript', 'Material UI'] },
  { title: 'Dignitude', style: 'dashboard', tags: ['AngularJS', '.NET', 'SQL Server'] },
  { title: 'GlinttNextBot', style: 'creative', tags: ['Angular', 'Angular Material', 'Streaming'] },
]

export const translations = {
  pt: {
    locale: 'pt-BR', portfolio: 'Portfólio', role: 'Engenheiro de Software Full Stack',
    introduction: 'Engenheiro de software na EasyWorks, atuando na integração de marketplaces com soluções de gestão logística.',
    about: 'Sou engenheiro de software full stack com experiência em integrações de marketplaces, aplicações corporativas e APIs. Minha trajetória inclui sistemas de saúde, serviços públicos, faturamento e integrações bancárias, com tecnologias como React, Angular, TypeScript e .NET.',
    nav: ['Sobre', 'Competências', 'Integrações', 'Experiência', 'Contato'],
    navLabel: 'Navegação principal', openMenu: 'Abrir menu', closeMenu: 'Fechar menu',
    home: 'início', language: 'Idioma', hire: 'Fale comigo', hello: 'OLÁ, EU SOU',
    explore: 'Explorar integrações', contactAction: 'Entrar em contato', scroll: 'Rolar para sobre',
    aboutLabel: 'SOBRE MIM', aboutTitle: 'Prazer, sou', download: 'Baixar currículo', cvFile: '/curriculo.pdf', area: 'ÁREA DE ATUAÇÃO',
    skillsLabel: 'COMPETÊNCIAS', skillsTitle: 'Minha stack',
    agentsLabel: 'INTELIGÊNCIA ARTIFICIAL', agentsTitle: 'Gestão de agentes de IA',
    agentsDescription: 'Utilizo GPT Codex e Claude Code no trabalho de desenvolvimento de software. Organizo tarefas para os agentes, acompanho as alterações e reviso os resultados antes de integrar o código.',
    agentsFocus: ['Delegação de tarefas', 'Revisão de código', 'Validação de resultados'],
    services: [
      ['Frontend', 'React, Angular, TypeScript, Material UI e JavaScript.'],
      ['Backend e APIs', 'C#, ASP.NET Core, APIs REST, Entity Framework e JWT.'],
      ['Dados e integrações', 'SQL Server, PostgreSQL e integrações com MuleSoft.'],
      ['Cloud e qualidade', 'Azure, CI/CD, Git, Jest, xUnit e testes automatizados.'],
    ],
    current: 'ATUAÇÃO ATUAL', marketplace: 'Integração de marketplaces', location: 'São Paulo, Brasil',
    marketplaceDescription: 'Atuo na integração de marketplaces aos aplicativos da EasyWorks para gestão de armazéns (WMS) e transportadoras (TMS).',
    platforms: ['Mercado Livre', 'Magalu', 'Shopee', 'Amazon', 'TikTok Shop'],
    experienceLabel: 'TRAJETÓRIA PROFISSIONAL', experienceTitle: 'Experiência na GlinttGlobal',
    experienceDetail: 'Engenheiro de Software Full Stack · Setembro de 2021 a novembro de 2025',
    initiatives: 'Projetos e iniciativas', illustration: 'Ilustração original', closeProject: 'Fechar projeto',
    projects: [
      ['Plataforma de saúde', 'Responsável pelo frontend de uma plataforma para médicos gerenciarem exames genéticos e históricos de pacientes em diferentes hospitais. Desenvolvi componentes, fluxos de cadastro e aprovação, filtros e importação de CSV.'],
      ['Benefícios sociais', 'Atuei na evolução de uma plataforma de benefícios sociais. Investiguei um gargalo entre AngularJS, APIs .NET e SQL Server e implementei um índice direcionado para melhorar a recuperação de dados.'],
      ['Chatbot corporativo', 'Consolidei versões do frontend Angular em uma base compartilhada, implementei temas por ambiente e melhorei a apresentação de respostas de IA recebidas em streaming.'],
    ],
    educationLabel: 'FORMAÇÃO', educationTitle: 'Educação e certificações',
    education: [
      ['Mestrado em Informática', 'Instituto Politécnico de Bragança, Portugal · 2021'],
      ['Bacharelado em Ciência da Computação', 'Universidade Tecnológica Federal do Paraná · 2021'],
    ],
    contactLabel: 'CONTATO', contactTitle: 'Vamos conversar?', contactText: 'Um espaço para iniciar uma conversa sobre novos projetos.',
    email: 'Enviar e-mail', back: 'Voltar ao topo', description: 'Portfólio de Leonardo Araújo, engenheiro de software full stack.',
  },
  en: {
    locale: 'en', portfolio: 'Portfolio', role: 'Full Stack Software Engineer',
    introduction: 'Software engineer at EasyWorks, integrating marketplaces with logistics management solutions.',
    about: 'I am a full stack software engineer experienced in marketplace integrations, enterprise applications and APIs. My background includes healthcare, public services, billing and banking integrations, using technologies such as React, Angular, TypeScript and .NET.',
    nav: ['About', 'Skills', 'Integrations', 'Experience', 'Contact'],
    navLabel: 'Main navigation', openMenu: 'Open menu', closeMenu: 'Close menu',
    home: 'home', language: 'Language', hire: 'Get in touch', hello: 'HELLO, I AM',
    explore: 'Explore integrations', contactAction: 'Contact me', scroll: 'Scroll to about',
    aboutLabel: 'ABOUT ME', aboutTitle: 'Hi, I’m', download: 'Download CV', cvFile: '/curriculo-en.pdf', area: 'FIELD OF WORK',
    skillsLabel: 'SKILLS', skillsTitle: 'My tech stack',
    agentsLabel: 'ARTIFICIAL INTELLIGENCE', agentsTitle: 'AI agent management',
    agentsDescription: 'I use GPT Codex and Claude Code in my software development work. I organize tasks for agents, monitor changes and review results before integrating code.',
    agentsFocus: ['Task delegation', 'Code review', 'Result validation'],
    services: [
      ['Frontend', 'React, Angular, TypeScript, Material UI and JavaScript.'],
      ['Backend and APIs', 'C#, ASP.NET Core, REST APIs, Entity Framework and JWT.'],
      ['Data and integrations', 'SQL Server, PostgreSQL and MuleSoft integrations.'],
      ['Cloud and quality', 'Azure, CI/CD, Git, Jest, xUnit and automated testing.'],
    ],
    current: 'CURRENT ROLE', marketplace: 'Marketplace integration', location: 'São Paulo, Brazil',
    marketplaceDescription: 'I integrate marketplaces with EasyWorks applications for warehouse management (WMS) and transportation management (TMS).',
    platforms: ['Mercado Livre', 'Magalu', 'Shopee', 'Amazon', 'TikTok Shop'],
    experienceLabel: 'PROFESSIONAL EXPERIENCE', experienceTitle: 'Experience at GlinttGlobal',
    experienceDetail: 'Full Stack Software Engineer · September 2021 to November 2025',
    initiatives: 'Projects and initiatives', illustration: 'Original illustration', closeProject: 'Close project',
    projects: [
      ['Healthcare platform', 'Led frontend development for a platform used by doctors to manage genetic tests and patient histories across hospitals. Built components, registration and approval workflows, filters and CSV imports.'],
      ['Social benefits', 'Helped enhance a social benefits platform. Investigated a bottleneck across AngularJS, .NET APIs and SQL Server, and implemented a targeted index to improve data retrieval.'],
      ['Enterprise chatbot', 'Consolidated Angular frontend versions into a shared codebase, implemented environment-specific themes and improved the display of streaming AI responses.'],
    ],
    educationLabel: 'EDUCATION', educationTitle: 'Education and certifications',
    education: [
      ['Master’s in Informatics', 'Polytechnic Institute of Bragança, Portugal · 2021'],
      ['Bachelor’s in Computer Science', 'Federal University of Technology – Paraná · 2021'],
    ],
    contactLabel: 'CONTACT', contactTitle: 'Let’s talk?', contactText: 'Get in touch to discuss new projects.',
    email: 'Send email', back: 'Back to top', description: 'Leonardo Araújo’s portfolio, full stack software engineer.',
  },
}

export function localizedContent(language: Language) {
  const t = translations[language]
  return {
    t,
    profile: { ...profile, role: t.role, introduction: t.introduction, about: t.about },
    marketplaceExperience: { company: 'EasyWorks', location: t.location, title: t.marketplace, description: t.marketplaceDescription, platforms: t.platforms },
    projects: commonProjects.map((project, i) => ({ ...project, category: t.projects[i][0], description: t.projects[i][1] })),
    education: t.education.map(([title, detail]) => ({ title, detail })),
  }
}
