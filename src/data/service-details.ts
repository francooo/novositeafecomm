import type { Faq } from './content';

/**
 * Conteúdo de SEO das páginas de serviço: palavra-chave principal, texto de visão geral,
 * público e FAQ (que também vira JSON-LD FAQPage). Chave = slug em services.ts.
 */
export interface ServiceDetails {
  /** Palavra-chave principal da página (referência editorial; ver plano de SEO). */
  keyword: string;
  overviewTitle: string;
  overviewAccent: string;
  overview: string[];
  forWho: string[];
  faqs: Faq[];
}

export const serviceDetails: Record<string, ServiceDetails> = {
  consultoria: {
    keyword: 'consultoria em e-commerce',
    overviewTitle: 'Consultoria em e-commerce para',
    overviewAccent: 'decidir com segurança.',
    overview: [
      'Uma consultoria em e-commerce começa pelo diagnóstico: entendemos como sua loja virtual vende hoje, onde estão os gargalos de conversão, de operação e de tecnologia, e quais oportunidades trazem mais resultado com menos esforço.',
      'A partir disso, montamos um plano de ação com prioridades claras, responsáveis e prazos. Você sabe o que fazer primeiro, o que pode esperar e quanto cada mudança tende a impactar o negócio.',
      'Depois da entrega do plano, seguimos junto com reuniões periódicas e mentoria para a equipe. A consultoria pode ser pontual ou contínua, e serve tanto para quem está começando quanto para quem já fatura e quer crescer com mais previsibilidade.',
    ],
    forWho: [
      'Lojas virtuais com vendas estagnadas ou abaixo do esperado',
      'Empresas que vão migrar de plataforma ou reestruturar a operação',
      'Negócios físicos que querem começar a vender online com estratégia',
      'Equipes que precisam de prioridades claras para investir em tecnologia',
    ],
    faqs: [
      {
        question: 'O que é feito em uma consultoria em e-commerce?',
        answer:
          'Fazemos um diagnóstico técnico e operacional da loja (plataforma, catálogo, checkout, frete, pagamentos, marketing e integrações), identificamos gargalos e oportunidades e entregamos um plano de ação priorizado, com acompanhamento na execução.',
      },
      {
        question: 'Em quanto tempo recebo as primeiras recomendações?',
        answer: 'As primeiras recomendações chegam em até 2 semanas após o início da consultoria.',
      },
      {
        question: 'Preciso já ter uma loja virtual para contratar?',
        answer:
          'Não. Também atendemos empresas que ainda vão começar a vender online, ajudando a escolher plataforma, modelo de operação e prioridades antes do investimento.',
      },
      {
        question: 'A consultoria é pontual ou contínua?',
        answer:
          'Os dois formatos são possíveis. Você pode contratar um diagnóstico com plano de ação ou manter o acompanhamento com reuniões periódicas e mentoria.',
      },
    ],
  },

  desenvolvimento: {
    keyword: 'criação de loja virtual',
    overviewTitle: 'Criação de loja virtual',
    overviewAccent: 'pensada para vender.',
    overview: [
      'Criar uma loja virtual vai além de escolher um tema. Planejamos a estrutura de categorias, as páginas de produto, o checkout, os meios de pagamento e o frete para que o cliente encontre o que procura e conclua a compra sem atrito.',
      'Trabalhamos com Nuvemshop (somos parceiro Silver), Linx Commerce, Uappi e outras plataformas de mercado, escolhendo a que faz sentido para o seu porte, catálogo e orçamento. O layout é responsivo, a loja nasce com boas práticas de SEO e já pode ser integrada a ERP e marketplaces.',
      'O projeto segue etapas claras: briefing, desenvolvimento, testes e homologação. Depois da publicação, continuamos com suporte para ajustes, novas funcionalidades e evolução da loja.',
    ],
    forWho: [
      'Quem vai abrir a primeira loja virtual',
      'Lojas que precisam de um layout mais profissional e que converta mais',
      'Empresas que vão migrar de plataforma sem perder vendas nem SEO',
      'Operações que precisam integrar a loja ao ERP e a marketplaces',
    ],
    faqs: [
      {
        question: 'Quanto tempo leva para criar uma loja virtual?',
        answer:
          'Depende do escopo e da plataforma. Em projetos de desenvolvimento, a primeira versão (MVP) costuma ficar pronta entre 4 e 8 semanas.',
      },
      {
        question: 'Qual plataforma de e-commerce é melhor para minha loja?',
        answer:
          'Depende do tamanho do catálogo, do volume de pedidos, das integrações necessárias e do orçamento. Trabalhamos com Nuvemshop, Linx Commerce, Uappi, Shopify, WooCommerce, VTEX e Magento, e indicamos a opção mais adequada no briefing.',
      },
      {
        question: 'A loja já vem otimizada para o Google?',
        answer:
          'Sim. A loja é entregue com estrutura de SEO: URLs amigáveis, títulos e descrições, dados estruturados, boa velocidade e layout responsivo para celular.',
      },
      {
        question: 'Vocês fazem a integração com pagamento, frete e ERP?',
        answer:
          'Sim. Configuramos meios de pagamento e frete e podemos integrar a loja ao ERP e a marketplaces como Mercado Livre, Shopee, Amazon e Magazine Luiza.',
      },
      {
        question: 'Existe suporte depois que a loja é publicada?',
        answer:
          'Sim. Há suporte pós-lançamento e planos de suporte contínuo para manutenção, ajustes e novas funcionalidades.',
      },
    ],
  },

  ia: {
    keyword: 'inteligência artificial para e-commerce',
    overviewTitle: 'Inteligência artificial',
    overviewAccent: 'aplicada ao seu e-commerce.',
    overview: [
      'A inteligência artificial já resolve problemas práticos no e-commerce: responde clientes a qualquer hora, recomenda produtos com base no comportamento de compra, ajuda a prever demanda e automatiza tarefas que hoje tomam o tempo da equipe.',
      'Começamos mapeando onde a IA gera resultado real no seu negócio, sem projetos de vitrine. Depois desenvolvemos a solução, seja um chatbot de atendimento, um sistema de recomendação ou uma análise preditiva, e integramos aos sistemas que você já usa.',
      'A equipe recebe treinamento para operar e acompanhar a solução, e seguimos monitorando os resultados para ajustar o que for preciso.',
    ],
    forWho: [
      'Lojas com alto volume de atendimento repetitivo no WhatsApp ou chat',
      'E-commerces que querem aumentar o ticket médio com recomendações',
      'Operações que precisam prever estoque e demanda com mais precisão',
      'Empresas que querem usar IA com foco em resultado, não em modismo',
    ],
    faqs: [
      {
        question: 'Como a inteligência artificial pode ajudar meu e-commerce?',
        answer:
          'Os usos mais comuns são chatbots de atendimento, recomendações personalizadas de produtos, análise preditiva de vendas e estoque e automação de tarefas operacionais.',
      },
      {
        question: 'O chatbot funciona no WhatsApp?',
        answer:
          'Sim. O chatbot pode atender pelo WhatsApp, pelo site e por outros canais, respondendo dúvidas frequentes e encaminhando para um atendente quando necessário.',
      },
      {
        question: 'A solução de IA se integra aos meus sistemas atuais?',
        answer:
          'Sim. A integração com loja virtual, ERP e demais sistemas faz parte do projeto, para que a IA trabalhe com os dados reais da operação.',
      },
      {
        question: 'Preciso ter uma equipe técnica para usar IA?',
        answer:
          'Não. Entregamos a solução funcionando, treinamos a equipe para operar e oferecemos suporte para ajustes e evolução.',
      },
    ],
  },

  bi: {
    keyword: 'dashboard para e-commerce',
    overviewTitle: 'Dashboards e BI',
    overviewAccent: 'para seu e-commerce.',
    overview: [
      'Os dados da sua loja virtual ficam espalhados entre plataforma, ERP, marketplaces, anúncios e planilhas. Com Business Intelligence, reunimos tudo em dashboards claros para você acompanhar vendas, margem, estoque, marketing e atendimento em um só lugar.',
      'Primeiro definimos com você os indicadores que realmente importam para o negócio, como faturamento, ticket médio, taxa de conversão, custo por aquisição e giro de estoque. Depois construímos os painéis e relatórios automatizados, que se atualizam sem trabalho manual.',
      'A equipe é treinada para ler e usar os dashboards no dia a dia, e as decisões passam a ser tomadas com base em números, não em impressões.',
    ],
    forWho: [
      'Gestores que perdem horas montando relatórios em planilhas',
      'Lojas que vendem em vários canais e não têm visão consolidada',
      'Empresas que querem acompanhar margem e lucro por produto ou canal',
      'Equipes de marketing que precisam medir o retorno das campanhas',
    ],
    faqs: [
      {
        question: 'Quais indicadores um dashboard de e-commerce deve ter?',
        answer:
          'Os principais são faturamento, número de pedidos, ticket médio, taxa de conversão, custo por aquisição, margem por produto e canal, giro de estoque e recompra. Os KPIs são definidos de acordo com os objetivos de cada negócio.',
      },
      {
        question: 'O dashboard junta dados da loja, do ERP e dos marketplaces?',
        answer:
          'Sim. O objetivo do BI é consolidar as fontes de dados da operação em uma visão única, com atualização automática.',
      },
      {
        question: 'Preciso saber programar para usar os dashboards?',
        answer:
          'Não. Os painéis são interativos e feitos para uso no dia a dia, e a equipe recebe treinamento para consultar e interpretar os dados.',
      },
      {
        question: 'Os relatórios são atualizados automaticamente?',
        answer: 'Sim. Os relatórios são automatizados, sem necessidade de exportar e colar dados em planilhas.',
      },
    ],
  },

  automacao: {
    keyword: 'automação de processos para e-commerce',
    overviewTitle: 'Automação de processos',
    overviewAccent: 'para sua operação render mais.',
    overview: [
      'Boa parte do trabalho em um e-commerce é repetitivo: lançar pedidos, atualizar estoque e preço, emitir notas, avisar o cliente sobre o envio, conciliar pagamentos. Cada tarefa manual custa tempo e abre espaço para erro.',
      'Mapeamos os processos da sua operação, identificamos os gargalos e criamos workflows automatizados e integrações que fazem esse trabalho sozinhos. A equipe deixa de copiar dados entre sistemas e passa a cuidar do que gera resultado.',
      'As automações contam com monitoramento e alertas: se algo sair do esperado, você fica sabendo na hora. Seguimos com suporte contínuo para ajustar e ampliar os fluxos conforme o negócio cresce.',
    ],
    forWho: [
      'Operações que crescem e precisam de mais gente só para tarefas manuais',
      'Lojas com erros frequentes de estoque, preço ou status de pedido',
      'Empresas que usam vários sistemas que não conversam entre si',
      'Gestores que querem reduzir custo operacional sem perder qualidade',
    ],
    faqs: [
      {
        question: 'Quais processos de e-commerce podem ser automatizados?',
        answer:
          'Entre os mais comuns estão importação de pedidos, atualização de estoque e preço, emissão de notas, notificações de envio ao cliente, conciliação de pagamentos e geração de relatórios.',
      },
      {
        question: 'Automação substitui a minha equipe?',
        answer:
          'Não. A automação tira da equipe as tarefas repetitivas e sujeitas a erro, liberando tempo para atendimento, vendas e melhorias no negócio.',
      },
      {
        question: 'O que acontece se uma automação falhar?',
        answer:
          'As automações têm monitoramento e alertas. Se algum fluxo sair do esperado, a equipe é avisada para agir rapidamente.',
      },
      {
        question: 'Posso começar automatizando só um processo?',
        answer:
          'Sim. Muitas empresas começam pelo processo que mais consome tempo e ampliam as automações aos poucos.',
      },
    ],
  },

  sites: {
    keyword: 'criação de site institucional',
    overviewTitle: 'Criação de site institucional',
    overviewAccent: 'que gera contatos.',
    overview: [
      'Um site institucional é, muitas vezes, o primeiro contato de um cliente com a sua empresa. Ele precisa transmitir confiança, explicar com clareza o que você faz e facilitar o próximo passo, seja um orçamento, uma ligação ou uma mensagem no WhatsApp.',
      'Criamos sites com design exclusivo, responsivos para celular e com foco em performance: páginas rápidas carregam melhor, convertem mais e são favorecidas pelo Google. O site já nasce com SEO avançado, dados estruturados e um CMS para você atualizar o conteúdo.',
      'Cuidamos do processo completo, do levantamento da identidade visual à publicação e otimização para os buscadores.',
    ],
    forWho: [
      'Empresas que ainda não têm site ou têm um site desatualizado',
      'Prestadores de serviço que querem receber contatos pelo Google',
      'Negócios que precisam de um site rápido e fácil de atualizar',
      'Marcas que passaram por reposicionamento ou nova identidade visual',
    ],
    faqs: [
      {
        question: 'O site institucional funciona bem no celular?',
        answer: 'Sim. Todos os sites são responsivos e pensados primeiro para a navegação no celular.',
      },
      {
        question: 'Vou conseguir atualizar o conteúdo sozinho?',
        answer: 'Sim. O site pode ter um CMS integrado para você editar textos, imagens e páginas sem depender de programação.',
      },
      {
        question: 'O site já vem preparado para aparecer no Google?',
        answer:
          'Sim. Entregamos o site com SEO avançado: títulos e descrições por página, dados estruturados, sitemap, boa velocidade e conteúdo organizado para os buscadores.',
      },
      {
        question: 'Qual a diferença entre site institucional e loja virtual?',
        answer:
          'O site institucional apresenta a empresa e gera contatos e orçamentos. A loja virtual vende produtos diretamente, com carrinho, pagamento e frete. Se você precisa vender online, veja nosso serviço de criação de loja virtual.',
      },
    ],
  },

  trafego: {
    keyword: 'gestão de tráfego pago para e-commerce',
    overviewTitle: 'Gestão de tráfego pago',
    overviewAccent: 'focada em vendas.',
    overview: [
      'Tráfego pago é a forma mais rápida de levar compradores para a sua loja virtual. Mas sem estratégia, o orçamento vai embora em cliques que não viram venda. Nossa gestão de tráfego é focada em retorno: cada real investido precisa ser medido.',
      'Planejamos e gerenciamos campanhas no Google Ads (Pesquisa, Shopping e Performance Max) e no Meta Ads (Facebook e Instagram), com anúncios criados para o seu público, remarketing para quem visitou a loja e otimização constante de investimento.',
      'Você recebe relatórios de performance com os números que importam: vendas, custo por aquisição e retorno sobre o investimento em anúncios. Os primeiros resultados costumam aparecer entre 30 e 60 dias de operação.',
    ],
    forWho: [
      'Lojas virtuais que querem vender mais com previsibilidade',
      'Empresas que já anunciam, mas não sabem se o investimento dá retorno',
      'Lançamentos de loja ou de produto que precisam de vendas rápidas',
      'Negócios que querem recuperar visitantes com remarketing',
    ],
    faqs: [
      {
        question: 'Em quais plataformas vocês fazem gestão de tráfego?',
        answer:
          'Principalmente Google Ads (Pesquisa, Shopping e Performance Max) e Meta Ads (Facebook e Instagram), além de outras plataformas conforme o público do negócio.',
      },
      {
        question: 'Quanto preciso investir em anúncios?',
        answer:
          'Depende do ticket médio, da margem e dos objetivos. Definimos o orçamento inicial com você no planejamento e ajustamos conforme os resultados das campanhas.',
      },
      {
        question: 'Em quanto tempo vejo resultados com tráfego pago?',
        answer: 'Os primeiros números de tráfego e conversão costumam aparecer entre 30 e 60 dias de operação.',
      },
      {
        question: 'Google Ads ou Meta Ads: qual é melhor para e-commerce?',
        answer:
          'São complementares. O Google Ads alcança quem já está procurando o produto; o Meta Ads gera demanda e funciona muito bem para remarketing. A combinação ideal depende do produto e do público.',
      },
      {
        question: 'Vou receber relatórios das campanhas?',
        answer:
          'Sim. Você recebe relatórios periódicos de performance, com investimento, vendas, custo por aquisição e retorno sobre o investimento.',
      },
    ],
  },

  erp: {
    keyword: 'implementação Olist Tiny ERP',
    overviewTitle: 'Implementação de ERP',
    overviewAccent: 'para e-commerce.',
    overview: [
      'Quando a loja virtual cresce, controlar estoque, pedidos, notas fiscais e financeiro em planilhas deixa de funcionar. Um ERP centraliza a gestão e conecta a loja, os marketplaces e o financeiro em um único sistema.',
      'Somos parceiro certificado Olist ERP Tiny, um sistema de gestão feito para e-commerce. Fazemos o diagnóstico da operação, a parametrização e a customização do sistema, a integração com a loja virtual e os marketplaces e a migração dos dados.',
      'A implantação inclui treinamento da equipe e suporte pós-implantação, para que o ERP seja usado de verdade no dia a dia, e não apenas instalado.',
    ],
    forWho: [
      'Lojas que controlam estoque e pedidos em planilhas',
      'Empresas que vendem na loja própria e em marketplaces',
      'Operações que precisam emitir notas fiscais com mais agilidade',
      'Quem já usa o Tiny, mas não aproveita todos os recursos',
    ],
    faqs: [
      {
        question: 'O que é o Olist Tiny ERP?',
        answer:
          'É um sistema de gestão (ERP) voltado para e-commerce, que centraliza estoque, pedidos, emissão de notas fiscais, financeiro e integrações com lojas virtuais e marketplaces.',
      },
      {
        question: 'Por que contratar um parceiro certificado para implantar o ERP?',
        answer:
          'Uma implantação bem parametrizada evita erros de estoque, tributação e integração. Como parceiro certificado Olist ERP Tiny, conhecemos as configurações e boas práticas do sistema.',
      },
      {
        question: 'O ERP se integra com minha loja virtual e com marketplaces?',
        answer:
          'Sim. A integração com a loja virtual e com marketplaces como Mercado Livre, Shopee, Amazon e Magazine Luiza faz parte da implementação.',
      },
      {
        question: 'Vocês treinam a equipe para usar o ERP?',
        answer:
          'Sim. O treinamento da equipe e o suporte pós-implantação estão incluídos, com acompanhamento contínuo se você precisar.',
      },
      {
        question: 'Já uso outro ERP. Vocês ajudam na migração?',
        answer:
          'Sim. Planejamos a migração dos dados e a transição entre os sistemas para reduzir o impacto na operação.',
      },
    ],
  },

  integracao: {
    keyword: 'integração de e-commerce com ERP',
    overviewTitle: 'Integração de e-commerce',
    overviewAccent: 'com ERP e marketplaces.',
    overview: [
      'Quando a loja virtual, o ERP, os marketplaces e os demais sistemas não conversam, a equipe vira ponte: copia pedidos, atualiza estoque à mão e corrige erros. A integração de sistemas elimina esse retrabalho e mantém os dados sincronizados em tempo real.',
      'Conectamos plataformas de e-commerce, ERPs, marketplaces como Mercado Livre, Shopee, Amazon e Magazine Luiza, gateways de pagamento, transportadoras e qualquer sistema com API. Quando não existe um conector pronto, desenvolvemos a integração sob medida.',
      'Toda integração é entregue com documentação completa, monitoramento 24/7 e suporte técnico, para que você saiba exatamente o que está sendo sincronizado e seja avisado se algo falhar.',
    ],
    forWho: [
      'Lojas que vendem em vários canais e sofrem com estoque desatualizado',
      'Empresas que lançam pedidos manualmente no ERP',
      'Operações que precisam conectar sistemas sem integração pronta',
      'Negócios que querem começar a vender em marketplaces',
    ],
    faqs: [
      {
        question: 'Quais sistemas vocês integram?',
        answer:
          'Plataformas de e-commerce, ERPs, marketplaces (Mercado Livre, Shopee, Amazon, Magazine Luiza), gateways de pagamento, transportadoras e qualquer sistema que ofereça API.',
      },
      {
        question: 'A integração sincroniza estoque e pedidos automaticamente?',
        answer:
          'Sim. Pedidos, estoque, preços, status e outros dados podem ser sincronizados automaticamente entre os sistemas.',
      },
      {
        question: 'E se o sistema que eu uso não tiver integração pronta?',
        answer: 'Desenvolvemos APIs e conectores sob medida para conectar sistemas que não têm integração nativa.',
      },
      {
        question: 'Como sei se a integração está funcionando?',
        answer:
          'As integrações têm monitoramento 24/7 e documentação completa. Se algo falhar, a equipe é alertada e o suporte técnico atua na correção.',
      },
    ],
  },

  'migracao-nuvemshop': {
    keyword: 'migração para Nuvemshop',
    overviewTitle: 'Migração para Nuvemshop',
    overviewAccent: 'sem perder o que você construiu.',
    overview: [
      'Trocar de plataforma assusta por um motivo: o medo de perder produtos, clientes, vendas e as posições conquistadas no Google. Uma migração bem planejada resolve esses riscos antes da virada.',
      'Começamos com um diagnóstico da loja atual: catálogo, cadastro de clientes, URLs que já recebem visitas, integrações e personalizações. Com isso montamos a nova loja na Nuvemshop, importamos os dados e criamos redirecionamentos 301 de cada endereço antigo para o novo, para que o Google e os clientes continuem encontrando seus produtos.',
      'A loja antiga continua vendendo enquanto a nova é configurada e testada. A troca do domínio acontece só no final, e depois dela acompanhamos vendas, indexação e erros no Google Search Console. Como parceiro Silver da Nuvemshop, conhecemos os recursos e os aplicativos da plataforma para a loja nova já começar melhor que a antiga.',
    ],
    forWho: [
      'Lojas que pagam caro ou estão limitadas na plataforma atual',
      'Quem quer uma plataforma mais simples de operar no dia a dia',
      'Lojas com bom tráfego orgânico que não podem perder posições',
      'Empresas que querem aproveitar a troca para melhorar layout e integrações',
    ],
    faqs: [
      {
        question: 'Vou perder posições no Google ao migrar para a Nuvemshop?',
        answer:
          'O risco existe quando os endereços mudam sem cuidado. Por isso mapeamos as URLs da loja atual, criamos redirecionamentos 301 para as novas, mantemos títulos e descrições e enviamos o novo sitemap ao Google Search Console após a virada.',
      },
      {
        question: 'De quais plataformas é possível migrar?',
        answer:
          'Das principais plataformas do mercado, como Shopify, WooCommerce, VTEX e Magento, e também de lojas customizadas. Avaliamos o que pode ser transferido em cada caso durante o diagnóstico.',
      },
      {
        question: 'O que é transferido para a nova loja?',
        answer:
          'Produtos (com fotos, descrições, variações e preços) e o cadastro de clientes. Outros dados são avaliados no diagnóstico, de acordo com o que a plataforma atual permite exportar.',
      },
      {
        question: 'Minha loja fica fora do ar durante a migração?',
        answer:
          'Não é necessário. A loja antiga segue vendendo enquanto a nova é montada e testada, e a troca do domínio é feita no final, em um momento combinado com você.',
      },
      {
        question: 'Quanto tempo leva uma migração para Nuvemshop?',
        answer:
          'Depende do tamanho do catálogo, das integrações e das personalizações. O prazo é definido no diagnóstico, antes do início do projeto.',
      },
    ],
  },

  'integracao-marketplaces': {
    keyword: 'integração com marketplaces',
    overviewTitle: 'Integração com marketplaces',
    overviewAccent: 'para vender em mais canais.',
    overview: [
      'Vender no Mercado Livre, na Shopee, na Amazon e na Magazine Luiza amplia o alcance da sua marca, mas multiplica o trabalho quando cada canal é controlado à parte. Estoque desatualizado vira venda de produto que não existe, e pedidos lançados à mão viram atraso e erro.',
      'Com a integração com marketplaces, sua loja virtual, o ERP e os canais de venda passam a compartilhar o mesmo estoque e o mesmo cadastro de produtos. Os pedidos de todos os marketplaces entram automaticamente no ERP, onde são faturados e enviados como qualquer outro pedido.',
      'Configuramos as integrações, organizamos o catálogo para cada canal e monitoramos as sincronizações. Como parceiro certificado Olist ERP Tiny, podemos usar o ERP como centro da operação, conectando loja e marketplaces em um único fluxo.',
    ],
    forWho: [
      'Lojas virtuais que querem começar a vender em marketplaces',
      'Quem já vende em marketplaces e controla estoque em planilhas',
      'Operações que perdem vendas por falta de estoque ou atraso no envio',
      'Empresas que querem centralizar pedidos de todos os canais no ERP',
    ],
    faqs: [
      {
        question: 'Quais marketplaces vocês integram?',
        answer:
          'Os principais marketplaces do Brasil, como Mercado Livre, Shopee, Amazon e Magazine Luiza. Outros canais podem ser avaliados de acordo com o seu público.',
      },
      {
        question: 'Como evitar vender um produto que acabou o estoque?',
        answer:
          'Com o estoque unificado: cada venda, em qualquer canal, atualiza a quantidade disponível na loja e em todos os marketplaces automaticamente.',
      },
      {
        question: 'Os pedidos dos marketplaces entram no meu ERP?',
        answer:
          'Sim. Os pedidos são importados automaticamente para o ERP, onde a equipe emite a nota fiscal e organiza o envio sem digitar nada.',
      },
      {
        question: 'Preciso ter um ERP para integrar marketplaces?',
        answer:
          'Não é obrigatório, mas é o caminho mais seguro para quem vende em vários canais. Somos parceiro certificado Olist ERP Tiny e podemos implementar o ERP junto com as integrações.',
      },
      {
        question: 'Posso ter preços diferentes em cada marketplace?',
        answer:
          'Em geral, sim. As regras de preço por canal são definidas no projeto, considerando as comissões e os custos de cada marketplace.',
      },
    ],
  },
};

