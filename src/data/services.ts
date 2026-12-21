import type { IconName } from './icons';

export interface RelatedLink {
  href: string;
  title: string;
  text: string;
  icon: IconName;
}

export const NUVEMSHOP_PATH = '/servicos/desenvolvimento/nuvemshop';
export const MIGRACAO_NUVEMSHOP_PATH = '/servicos/desenvolvimento/migracao-nuvemshop';
export const MARKETPLACES_PATH = '/servicos/integracao/marketplaces';

export interface Service {
  slug: string;
  path: string;
  title: string;
  /** Primeira linha do H1 (o restante vai em itálico terracota). */
  h1Lead: string;
  h1Accent: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  icon: IconName;
  benefits: string[];
  includes: string[];
  process: [string, string][];
  partners?: string[];
  /** Cards de serviços relacionados (páginas filhas ou irmãs). */
  related?: RelatedLink[];
  seo: { title: string; description: string };
}

/** Conteúdo portado de codigo-fonte/app.js (servicePages). */
export const services: Service[] = [
  {
    slug: 'consultoria',
    path: '/servicos/consultoria',
    title: 'Consultoria em e-commerce',
    h1Lead: 'Consultoria em',
    h1Accent: 'e-commerce',
    eyebrow: 'Estratégia para crescer com clareza',
    subtitle: 'Transforme seu negócio digital com estratégia',
    description:
      'Consultoria estratégica e personalizada para identificar oportunidades, corrigir gargalos e potencializar resultados.',
    icon: 'compass',
    benefits: ['Diagnóstico completo do e-commerce', 'Plano de ação personalizado', 'Acompanhamento e mentoria'],
    includes: ['Análise técnica e operacional', 'Roadmap de prioridades', 'Reuniões periódicas', 'Suporte de especialistas'],
    process: [
      ['Mapeamento', 'Análise detalhada do cenário atual e identificação de oportunidades.'],
      ['Desenvolvimento', 'Elaboração do plano de ação e definição de estratégias.'],
      ['Implementação', 'Acompanhamento e ajustes contínuos para garantir resultados.'],
    ],
    seo: {
      title: 'Consultoria em E-commerce | AF Negócios Digitais',
      description:
        'Consultoria em e-commerce com diagnóstico completo, plano de ação priorizado e mentoria para corrigir gargalos e vender mais na sua loja virtual.',
    },
  },
  {
    slug: 'desenvolvimento',
    path: '/servicos/desenvolvimento',
    title: 'Desenvolvimento de e-commerce',
    h1Lead: 'Desenvolvimento de',
    h1Accent: 'e-commerce',
    eyebrow: 'Lojas virtuais e plataformas',
    subtitle: 'Lojas virtuais modernas e escaláveis',
    description:
      'Desenvolvimento de lojas virtuais sob medida, seguras e otimizadas para performance e conversão.',
    icon: 'store',
    benefits: ['Design responsivo e exclusivo', 'Integração de pagamentos', 'SEO otimizado'],
    includes: ['Briefing e planejamento', 'Desenvolvimento ágil', 'Testes e homologação', 'Suporte pós-lançamento'],
    process: [
      ['Mapeamento', 'Entendimento do público, objetivos e diferenciais.'],
      ['Desenvolvimento', 'Criação da loja virtual com tecnologia de ponta.'],
      ['Implementação', 'Publicação, testes finais e suporte contínuo.'],
    ],
    partners: ['Nuvemshop — parceiro certificado', 'Linx Commerce', 'Uappi'],
    related: [
      { href: NUVEMSHOP_PATH, title: 'Nuvemshop', text: 'Implementação, personalização e suporte para sua loja virtual.', icon: 'store' },
      { href: MIGRACAO_NUVEMSHOP_PATH, title: 'Migração para Nuvemshop', text: 'Troque de plataforma sem perder produtos, clientes nem posições no Google.', icon: 'workflow' },
    ],
    seo: {
      title: 'Criação de Loja Virtual Profissional | AF Negócios Digitais',
      description:
        'Criação de loja virtual sob medida em Nuvemshop, Linx Commerce e Uappi: layout responsivo, pagamento, frete, SEO e integração com ERP. Peça um orçamento.',
    },
  },
  {
    slug: 'ia',
    path: '/servicos/ia',
    title: 'Sistemas com Inteligência Artificial',
    h1Lead: 'Sistemas com',
    h1Accent: 'Inteligência Artificial',
    eyebrow: 'IA aplicada ao negócio real',
    subtitle: 'Automatize e personalize com inteligência',
    description: 'Soluções de IA sob medida para automação, personalização e decisões inteligentes.',
    icon: 'sparkles',
    benefits: ['Chatbots inteligentes', 'Recomendações personalizadas', 'Análise preditiva'],
    includes: ['Desenvolvimento de modelos IA', 'Integração com sistemas', 'Treinamento e suporte'],
    process: [
      ['Mapeamento', 'Identificação de oportunidades para IA no seu negócio.'],
      ['Desenvolvimento', 'Criação e treinamento de modelos inteligentes.'],
      ['Implementação', 'Integração e acompanhamento dos resultados.'],
    ],
    seo: {
      title: 'Inteligência Artificial para E-commerce | AF Negócios',
      description:
        'Inteligência artificial para e-commerce: chatbot no WhatsApp, recomendações personalizadas e análise preditiva integradas aos seus sistemas.',
    },
  },
  {
    slug: 'bi',
    path: '/servicos/bi',
    title: 'Business Intelligence (BI)',
    h1Lead: 'Business Intelligence',
    h1Accent: '(BI)',
    eyebrow: 'Dados para decidir melhor',
    subtitle: 'Transforme dados em decisões',
    description: 'Soluções de BI com dashboards, relatórios e análises para impulsionar o crescimento.',
    icon: 'chart',
    benefits: ['Dashboards interativos', 'Relatórios automatizados', 'KPIs personalizados'],
    includes: ['Mapeamento de indicadores', 'Desenvolvimento de painéis', 'Treinamento de equipe'],
    process: [
      ['Mapeamento', 'Levantamento de necessidades e indicadores.'],
      ['Desenvolvimento', 'Criação de dashboards e relatórios.'],
      ['Implementação', 'Treinamento e acompanhamento dos resultados.'],
    ],
    seo: {
      title: 'Dashboard e BI para E-commerce | AF Negócios Digitais',
      description:
        'Dashboard para e-commerce com KPIs de vendas, margem, estoque e marketing em um só lugar. BI com relatórios automáticos para decidir com dados.',
    },
  },
  {
    slug: 'automacao',
    path: '/servicos/automacao',
    title: 'Automação de Processos',
    h1Lead: 'Automação de',
    h1Accent: 'Processos',
    eyebrow: 'Mais eficiência na operação',
    subtitle: 'Eficiência e redução de custos',
    description:
      'Automatize tarefas repetitivas e aumente a eficiência do seu negócio com automação inteligente.',
    icon: 'workflow',
    benefits: ['Mapeamento de processos', 'Desenvolvimento de integrações', 'Workflows automatizados'],
    includes: ['Análise de gargalos', 'Criação de fluxos', 'Monitoramento e alertas'],
    process: [
      ['Mapeamento', 'Identificação de gargalos e oportunidades.'],
      ['Desenvolvimento', 'Criação de integrações e automações.'],
      ['Implementação', 'Monitoramento e suporte contínuo.'],
    ],
    seo: {
      title: 'Automação de Processos para E-commerce | AF Negócios',
      description:
        'Automação de processos para e-commerce: pedidos, estoque, notas e avisos ao cliente em workflows automáticos, com monitoramento e alertas.',
    },
  },
  {
    slug: 'sites',
    path: '/servicos/sites',
    title: 'Sites Institucionais',
    h1Lead: 'Sites',
    h1Accent: 'Institucionais',
    eyebrow: 'Presença digital profissional',
    subtitle: 'Uma presença digital forte e profissional',
    description:
      'Desenvolvimento de sites institucionais modernos, responsivos e otimizados para resultados.',
    icon: 'window',
    benefits: ['Design exclusivo', 'Responsividade total', 'SEO avançado'],
    includes: ['Layout personalizado', 'CMS integrado', 'Otimização de performance'],
    process: [
      ['Mapeamento', 'Levantamento de requisitos e identidade visual.'],
      ['Desenvolvimento', 'Criação do site com foco em performance.'],
      ['Implementação', 'Publicação e otimização para SEO.'],
    ],
    seo: {
      title: 'Criação de Site Institucional | AF Negócios Digitais',
      description:
        'Criação de site institucional profissional: design exclusivo, responsivo, rápido, com CMS e SEO avançado para sua empresa ser encontrada no Google.',
    },
  },
  {
    slug: 'trafego',
    path: '/servicos/trafego',
    title: 'Gestão de Tráfego Pago',
    h1Lead: 'Gestão de',
    h1Accent: 'Tráfego Pago',
    eyebrow: 'Growth & performance',
    subtitle: 'Atraia mais clientes e vendas',
    description:
      'Campanhas estratégicas em Google Ads, Facebook Ads e outras plataformas para maximizar resultados.',
    icon: 'megaphone',
    benefits: ['Planejamento de campanhas', 'Criação de anúncios', 'Otimização de investimento'],
    includes: ['Gestão de contas', 'Relatórios de performance', 'Remarketing'],
    process: [
      ['Mapeamento', 'Análise do público e definição de objetivos.'],
      ['Desenvolvimento', 'Criação e otimização das campanhas.'],
      ['Implementação', 'Acompanhamento e ajustes para maximizar ROI.'],
    ],
    seo: {
      title: 'Gestão de Tráfego Pago para E-commerce | AF Negócios',
      description:
        'Gestão de tráfego pago para e-commerce em Google Ads e Meta Ads: campanhas, remarketing e relatórios focados em vendas e retorno do investimento.',
    },
  },
  {
    slug: 'erp',
    path: '/servicos/erp',
    title: 'Implementação de ERPs',
    h1Lead: 'Implementação de',
    h1Accent: 'ERPs',
    eyebrow: 'Sistemas e gestão conectados',
    subtitle: 'Centralize e automatize sua gestão',
    description:
      'Implementação de sistemas ERP sob medida para automatizar processos e centralizar a gestão.',
    icon: 'database',
    benefits: ['Diagnóstico e planejamento', 'Parametrização e customização', 'Integração de sistemas'],
    includes: ['Treinamento da equipe', 'Suporte pós-implantação', 'Acompanhamento contínuo'],
    process: [
      ['Mapeamento', 'Entendimento das necessidades e processos.'],
      ['Desenvolvimento', 'Parametrização e integração do ERP.'],
      ['Implementação', 'Treinamento e suporte pós-implantação.'],
    ],
    partners: ['Olist ERP Tiny — parceiro certificado'],
    seo: {
      title: 'Implementação Olist Tiny ERP | AF Negócios Digitais',
      description:
        'Implementação Olist Tiny ERP por parceiro certificado: parametrização, integração com loja e marketplaces, migração, treinamento e suporte.',
    },
  },
  {
    slug: 'integracao',
    path: '/servicos/integracao',
    title: 'Integração de Sistemas',
    h1Lead: 'Integração de',
    h1Accent: 'Sistemas',
    eyebrow: 'Sua operação em sintonia',
    subtitle: 'Conecte todas as áreas do seu negócio',
    description: 'Integrações inteligentes entre plataformas, ERPs, e-commerces e APIs.',
    icon: 'plug',
    benefits: ['Mapeamento de necessidades', 'Desenvolvimento de APIs', 'Sincronização de dados'],
    includes: ['Monitoramento 24/7', 'Documentação completa', 'Suporte técnico'],
    process: [
      ['Mapeamento', 'Identificação dos sistemas e fluxos a integrar.'],
      ['Desenvolvimento', 'Criação de APIs e conectores sob medida.'],
      ['Implementação', 'Monitoramento, documentação e suporte.'],
    ],
    related: [
      { href: MARKETPLACES_PATH, title: 'Integração com marketplaces', text: 'Mercado Livre, Shopee, Amazon e Magalu conectados à sua loja e ao ERP.', icon: 'plug' },
    ],
    seo: {
      title: 'Integração de E-commerce, ERP e Marketplaces | AF Negócios',
      description:
        'Integração de e-commerce com ERP e marketplaces (Mercado Livre, Shopee, Amazon): estoque e pedidos sincronizados, APIs sob medida e monitoramento 24/7.',
    },
  },
];

export const serviceByPath = (path: string) => services.find((s) => s.path === path);

/** Páginas de serviço filhas: mesmo modelo de página, rota própria (ver src/pages/servicos/*). */
export const subServices = {
  migracaoNuvemshop: {
    slug: 'migracao-nuvemshop',
    path: MIGRACAO_NUVEMSHOP_PATH,
    title: 'Migração para Nuvemshop',
    h1Lead: 'Migração para',
    h1Accent: 'Nuvemshop',
    eyebrow: 'Troque de plataforma com segurança',
    subtitle: 'Mude de plataforma sem perder vendas nem posições no Google',
    description:
      'Migração completa da sua loja virtual para a Nuvemshop, com produtos e clientes transferidos, redirecionamentos 301 e uma virada planejada.',
    icon: 'workflow',
    benefits: ['Migração de produtos e clientes', 'SEO preservado com redirecionamentos 301', 'Virada planejada para não parar as vendas'],
    includes: ['Diagnóstico da loja atual', 'Configuração de pagamento, frete e layout', 'Testes antes da virada', 'Acompanhamento pós-migração'],
    process: [
      ['Mapeamento', 'Levantamento de produtos, clientes, URLs, integrações e personalizações da loja atual.'],
      ['Desenvolvimento', 'Montagem da nova loja na Nuvemshop, importação dos dados e criação dos redirecionamentos.'],
      ['Implementação', 'Testes, virada do domínio e acompanhamento de vendas e SEO após a troca.'],
    ],
    partners: ['Nuvemshop — parceiro Silver'],
    related: [
      { href: NUVEMSHOP_PATH, title: 'Nuvemshop', text: 'Implementação, personalização e suporte para sua loja virtual.', icon: 'store' },
    ],
    seo: {
      title: 'Migração para Nuvemshop sem Perder SEO | AF Negócios',
      description:
        'Migre sua loja virtual para a Nuvemshop com parceiro Silver: produtos e clientes transferidos, redirecionamentos 301 e virada planejada.',
    },
  },
  marketplaces: {
    slug: 'integracao-marketplaces',
    path: MARKETPLACES_PATH,
    title: 'Integração com Marketplaces',
    h1Lead: 'Integração com',
    h1Accent: 'marketplaces',
    eyebrow: 'Venda em mais canais sem retrabalho',
    subtitle: 'Mercado Livre, Shopee, Amazon e Magalu conectados à sua operação',
    description:
      'Integração da sua loja virtual e do ERP com os principais marketplaces, com estoque unificado e pedidos centralizados.',
    icon: 'plug',
    benefits: ['Estoque unificado entre todos os canais', 'Pedidos centralizados no ERP', 'Anúncios e preços gerenciados em um só lugar'],
    includes: ['Configuração das contas e integrações', 'Cadastro e publicação de anúncios', 'Monitoramento das sincronizações', 'Suporte técnico'],
    process: [
      ['Mapeamento', 'Escolha dos marketplaces, análise do catálogo e da operação atual.'],
      ['Desenvolvimento', 'Configuração das integrações com a loja e o ERP e publicação dos anúncios.'],
      ['Implementação', 'Testes de pedidos e estoque, monitoramento e ajustes contínuos.'],
    ],
    partners: ['Olist ERP Tiny — parceiro certificado'],
    related: [
      { href: '/servicos/erp', title: 'Implementação de ERPs', text: 'Centralize estoque, pedidos e notas fiscais em um ERP para e-commerce.', icon: 'database' },
    ],
    seo: {
      title: 'Integração com Mercado Livre e Shopee | AF Negócios',
      description:
        'Integração com marketplaces: conecte sua loja e seu ERP ao Mercado Livre, Shopee, Amazon e Magalu, com estoque unificado e pedidos automáticos.',
    },
  },
} satisfies Record<string, Service>;