/** FAQ da página de Nuvemshop (fora de services.ts por ter página própria). */
export const nuvemshopFaqs: Faq[] = [
  {
    question: 'Por que contratar uma agência parceira Nuvemshop?',
    answer:
      'Uma agência parceira conhece a fundo os recursos, os aplicativos e as boas práticas da plataforma. A AF é parceira Silver da Nuvemshop e cuida da implementação, da personalização e do suporte da sua loja.',
  },
  {
    question: 'Vocês personalizam o layout da loja Nuvemshop?',
    answer:
      'Sim. Fazemos design personalizado, novas funcionalidades e ajustes de layout com foco em conversão, mantendo a loja rápida e responsiva.',
  },
  {
    question: 'É possível migrar minha loja de outra plataforma para a Nuvemshop?',
    answer:
      'Sim. Migramos produtos e clientes e planejamos a transição preservando o SEO da loja antiga, para não perder posições no Google.',
  },
  {
    question: 'A loja Nuvemshop pode ser integrada ao ERP e a marketplaces?',
    answer:
      'Sim. Integramos a Nuvemshop a ERPs como o Olist Tiny e a marketplaces, mantendo estoque e pedidos sincronizados.',
  },
  {
    question: 'Vocês oferecem suporte depois que a loja está no ar?',
    answer:
      'Sim. O suporte contínuo inclui atualizações, acompanhamento de performance, suporte técnico e consultoria para a loja evoluir.',
  },
];

/** JSON-LD FAQPage a partir de uma lista de perguntas. */
export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});
