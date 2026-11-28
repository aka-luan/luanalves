export type InsightCategorySlug =
  | 'desenvolvimento'
  | 'seo'
  | 'freelance'
  | 'ia'
  | 'ferramentas';

export interface InsightFilter {
  label: string;
  value: InsightCategorySlug | 'all';
  current?: boolean;
}

interface InsightBasePost {
  title: string;
  excerpt: string;
  description: string;
  category: string;
  categorySlug: InsightCategorySlug;
  date: string;
  isoDate: string;
  updatedIsoDate?: string;
  readTime: string;
  slug: string;
  tags: string[];
  featured?: boolean;
  published?: boolean;
  heroImage?: string;
  heroImageAlt?: string;
}

export type InsightArticleBlock =
  | {
      type: 'heading';
      id: string;
      level: 2 | 3;
      text: string;
    }
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'list';
      ordered?: boolean;
      items: string[];
    }
  | {
      type: 'blockquote';
      text: string;
      cite?: string;
    }
  | {
      type: 'code';
      language: string;
      code: string;
      caption?: string;
    }
  | {
      type: 'image';
      src?: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'table';
      caption?: string;
      columns: string[];
      rows: string[][];
    }
  | {
      type: 'faq';
      items: {
        question: string;
        answer: string;
      }[];
    }
  | {
      type: 'links';
      items: {
        href: string;
        label: string;
        text: string;
      }[];
    };

export interface InsightPublishedPost extends InsightBasePost {
  published: true;
  author: {
    name: string;
    role: string;
    bio: string;
  };
  content: InsightArticleBlock[];
}

export type InsightPost = InsightBasePost | InsightPublishedPost;

const checklistInsight: InsightPost = {
  title: 'Checklist: o que conferir antes de lançar seu site',
  excerpt:
    'Um checklist com testes, critérios de aprovação e registro de pendências para revisar conteúdo, mobile, contato e base técnica antes de publicar.',
  description:
    'Checklist com 10 coisas para conferir antes de lançar seu site empresarial: conteúdo, celular, WhatsApp, SEO, velocidade e domínio, com critério de aprovação.',
  category: 'SEO',
  categorySlug: 'seo',
  date: '05 jun. 2026',
  isoDate: '2026-06-05',
  updatedIsoDate: '2026-11-06',
  readTime: '14 min',
  slug: 'checklist-lancamento-site-empresarial',
  tags: ['Checklist', 'Lançamento', 'SEO', 'Conversão'],
  heroImage: '/assets/insights/checklist-lancamento-post.webp',
  heroImageAlt:
    'Mesa de trabalho escura com notebook em revisão final de site empresarial antes do lançamento.',
  published: true,
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Antes de lançar um site empresarial, confira conteúdo, leitura no celular, navegação, canais de contato, SEO básico, carregamento, domínio e segurança. Para cada item, registre o teste feito, o resultado e quem resolve as pendências. Um botão de contato que não chega ao canal correto precisa ser corrigido antes da divulgação.',
    },
    {
      type: 'paragraph',
      text: 'Use a tabela abaixo na versão que será publicada. Marque cada linha como aprovado, pendente ou não se aplica; neste último caso, registre o motivo. Se o site usa apenas WhatsApp, por exemplo, não há formulário a testar. Depois da publicação, repita os testes no domínio final. Um preview funcionando não confirma redirects, recebimento de mensagens ou medição em produção.',
    },
    {
      type: 'heading',
      id: 'o-que-conferir-antes-de-lancar',
      level: 2,
      text: '10 coisas para conferir antes de lançar o site',
    },
    {
      type: 'table',
      caption:
        'Checklist de lançamento: teste, critério de aprovação e evidência para registrar.',
      columns: ['Item', 'Como conferir', 'Aprovar quando'],
      rows: [
        ['Conteúdo', 'Releia home, serviço e contato; confira dados com o responsável pela empresa.', 'Oferta, escopo e canal estão corretos, sem texto provisório nem promessa sem respaldo.'],
        ['Celular e teclado', 'Abra as páginas em um celular; use Tab, Enter e Escape no menu e nos controles.', 'Texto e CTA são legíveis, foco é visível e o fluxo funciona sem depender do mouse.'],
        ['Links', 'Percorra menu, rodapé, âncoras e botões; abra também uma URL inexistente.', 'Destinos correspondem aos rótulos; a página 404 oferece um caminho de volta.'],
        ['WhatsApp', 'Abra o CTA e confira número e mensagem antes de enviar.', 'O canal pertence à empresa e a mensagem combina com a página; abrir o app não comprova conversa recebida.'],
        ['Formulário, se houver', 'Envie um teste identificado e confirme o recebimento com quem atende.', 'Validação, erro, sucesso e entrega funcionam; o teste não fica misturado aos leads reais.'],
        ['Indexação', 'Confira title, H1, canonical, robots e sitemap no domínio final.', 'Páginas públicas não mantêm noindex do teste; canonical e sitemap apontam para URLs finais acessíveis.'],
        ['Carregamento', 'Teste home e páginas comerciais no celular; registre URL, data e configuração do relatório.', 'Conteúdo e CTA aparecem, não há travamento impeditivo e problemas medidos têm responsável.'],
        ['Domínio e redirects', 'Abra HTTP/HTTPS, com/sem www e URLs antigas com uma query de teste.', 'Cada variante chega à URL escolhida sem loop, preservando o caminho e a query necessários.'],
        ['Medição', 'Faça um clique identificado e confira evento, página e posição no painel.', 'O evento chega uma vez; cliques ficam separados de conversas e leads qualificados.'],
        ['Acessos e recuperação', 'Confirme responsáveis pelo domínio, hospedagem e CMS; confira cópia e procedimento de recuperação.', 'A equipe sabe como recuperar a versão anterior e não depende de acesso temporário de terceiros.'],
      ],
    },
    {
      type: 'heading',
      id: 'registre-aprovacoes-e-pendencias',
      level: 2,
      text: 'Registre o que foi aprovado e o que ainda falta',
    },
    {
      type: 'paragraph',
      text: 'Copie este modelo para uma planilha ou documento do projeto. Use uma linha por página e teste, com responsável e prazo para cada pendência. Dados pessoais de contatos e conteúdo de mensagens ficam fora dos relatórios de analytics.',
    },
    {
      type: 'code',
      language: 'text',
      code: 'Página / URL:\nItem verificado:\nTeste realizado e data:\nStatus: aprovado / pendente / não se aplica\nEvidência: captura, relatório ou confirmação de recebimento\nResponsável pela correção:\nPrazo combinado:\nResultado do novo teste:',
      caption: 'Modelo de registro para copiar. Repita uma linha por verificação.',
    },
    {
      type: 'paragraph',
      text: 'Adie a divulgação quando uma falha impede entender a oferta, usar o site ou receber contatos, quando a versão final está indisponível ou quando há um problema de acesso ou segurança sem solução. Um ajuste visual secundário pode entrar numa lista posterior, com responsável e prazo. A decisão considera o risco concreto do projeto, não apenas uma nota de ferramenta.',
    },
    {
      type: 'heading',
      id: 'por-que-usar-um-checklist-antes-de-publicar',
      level: 2,
      text: 'Por que usar um checklist antes de publicar um site?',
    },
    {
      type: 'paragraph',
      text: 'A revisão evita que a equipe aprove só a aparência e descubra depois que o contato não chega. Um formulário precisa ser recebido, um link precisa abrir o destino certo e o conteúdo precisa corresponder à oferta. A evidência do teste ajuda a separar o que funciona do que foi apenas instalado.',
    },
    {
      type: 'blockquote',
      text: 'Um item aprovado tem teste e resultado registrados. A aparência de um botão ou a presença de uma ferramenta, sozinhas, não confirmam que o fluxo funciona.',
    },
    {
      type: 'heading',
      id: 'revise-o-conteudo-de-todas-as-paginas',
      level: 2,
      text: '1. Revise o conteúdo de todas as páginas',
    },
    {
      type: 'paragraph',
      text: 'O primeiro filtro é simples: o visitante entende o que a empresa faz, para quem ela trabalha e qual é o próximo passo? Antes de publicar, releia home, serviços, sobre, contato e qualquer landing page com olhar comercial, não só visual.',
    },
    {
      type: 'list',
      items: [
        'Corrija erros de português, acentuação e consistência de tom.',
        'Atualize telefone, e-mail, endereço, links de redes sociais e horários.',
        'Confirme se cada página tem título claro e proposta de valor objetiva.',
        'Revise chamadas para ação, principalmente nos pontos de contato.',
        'Remova textos genéricos, placeholder e promessas vagas.',
        'Cheque se serviços, diferenciais e prova social estão fáceis de encontrar.',
      ],
    },
    {
      type: 'heading',
      id: 'confira-se-o-site-funciona-bem-no-celular',
      level: 2,
      text: '2. Confira se o site funciona bem no celular',
    },
    {
      type: 'paragraph',
      text: 'Teste no celular mesmo quando a revisão principal foi feita no computador. Abra a home, um serviço e a página de contato em orientação vertical; confira também uma tela estreita de 320px. Navegue entre as páginas e recarregue uma delas diretamente. Os dois caminhos precisam funcionar.',
    },
    {
      type: 'list',
      items: [
        'Menu mobile abre e fecha sem travar.',
        'Botões têm tamanho confortável para toque.',
        'Títulos longos não quebram de forma estranha.',
        'Imagens não cortam informação importante.',
        'Formulários são simples de preencher no teclado do celular.',
        'WhatsApp, telefone e e-mail podem ser acionados com um toque.',
        'Com a rede limitada a 4G no navegador, título e CTA aparecem sem esperar as imagens.',
      ],
    },
    {
      type: 'heading',
      id: 'teste-todos-os-links-e-botoes',
      level: 2,
      text: '3. Teste todos os links e botões',
    },
    {
      type: 'paragraph',
      text: 'Clique em cada item do menu e do rodapé, em cada botão de CTA, no logo e nas rotas secundárias. Um link quebrado leva o visitante a uma página de erro em vez do orçamento.',
    },
    {
      type: 'list',
      items: [
        'Itens do menu levam para a página ou seção certa.',
        'Logo volta para a home.',
        'Botões de orçamento e contato funcionam.',
        'Links internos ajudam a continuar a navegação.',
        'Links externos abrem corretamente.',
        'Redes sociais apontam para perfis reais.',
        'Página 404 existe e orienta o visitante.',
      ],
    },
    {
      type: 'heading',
      id: 'teste-formularios-whatsapp-e-canais-de-contato',
      level: 2,
      text: '4. Teste formulários, WhatsApp e canais de contato',
    },
    {
      type: 'paragraph',
      text: 'Se a empresa depende de orçamento, lead ou agendamento, este é o teste que mais importa. Envie uma mensagem de teste por cada canal e confirme com quem atende que ela chegou.',
    },
    {
      type: 'heading',
      id: 'o-que-validar-nos-canais-de-contato',
      level: 3,
      text: 'O que validar nos canais de contato',
    },
    {
      type: 'list',
      items: [
        'Formulário envia para o e-mail correto.',
        'Campos obrigatórios e mensagens de erro funcionam.',
        'Mensagem de sucesso aparece com clareza.',
        'Proteção contra spam está ativa.',
        'Link do WhatsApp abre com mensagem inicial pronta.',
        'Telefone e e-mail estão clicáveis.',
        'Se houver mapa ou endereço, a informação está correta.',
      ],
    },
    {
      type: 'heading',
      id: 'revise-o-seo-basico-antes-de-indexar',
      level: 2,
      text: '5. Revise o SEO básico antes de indexar',
    },
    {
      type: 'paragraph',
      text: 'Sem SEO básico, o Google e os buscadores com IA leem as páginas pela primeira vez sem title, hierarquia de headings ou sitemap. No lançamento, basta que cada página tenha title, H1 e canonical corretos e esteja no sitemap. A otimização de conteúdo pode vir depois.',
    },
    {
      type: 'list',
      items: [
        'Cada página tem title tag específica.',
        'Meta description resume a proposta com clareza.',
        'Existe um H1 por página.',
        'H2 e H3 seguem hierarquia lógica.',
        'URLs são amigáveis e sem versões provisórias.',
        'Imagens importantes têm alt text descritivo.',
        'Canonical está correto quando necessário.',
        'Sitemap XML e robots.txt estão acessíveis.',
        'Search Console pode receber a versão final do site.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Title, headings, URLs e indexação devem estar prontos no lançamento. Corrigir depois exige esperar o Google rastrear as páginas de novo.',
    },
    {
      type: 'heading',
      id: 'verifique-velocidade-e-performance',
      level: 2,
      text: '6. Verifique velocidade e performance',
    },
    {
      type: 'paragraph',
      text: 'Observe quanto demora para aparecer o conteúdo principal, se o layout muda durante a leitura e se o site responde ao toque. Um relatório de laboratório ajuda a encontrar problemas em condições simuladas; dados de campo representam visitas reais e podem estar indisponíveis num site novo. Não trate uma nota isolada como prova de conversão ou de aprovação de Core Web Vitals.',
    },
    {
      type: 'list',
      items: [
        'Imagens estão em formato otimizado, como WebP quando fizer sentido.',
        'Arquivos pesados foram comprimidos.',
        'Lazy loading está configurado para imagens fora da dobra.',
        'CSS e JS não carregam mais do que o necessário.',
        'Fontes não bloqueiam leitura inicial.',
        'Cache e hospedagem estão coerentes com o projeto.',
        'Pelo menos uma checagem no PageSpeed Insights foi feita antes de publicar.',
      ],
    },
    {
      type: 'heading',
      id: 'confira-dominio-hospedagem-e-ssl',
      level: 2,
      text: '7. Confira domínio, hospedagem e SSL',
    },
    {
      type: 'paragraph',
      text: 'Domínio, DNS e SSL também podem falhar no lançamento. Um site pode estar bonito e ainda assim abrir sem HTTPS, resolver DNS errado ou manter versão antiga em subdomínio de testes. Confira cada um antes de divulgar o link.',
    },
    {
      type: 'list',
      items: [
        'Domínio aponta para o ambiente certo.',
        'Certificado SSL está ativo.',
        'HTTP redireciona para HTTPS.',
        'Versões com e sem www seguem uma regra consistente.',
        'Ambiente de teste, staging ou versão temporária não está exposto indevidamente.',
        'DNS e e-mails do domínio estão funcionando como esperado.',
      ],
    },
    {
      type: 'heading',
      id: 'configure-analytics-search-console-e-eventos',
      level: 2,
      text: '8. Configure Analytics, Search Console e eventos',
    },
    {
      type: 'paragraph',
      text: 'Sem medição, não dá para saber quais páginas geram cliques no WhatsApp. Desde o primeiro dia, a empresa precisa saber se o site está recebendo visitas, quais páginas são mais vistas e quais cliques indicam intenção comercial.',
    },
    {
      type: 'list',
      items: [
        'Google Analytics ou ferramenta equivalente instalada.',
        'Google Search Console preparado para a propriedade final.',
        'Eventos importantes configurados, como clique em WhatsApp e envio de formulário.',
        'Um teste identificado aparece uma única vez no painel, com página e posição do contato.',
        'Cliques no WhatsApp são contados separadamente de conversas recebidas, propostas e contratos.',
        'Tag Manager, se usado, publicado na versão correta.',
        'Metas ou conversões principais mapeadas desde o início.',
      ],
    },
    {
      type: 'heading',
      id: 'revise-seguranca-e-backups',
      level: 2,
      text: '9. Revise segurança e backups',
    },
    {
      type: 'paragraph',
      text: 'Entre no ar com acessos revisados, backup recente e sem plugins, scripts ou usuários que o site não usa. Isso vale ainda mais para sites com CMS, plugins ou integrações de terceiros.',
    },
    {
      type: 'list',
      items: [
        'Existe backup antes da publicação final.',
        'Senhas fortes e acessos revisados.',
        'Usuários temporários foram removidos.',
        'Plugins, extensões ou scripts desnecessários foram eliminados.',
        'Atualizações de segurança pendentes já foram aplicadas.',
        'Medidas anti-spam foram ativadas em formulários.',
      ],
    },
    {
      type: 'heading',
      id: 'faca-uma-revisao-final-de-experiencia',
      level: 2,
      text: '10. Faça uma revisão final de experiência',
    },
    {
      type: 'paragraph',
      text: 'Abra a home como quem visita o site pela primeira vez. Sem rolar a página, dá para saber o que a empresa faz e como iniciar contato? Se não, ainda não é hora de publicar.',
    },
    {
      type: 'list',
      items: [
        'A proposta da empresa aparece logo na primeira dobra.',
        'Os serviços são fáceis de localizar.',
        'Existe CTA claro em páginas importantes.',
        'A navegação está simples e previsível.',
        'Há pelo menos um case, depoimento ou cliente citável perto do CTA.',
        'A página de contato está acessível sem fricção.',
      ],
    },
    {
      type: 'heading',
      id: 'o-que-fazer-depois-que-o-site-entra-no-ar',
      level: 2,
      text: '11. O que fazer depois que o site entra no ar?',
    },
    {
      type: 'paragraph',
      text: 'No domínio final, repita o fluxo de um visitante: entrar, encontrar um serviço e iniciar contato. Confira redirects e recebimento dos testes, além da indexação e medição. Nas semanas seguintes, registre exposição, visitas, cliques e conversas em períodos comparáveis; baixo volume não permite atribuir uma pequena variação ao lançamento.',
    },
    {
      type: 'list',
      items: [
        'Teste novamente formulários e WhatsApp no domínio final.',
        'Envie sitemap para o Google Search Console.',
        'Confira indexação e possíveis bloqueios.',
        'Monitore velocidade e erros técnicos.',
        'Acompanhe cliques, leads e comportamento das principais páginas.',
        'Revise o site após 7, 15 e 30 dias para ajustes finos.',
      ],
    },
    {
      type: 'heading',
      id: 'referencias-para-a-revisao-tecnica',
      level: 2,
      text: 'Referências para a revisão técnica',
    },
    {
      type: 'links',
      items: [
        {
          href: 'https://developers.google.com/search/docs/crawling-indexing/block-indexing',
          label: 'Google: bloqueio de indexação com noindex',
          text: 'Confira como noindex funciona antes de remover os bloqueios usados na versão de teste. Robots.txt e noindex cumprem funções diferentes.',
        },
        {
          href: 'https://web.dev/articles/vitals',
          label: 'web.dev: Core Web Vitals',
          text: 'Entenda as métricas de experiência e a diferença entre medições de laboratório e dados de visitas reais.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes sobre lançamento de site empresarial',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'O que revisar antes de lançar um site?',
          answer:
            'Antes do lançamento, revise conteúdo, mobile, links, formulários, SEO básico, velocidade, domínio, SSL, analytics e segurança. Esses testes evitam que o visitante encontre link quebrado, formulário sem envio ou página fora do Google.',
        },
        {
          question: 'Preciso configurar SEO antes de publicar o site?',
          answer:
            'Sim. O ideal é publicar com a base de SEO pronta: title, meta description, H1, headings, URLs amigáveis, sitemap, robots.txt e indexação preparada para Search Console.',
        },
        {
          question:
            'Quanto tempo leva para revisar um site antes do lançamento?',
          answer:
            'Depende do tamanho do projeto. Uma revisão básica pode levar algumas horas. Sites empresariais maiores, com mais páginas, integrações e aprovações, podem exigir alguns dias.',
        },
        {
          question:
            'O site deve ser indexado antes ou depois da revisão final?',
          answer:
            'Depois da revisão final. Assim você evita que páginas incompletas, links temporários ou conteúdo provisório sejam rastreados cedo demais.',
        },
        {
          question: 'O que fazer logo depois de publicar um site?',
          answer:
            'Teste tudo no domínio final, envie sitemap, acompanhe Search Console e analytics, monitore formulários e observe conversões nos primeiros dias.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Se sua empresa está perto de publicar, revise conteúdo, contato e base técnica antes de divulgar o link. Uma pendência corrigida antes da divulgação não chega a nenhum visitante.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/criacao-de-sites/',
          label: 'Criação de sites',
          text: 'Veja o serviço de criação de sites e como escopo, etapas de aprovação e publicação são definidos na proposta.',
        },
        {
          href: '/site-institucional/',
          label: 'Site institucional',
          text: 'Veja quais páginas, serviços e canais de contato entram em um site institucional antes de chegar a este checklist.',
        },
        {
          href: '/blog-profissional/',
          label: 'Blog profissional',
          text: 'Conheça a estrutura para publicar conteúdo indexável e conectar SEO com geração de contatos.',
        },
        {
          href: '/portfolio/urbem/',
          label: 'Case: site da Urbem',
          text: 'Veja como um site institucional com conteúdo técnico pode organizar produtos, projetos e SEO para um público B2B.',
        },
        {
          href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20checklist%20de%20lan%C3%A7amento%20de%20site%20e%20quero%20revisar%20meu%20projeto%20antes%20de%20publicar.',
          label: 'Conversar sobre o lançamento',
          text: 'Conte o objetivo do site, a data desejada e quais pontos ainda precisam ser revisados antes de publicar.',
        },
      ],
    },
  ],
};

const siteInstitucionalInsight: InsightPublishedPost = {
  title:
    'Site institucional: o que precisa ter para gerar confiança e contatos?',
  excerpt:
    'Os elementos que fazem um site institucional transmitir credibilidade, explicar serviços com clareza e facilitar o contato comercial.',
  description:
    'Veja o que um site institucional precisa ter para transmitir confiança, apresentar sua empresa com clareza, aparecer no Google e gerar contatos qualificados.',
  category: 'Estrutura',
  categorySlug: 'desenvolvimento',
  date: '05 jun. 2026',
  isoDate: '2026-06-05',
  readTime: '13 min',
  slug: 'site-institucional-o-que-precisa-ter',
  tags: ['Site institucional', 'Conversão', 'Credibilidade', 'SEO'],
  published: true,
  heroImage: '/assets/insights/site-institucional-post.webp',
  heroImageAlt:
    'Tela de site institucional profissional em ambiente escuro, com foco em apresentação de serviços e contato.',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Um site institucional precisa, no mínimo, combinar proposta de valor clara, design profissional, serviços bem explicados, prova de confiança, boa experiência no celular, SEO básico e caminhos de contato fáceis. Com esses elementos, o site explica a oferta, aparece em buscas pelo serviço e leva o visitante ao pedido de orçamento.',
    },
    {
      type: 'paragraph',
      text: 'Se a mensagem estiver vaga, o layout parecer improvisado ou o contato estiver escondido, o visitante tem motivo para fechar a página e procurar outra empresa. Cada seção do site deve responder uma dúvida e apontar o próximo passo.',
    },
    {
      type: 'table',
      caption:
        'Resumo dos elementos que não podem faltar em um site institucional profissional.',
      columns: ['Elemento', 'Por que importa'],
      rows: [
        [
          'Proposta de valor clara',
          'Explica rapidamente o que a empresa faz e para quem faz.',
        ],
        [
          'Design profissional',
          'Mostra que a empresa cuida da própria apresentação.',
        ],
        [
          'Navegação simples',
          'Ajuda o visitante a encontrar o que precisa sem esforço.',
        ],
        [
          'Página Sobre bem construída',
          'Mostra quem atende, onde a empresa atua e há quanto tempo.',
        ],
        [
          'Serviços bem explicados',
          'Diz o que está incluído e para quem cada serviço serve.',
        ],
        [
          'Diferenciais reais',
          'Mostra por que escolher a empresa e não só o concorrente.',
        ],
        [
          'Provas de confiança',
          'Reduz objeções com portfólio, depoimentos e sinais de autoridade.',
        ],
        [
          'CTAs bem posicionados',
          'Conduz o visitante para contato ou orçamento.',
        ],
        [
          'Contato fácil',
          'Diminui fricção com WhatsApp, formulário e canais diretos.',
        ],
        [
          'Versão mobile consistente',
          'Mantém texto, menu e contato utilizáveis no celular.',
        ],
        [
          'SEO básico desde o início',
          'Ajuda o site a ser entendido e encontrado no Google.',
        ],
        [
          'Performance e segurança',
          'Evita página lenta, aviso de "não seguro" e formulário fora do ar.',
        ],
      ],
    },
    {
      type: 'heading',
      id: 'o-que-e-um-site-institucional',
      level: 2,
      text: 'O que é um site institucional?',
    },
    {
      type: 'paragraph',
      text: 'Site institucional é a presença oficial da empresa na internet. Ele organiza apresentação da marca, serviços, diferenciais, provas de confiança, conteúdo e canais de contato em uma estrutura que facilita entendimento e decisão.',
    },
    {
      type: 'blockquote',
      text: 'Um site institucional precisa responder o que a empresa faz, por que confiar nela e como pedir orçamento.',
    },
    {
      type: 'heading',
      id: 'proposta-de-valor-clara-na-primeira-dobra',
      level: 2,
      text: '1. Proposta de valor clara na primeira dobra',
    },
    {
      type: 'paragraph',
      text: 'A primeira tela precisa responder três perguntas: o que a empresa faz, para quem faz e qual é o próximo passo esperado do visitante. Isso normalmente aparece em forma de título objetivo, subtítulo útil e uma CTA visível.',
    },
    {
      type: 'list',
      items: [
        'Título principal direto, sem frase genérica.',
        'Subtítulo com contexto, benefício e tipo de serviço.',
        'CTA clara para orçamento, conversa ou diagnóstico.',
        'Algum sinal rápido de autoridade, como nicho, tempo de atuação ou resultado.',
      ],
    },
    {
      type: 'heading',
      id: 'design-profissional-alinhado-a-marca',
      level: 2,
      text: '2. Design profissional alinhado à marca',
    },
    {
      type: 'paragraph',
      text: 'No design institucional, tipografia, contraste, hierarquia e imagens decidem o que o visitante lê primeiro: o nome do serviço, a prova e o botão de contato. Um layout desalinhado ou com imagens genéricas faz a empresa parecer menor do que é.',
    },
    {
      type: 'heading',
      id: 'navegacao-simples-e-estrutura-clara',
      level: 2,
      text: '3. Navegação simples e estrutura clara',
    },
    {
      type: 'paragraph',
      text: 'O menu deve refletir o caminho de decisão do cliente, não a organização interna da empresa. Quando a navegação é confusa, o visitante perde contexto e tende a sair antes de entender a oferta.',
    },
    {
      type: 'list',
      items: [
        'Início',
        'Sobre',
        'Serviços',
        'Diferenciais ou metodologia',
        'Projetos, portfólio ou cases',
        'Contato',
      ],
    },
    {
      type: 'heading',
      id: 'pagina-sobre-bem-construida',
      level: 2,
      text: '4. Página Sobre bem construída',
    },
    {
      type: 'paragraph',
      text: 'A página Sobre precisa mostrar contexto, posicionamento, experiência e forma de atendimento com linguagem concreta. O visitante deve sair dela sabendo quem vai atendê-lo e há quanto tempo a empresa atua.',
    },
    {
      type: 'list',
      items: [
        'História da empresa sem excesso de autopromoção.',
        'Posicionamento claro e realista.',
        'Segmentos atendidos ou área de atuação.',
        'Modo de trabalho, equipe ou responsável direto.',
        'Informações que sustentem confiança, não só adjetivos.',
      ],
    },
    {
      type: 'heading',
      id: 'servicos-bem-explicados',
      level: 2,
      text: '5. Serviços bem explicados',
    },
    {
      type: 'paragraph',
      text: 'Muita empresa cita serviços sem explicar para quem são, que problema resolvem e como funcionam. Sem essa explicação, o visitante não sabe se o serviço serve para ele, e a página não tem texto para aparecer nas buscas pelo serviço.',
    },
    {
      type: 'list',
      items: [
        'O que é o serviço.',
        'Para quem ele faz sentido.',
        'Qual dor ou objetivo ele atende.',
        'Como funciona a entrega.',
        'Qual o próximo passo para pedir orçamento.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Se sua empresa precisa estruturar essa base com mais profundidade, vale olhar a página de criação de sites e entender como cada formato atende um momento diferente do negócio.',
    },
    {
      type: 'heading',
      id: 'diferenciais-reais-da-empresa',
      level: 2,
      text: '6. Diferenciais reais da empresa',
    },
    {
      type: 'paragraph',
      text: 'Qualquer concorrente pode escrever "qualidade e compromisso". Um diferencial útil ajuda o cliente a comparar propostas, como atendimento direto, processo claro, suporte combinado, especialização ou velocidade de execução.',
    },
    {
      type: 'list',
      items: [
        'Atendimento direto com quem executa.',
        'Prazo e escopo mais claros.',
        'Especialização em um tipo de serviço ou segmento.',
        'Base técnica de SEO e performance desde o início.',
        'Suporte depois do lançamento.',
      ],
    },
    {
      type: 'heading',
      id: 'provas-de-confianca',
      level: 2,
      text: '7. Provas de confiança',
    },
    {
      type: 'paragraph',
      text: 'Portfólio, depoimentos, logos de clientes, números e cases ajudam a empresa a parecer verificável. O visitante pode abrir um case ou procurar um cliente citado, o que não consegue fazer com um adjetivo. Em uma construtora, essa prova é o portfólio de obras; veja <a href="/insights/site-de-construtora-como-mostrar-obras/">como mostrar obras no site de construtora</a>.',
    },
    {
      type: 'paragraph',
      text: 'Se a empresa já tem projetos publicados, o ideal é levar o visitante para exemplos reais em vez de prometer resultado sem mostrar contexto. Em uma incorporadora, cada empreendimento faz esse papel; veja <a href="/insights/site-para-incorporadora-o-que-precisa-ter/">o que um site para incorporadora precisa ter</a>.',
    },
    {
      type: 'heading',
      id: 'ctas-bem-posicionadas',
      level: 2,
      text: '8. CTAs bem posicionadas',
    },
    {
      type: 'paragraph',
      text: 'Um erro comum é deixar o botão de contato só no final da página. O site institucional precisa ter chamadas para ação depois de cada bloco que responde uma objeção, como serviços, provas de confiança e rodapé.',
    },
    {
      type: 'list',
      items: [
        'CTA na primeira dobra.',
        'CTA depois dos serviços.',
        'CTA após provas de confiança.',
        'CTA repetida no rodapé ou no bloco final.',
      ],
    },
    {
      type: 'heading',
      id: 'contato-facil-whatsapp-formulario-e-canais-diretos',
      level: 2,
      text: '9. Contato fácil: WhatsApp, formulário e canais diretos',
    },
    {
      type: 'paragraph',
      text: 'Quando o atendimento comercial acontece pelo WhatsApp, o botão precisa estar visível e abrir a conversa com um toque. Se o visitante quiser falar, ele não deve precisar procurar o contato.',
    },
    {
      type: 'list',
      items: [
        'WhatsApp com mensagem inicial pronta quando fizer sentido.',
        'Formulário simples, com poucos campos.',
        'Telefone e e-mail clicáveis.',
        'Endereço e horário, se forem relevantes para o tipo de negócio.',
      ],
    },
    {
      type: 'heading',
      id: 'versao-mobile-bem-pensada',
      level: 2,
      text: '10. Versão mobile bem pensada',
    },
    {
      type: 'paragraph',
      text: 'No celular, o texto precisa ser legível sem zoom, os botões precisam ter tamanho para o toque e o menu não pode travar, mesmo em conexão 4G.',
    },
    {
      type: 'list',
      items: [
        'Texto legível sem zoom.',
        'Botões confortáveis para toque.',
        'Menu mobile simples.',
        'Imagens sem cortes problemáticos.',
        'Contato visível durante a navegação.',
      ],
    },
    {
      type: 'heading',
      id: 'seo-basico-desde-o-inicio',
      level: 2,
      text: '11. SEO básico desde o início',
    },
    {
      type: 'paragraph',
      text: 'Mesmo um site institucional pequeno precisa nascer com base técnica limpa. Title, description, headings, URLs amigáveis, imagens com alt, dados estruturados quando cabem e links internos ajudam o Google a entender a página desde o começo.',
    },
    {
      type: 'list',
      items: [
        'Title específico por página.',
        'Meta description útil, sem duplicação.',
        'Um H1 por página e H2/H3 coerentes.',
        'URLs curtas e legíveis.',
        'Links internos para serviços e conteúdos relacionados.',
        'Base pronta para sitemap, robots e indexação.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Para negócios com atuação regional, o site precisa dizer onde a empresa fica e quais cidades atende, com os mesmos dados do Perfil da Empresa no Google. O guia sobre <a href="/insights/como-escolher-quem-cria-site-em-belem/">como escolher quem cria o site da sua empresa em Belém</a> mostra como conferir isso antes de contratar.',
    },
    {
      type: 'heading',
      id: 'performance-seguranca-e-manutencao',
      level: 2,
      text: '12. Performance, segurança e manutenção',
    },
    {
      type: 'paragraph',
      text: 'Parte da confiança do site institucional vem daquilo que o usuário nem sempre consegue nomear: carregamento rápido, estabilidade, HTTPS, formulários funcionando e manutenção básica em dia. Um aviso de "não seguro" ou um formulário quebrado dá ao visitante motivo para desistir do contato.',
    },
    {
      type: 'list',
      items: [
        'Imagens otimizadas.',
        'Código enxuto e sem excesso de scripts.',
        'SSL ativo.',
        'Proteção contra spam nos formulários.',
        'Rotina mínima de atualização e revisão.',
      ],
    },
    {
      type: 'heading',
      id: 'estrutura-ideal-de-um-site-institucional',
      level: 2,
      text: 'Estrutura ideal de um site institucional',
    },
    {
      type: 'paragraph',
      text: 'A estrutura ideal varia conforme o momento da empresa. Esta é uma base para começar e ajustar.',
    },
    {
      type: 'list',
      items: [
        'Home com proposta de valor, serviços, diferenciais, provas e CTA.',
        'Sobre com contexto e posicionamento.',
        'Serviços com páginas ou blocos claros para cada solução principal.',
        'Portfólio, projetos ou cases quando houver material real.',
        'Contato com WhatsApp, formulário e canais diretos.',
        'Blog ou Insights para fortalecer presença orgânica quando a empresa quer crescer em SEO.',
      ],
    },
    {
      type: 'heading',
      id: 'o-que-um-site-institucional-nao-precisa-ter',
      level: 2,
      text: 'O que um site institucional não precisa ter?',
    },
    {
      type: 'paragraph',
      text: 'Nem todo elemento "bonito" ajuda o site a vender melhor. Em muitos casos, excesso visual e estrutura sem estratégia atrapalham mais do que ajudam.',
    },
    {
      type: 'list',
      items: [
        'Animações em excesso.',
        'Textos institucionais genéricos.',
        'Menu confuso ou inflado.',
        'Formulários longos demais.',
        'Banners rotativos sem função real.',
        'Banco de imagens que não comunicam confiança.',
        'Blog abandonado apenas para "parecer completo".',
      ],
    },
    {
      type: 'heading',
      id: 'checklist-final-antes-de-publicar',
      level: 2,
      text: 'Checklist final antes de publicar',
    },
    {
      type: 'paragraph',
      text: 'Antes de colocar o site no ar, faça uma revisão curta e objetiva. Isso evita lançar uma estrutura bonita, mas frágil do ponto de vista comercial e técnico. Para a revisão completa, com critério de aprovação para cada item, use o <a href="/insights/checklist-lancamento-site-empresarial/">checklist de lançamento</a>.',
    },
    {
      type: 'list',
      items: [
        'A primeira dobra explica o valor da empresa com clareza.',
        'Os serviços estão compreensíveis e atualizados.',
        'Há prova de confiança real.',
        'As CTAs aparecem nos pontos certos.',
        'WhatsApp e formulário funcionam.',
        'A versão mobile está confortável.',
        'O SEO básico foi configurado.',
        'O site abre rápido e com HTTPS ativo.',
      ],
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes sobre site institucional',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'O que não pode faltar em um site institucional?',
          answer:
            'Não podem faltar proposta de valor clara, design profissional, serviços bem explicados, formas de contato fáceis, versão mobile consistente, SEO básico, prova de confiança e CTAs bem posicionadas.',
        },
        {
          question: 'Quantas páginas um site institucional deve ter?',
          answer:
            'Depende da empresa, mas uma estrutura inicial costuma incluir Home, Sobre, Serviços e Contato. Quando há mais ofertas, vale criar páginas específicas por serviço.',
        },
        {
          question: 'Site institucional precisa ter blog?',
          answer:
            'Não é obrigatório, mas ajuda bastante quando a empresa quer atrair visitas pelo Google, publicar conteúdo útil e construir autoridade orgânica ao longo do tempo.',
        },
        {
          question: 'Site institucional precisa de SEO?',
          answer:
            'Sim. Mesmo um site institucional simples precisa de title, description, headings, URLs amigáveis, links internos e base técnica organizada para ser melhor entendido pelos mecanismos de busca.',
        },
        {
          question: 'Qual a diferença entre site institucional e landing page?',
          answer:
            'O site institucional apresenta a empresa de forma mais ampla. A landing page é mais focada em uma campanha, oferta ou conversão específica, normalmente com menos distrações e um objetivo central.',
        },
        {
          question: 'Quanto custa um site institucional?',
          answer:
            'O valor depende de escopo, quantidade de páginas, design, conteúdo, SEO e funcionalidades. Em projetos profissionais, o custo varia bastante conforme o nível de personalização e suporte necessário.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Se sua empresa vai criar ou refazer o site institucional, comece pela primeira dobra, pelas páginas de serviço e por um WhatsApp que funcione. Efeitos visuais podem vir depois.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/site-institucional/',
          label: 'Site institucional',
          text: 'Veja como funciona o serviço de site institucional, do escopo à publicação.',
        },
        {
          href: '/criacao-de-sites/',
          label: 'Criação de sites',
          text: 'Compare os formatos de site e veja quando um site institucional é a escolha certa.',
        },
        {
          href: '/criacao-de-sites-belem/',
          label: 'Criação de sites em Belém',
          text: 'Veja a página do serviço para empresas de Belém e região.',
        },
        {
          href: '/blog-profissional/',
          label: 'Blog profissional',
          text: 'Descubra quando faz sentido conectar site institucional com uma base editorial para crescer em SEO.',
        },
        {
          href: '/portfolio/tresor-incorporacoes/',
          label: 'Case: site da Trésor Incorporações',
          text: 'Veja o site institucional de uma incorporadora de alto padrão, com a apresentação da marca e dos empreendimentos.',
        },
        {
          href: '/insights/quanto-custa-um-site-profissional/',
          label: 'Quanto custa um site profissional',
          text: 'Compare escopo, investimento e diferenças entre landing page, site institucional e outras estruturas.',
        },
        {
          href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20site%20institucional%20e%20quero%20entender%20qual%20estrutura%20faz%20sentido%20para%20a%20minha%20empresa.',
          label: 'Falar no WhatsApp',
          text: 'Se quiser definir a melhor estrutura para o seu site institucional, me chama e eu te ajudo a organizar conteúdo, SEO e conversão.',
        },
      ],
    },
  ],
};

const quantoTempoInsight: InsightPublishedPost = {
  title: 'Quanto tempo leva para criar um site profissional?',
  excerpt:
    'Prazos por tipo de projeto nos sites que desenvolvo, etapas do processo, fatores que atrasam e o que ajuda a lançar mais rápido.',
  description:
    'Veja quanto tempo leva para criar um site profissional, com os prazos por tipo de projeto que vejo no meu trabalho, as etapas, os atrasos comuns e o que acelera o lançamento.',
  category: 'Mercado',
  categorySlug: 'freelance',
  date: '05 jun. 2026',
  isoDate: '2026-06-05',
  readTime: '15 min',
  slug: 'quanto-tempo-leva-para-criar-um-site-profissional',
  tags: [
    'Prazo',
    'Site profissional',
    'Site institucional',
    'Landing page',
    'SEO',
  ],
  heroImage: '/assets/insights/quanto-tempo-post.webp',
  heroImageAlt:
    'Mesa de trabalho escura com notebook, notas de planejamento e pistas visuais de cronograma para criação de site profissional.',
  published: true,
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Nos projetos que conduzo, um site profissional leva de 2 a 8 semanas para ficar pronto, dependendo do tipo de projeto, número de páginas, nível de personalização, conteúdo disponível, funcionalidades e velocidade das aprovações. Uma landing page pode sair em poucos dias. Um site institucional mais completo costuma exigir algumas semanas.',
    },
    {
      type: 'paragraph',
      text: 'Dá para publicar em poucos dias quando o conteúdo está pronto e o escopo é pequeno. O prazo cresce com cada etapa que precisa ser decidida durante o projeto, como posicionamento, design, SEO técnico e revisão. Escrever o código é só uma parte desse tempo.',
    },
    {
      type: 'table',
      caption:
        'Faixas de prazo por tipo de site nos projetos que conduzo. Loja virtual e projeto sob medida são estimativas, porque dependem de integrações e regras de cada operação.',
      columns: ['Tipo de site', 'Prazo comum'],
      rows: [
        ['Landing page simples', '3 a 10 dias úteis'],
        ['Site one page', '1 a 2 semanas'],
        ['Site institucional básico', '2 a 4 semanas'],
        ['Site institucional completo', '4 a 8 semanas'],
        ['Blog profissional', '3 a 6 semanas'],
        ['Site com CMS personalizado', '4 a 10 semanas'],
        ['Loja virtual', '6 a 12 semanas'],
        ['Projeto sob medida', '2 a 6 meses ou mais'],
      ],
    },
    {
      type: 'heading',
      id: 'quanto-tempo-demora-para-criar-um-site',
      level: 2,
      text: 'Quanto tempo demora para criar um site?',
    },
    {
      type: 'paragraph',
      text: 'O prazo muda conforme o escopo. Projetos simples podem ser lançados em poucos dias, mas sites empresariais mais completos passam por briefing, estrutura, conteúdo, design, desenvolvimento, revisão, SEO básico e publicação. Quanto mais decisões o site precisa sustentar, maior o prazo.',
    },
    {
      type: 'heading',
      id: 'prazos-por-tipo-de-site',
      level: 2,
      text: 'Prazos por tipo de site',
    },
    {
      type: 'heading',
      id: 'quanto-tempo-leva-para-criar-uma-landing-page',
      level: 3,
      text: 'Quanto tempo leva para criar uma landing page?',
    },
    {
      type: 'paragraph',
      text: 'Landing page costuma ser o formato mais rápido porque foca em uma única oferta, campanha ou serviço. Mesmo assim, o prazo depende de copy pronta, quantidade de seções, formulário, integração com WhatsApp, versão mobile e testes finais.',
    },
    {
      type: 'paragraph',
      text: 'Nos projetos que conduzo, uma landing page leva de 3 a 10 dias úteis quando escopo e aprovação andam bem.',
    },
    {
      type: 'heading',
      id: 'quanto-tempo-leva-para-criar-um-site-institucional',
      level: 3,
      text: 'Quanto tempo leva para criar um site institucional?',
    },
    {
      type: 'paragraph',
      text: 'Site institucional exige mais cuidado porque precisa apresentar empresa, serviços, diferenciais, autoridade e canais de contato com mais clareza. Home, sobre, serviços, portfólio ou cases, contato, SEO básico, responsividade e revisão final entram no pacote.',
    },
    {
      type: 'paragraph',
      text: 'Nos projetos que conduzo, um site institucional leva de 2 a 8 semanas, dependendo da profundidade do conteúdo e do nível de personalização.',
    },
    {
      type: 'heading',
      id: 'quanto-tempo-leva-para-criar-um-blog-profissional',
      level: 3,
      text: 'Quanto tempo leva para criar um blog profissional?',
    },
    {
      type: 'paragraph',
      text: 'Blog profissional envolve mais do que template de artigo. É preciso pensar em estrutura de posts, categorias, página de artigo, SEO editorial, fluxo de publicação e, em alguns casos, CMS. Por isso, nos meus projetos, um blog profissional leva de 3 a 6 semanas.',
    },
    {
      type: 'heading',
      id: 'quanto-tempo-leva-para-criar-uma-loja-virtual',
      level: 3,
      text: 'Quanto tempo leva para criar uma loja virtual?',
    },
    {
      type: 'paragraph',
      text: 'Loja virtual normalmente leva mais tempo porque depende de catálogo, pagamento, frete, políticas, cadastro, integrações e testes de compra. Mesmo quando a interface parece simples, o fluxo operacional aumenta o prazo. Como estimativa, conte com 6 a 12 semanas ou mais.',
    },
    {
      type: 'heading',
      id: 'etapas-da-criacao-de-um-site-profissional',
      level: 2,
      text: 'Quais etapas fazem parte da criação de um site profissional?',
    },
    {
      type: 'heading',
      id: 'briefing-e-entendimento-do-projeto',
      level: 3,
      text: '1. Briefing e entendimento do projeto',
    },
    {
      type: 'paragraph',
      text: 'Antes de abrir layout ou escrever código, é preciso entender objetivo do site, público, serviços, diferenciais, referências, concorrência, páginas necessárias e tom da comunicação. Nos projetos que conduzo, essa etapa leva de 1 a 3 dias.',
    },
    {
      type: 'heading',
      id: 'planejamento-da-estrutura',
      level: 3,
      text: '2. Planejamento da estrutura',
    },
    {
      type: 'paragraph',
      text: 'Aqui entra arquitetura da informação: mapa do site, hierarquia das páginas, seções da home, CTAs e o caminho do visitante até o contato. Em projetos mais enxutos, isso pode andar rápido. Em projetos maiores, leva alguns dias para fechar.',
    },
    {
      type: 'paragraph',
      text: 'Nos projetos que conduzo, essa etapa leva de 1 a 5 dias.',
    },
    {
      type: 'heading',
      id: 'conteudo-e-copy',
      level: 3,
      text: '3. Conteúdo e copy',
    },
    {
      type: 'paragraph',
      text: 'Essa é uma das fases que mais atrasam projetos. Quando textos, imagens, diferenciais, perguntas frequentes e dados de contato já estão organizados, o prazo anda. Quando tudo precisa ser levantado no meio do processo, o cronograma estica.',
    },
    {
      type: 'paragraph',
      text: 'Nos projetos que conduzo, essa etapa leva de 3 dias a 2 semanas.',
    },
    {
      type: 'heading',
      id: 'design-da-interface',
      level: 3,
      text: '4. Design da interface',
    },
    {
      type: 'paragraph',
      text: 'Nesta etapa, o foco é hierarquia visual, experiência mobile, clareza da oferta, ritmo das seções e coerência com a marca. Nos projetos que conduzo, o design leva de 1 a 3 semanas, conforme o nível de personalização.',
    },
    {
      type: 'heading',
      id: 'desenvolvimento',
      level: 3,
      text: '5. Desenvolvimento',
    },
    {
      type: 'paragraph',
      text: 'É quando layout vira site funcional. Entram implementação das páginas, formulários, integração com WhatsApp, performance, responsividade, imagens otimizadas e SEO técnico básico.',
    },
    {
      type: 'paragraph',
      text: 'Nos projetos que conduzo, o desenvolvimento leva de 1 a 4 semanas.',
    },
    {
      type: 'heading',
      id: 'revisao-testes-e-ajustes',
      level: 3,
      text: '6. Revisão, testes e ajustes',
    },
    {
      type: 'paragraph',
      text: 'Site profissional precisa ser testado antes de entrar no ar. Aqui entram links, botões, formulários, revisão mobile, velocidade, analytics, Search Console, SSL e conteúdo final. O <a href="/insights/checklist-lancamento-site-empresarial/">checklist de lançamento</a> detalha como testar cada item e quando aprovar.',
    },
    {
      type: 'paragraph',
      text: 'Nos projetos que conduzo, essa etapa leva de 2 a 7 dias.',
    },
    {
      type: 'heading',
      id: 'lancamento',
      level: 3,
      text: '7. Lançamento',
    },
    {
      type: 'paragraph',
      text: 'O lançamento envolve domínio, hospedagem, SSL, redirects, sitemap, indexação e testes finais em produção. Quando infraestrutura e acessos já estão prontos, essa etapa leva de 1 a 3 dias nos meus projetos.',
    },
    {
      type: 'heading',
      id: 'o-que-pode-atrasar-a-criacao-de-um-site',
      level: 2,
      text: 'O que pode atrasar a criação de um site?',
    },
    {
      type: 'paragraph',
      text: 'Nos projetos que acompanho, o maior atraso não está no desenvolvimento em si, mas na falta de conteúdo, decisões pendentes e mudanças de escopo durante o processo.',
    },
    {
      type: 'list',
      items: [
        'Briefing incompleto ou objetivo mal definido.',
        'Falta de textos, imagens ou dados da empresa.',
        'Demora para aprovar etapas.',
        'Mudanças de escopo no meio do projeto.',
        'Muitas revisões sem direção clara.',
        'Decisão tardia sobre funcionalidades.',
        'Domínio ou hospedagem sem acesso.',
        'Integrações externas que dependem de terceiros.',
        'Aprovação por muitas pessoas ao mesmo tempo.',
      ],
    },
    {
      type: 'heading',
      id: 'como-acelerar-a-criacao-do-site',
      level: 2,
      text: 'Como acelerar a criação do site?',
    },
    {
      type: 'paragraph',
      text: 'Se a empresa quer lançar mais rápido, prepare estes itens antes do início do projeto.',
    },
    {
      type: 'list',
      items: [
        'Defina objetivo principal do site.',
        'Liste páginas desejadas e prioridades.',
        'Separe textos principais e diferenciais.',
        'Tenha logo e identidade visual em bom estado.',
        'Organize fotos, referências e provas de confiança.',
        'Reúna dados de contato e serviços.',
        'Garanta acesso a domínio e hospedagem.',
        'Escolha uma pessoa responsável por aprovar.',
      ],
    },
    {
      type: 'heading',
      id: 'template-criador-site-profissional-ou-agencia',
      level: 2,
      text: 'Template, criador de sites, site profissional ou agência: o que muda no prazo?',
    },
    {
      type: 'paragraph',
      text: 'Ferramentas prontas podem colocar um site no ar mais rápido, mas rapidez não é único critério. Para empresas, o site precisa transmitir confiança, carregar bem, explicar a oferta e ajudar a gerar contato.',
    },
    {
      type: 'table',
      caption: 'Comparação prática entre formatos comuns de criação de site.',
      columns: ['Método', 'Vantagem', 'Limitação'],
      rows: [
        ['Template pronto', 'Mais rápido e barato', 'Menos personalização'],
        ['Criador de sites', 'Publicação simples', 'Menor controle técnico'],
        [
          'Site profissional personalizado',
          'Estrutura e código feitos para a oferta da empresa',
          'Exige mais tempo',
        ],
        ['Agência', 'Time completo', 'Custo e prazo maiores'],
      ],
    },
    {
      type: 'heading',
      id: 'da-para-criar-um-site-profissional-em-poucos-dias',
      level: 2,
      text: 'Dá para criar um site profissional em poucos dias?',
    },
    {
      type: 'paragraph',
      text: 'Sim, em alguns casos. Uma landing page ou site simples pode ficar pronto em poucos dias quando escopo, conteúdo e aprovação já estão resolvidos. Mas sites empresariais mais completos geralmente precisam de mais tempo para conteúdo, design, SEO, performance e testes no celular.',
    },
    {
      type: 'heading',
      id: 'quanto-tempo-leva-para-aparecer-no-google',
      level: 2,
      text: 'Quanto tempo leva para o site aparecer no Google?',
    },
    {
      type: 'paragraph',
      text: 'Publicar o site não significa aparecer imediatamente nas primeiras posições. A indexação pode acontecer em poucos dias ou semanas, mas ranqueamento depende de SEO técnico, qualidade do conteúdo, autoridade do domínio, concorrência e consistência editorial.',
    },
    {
      type: 'paragraph',
      text: 'Por isso, prazo de criação do site e prazo para ganhar tração orgânica são coisas diferentes. O site pronto permite a indexação. A posição nas buscas depende de publicar e atualizar conteúdo ao longo dos meses.',
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes sobre prazo para criar um site',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanto tempo leva para criar um site profissional?',
          answer:
            'Nos projetos que conduzo, de 2 a 8 semanas, dependendo do tipo de site, número de páginas, conteúdo, funcionalidades e velocidade das aprovações.',
        },
        {
          question: 'É possível criar um site em uma semana?',
          answer:
            'Sim, principalmente landing pages ou sites simples com conteúdo pronto. Sites institucionais mais completos normalmente precisam de mais tempo.',
        },
        {
          question: 'O que demora mais na criação de um site?',
          answer:
            'Na prática, costumam atrasar mais a coleta de conteúdo, aprovações, mudanças de escopo, revisões e integrações externas.',
        },
        {
          question: 'Criar site com template é mais rápido?',
          answer:
            'Sim, mas isso pode limitar personalização, performance, identidade visual e estratégia comercial.',
        },
        {
          question: 'Quanto tempo leva para um site aparecer no Google?',
          answer:
            'A indexação pode levar alguns dias ou semanas, mas ranquear bem depende de SEO, conteúdo, autoridade e concorrência.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Se sua empresa quer lançar com menos retrabalho, defina escopo, conteúdo e objetivo comercial antes de começar. Com isso pronto, o projeto não para esperando texto ou aprovação.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/criacao-de-sites/',
          label: 'Criação de sites',
          text: 'Veja como prazo, etapas de aprovação e entregas são definidos na proposta do serviço de criação de sites.',
        },
        {
          href: '/site-institucional/',
          label: 'Site institucional',
          text: 'Veja quais páginas e seções entram em um site institucional, o formato que leva de 2 a 8 semanas nos meus projetos.',
        },
        {
          href: '/blog-profissional/',
          label: 'Blog profissional',
          text: 'Veja a estrutura de categorias, páginas de artigo e SEO editorial que entra em um blog profissional.',
        },
        {
          href: '/portfolio/agencia-skyrocket/',
          label: 'Case: site da Agência Skyrocket',
          text: 'Veja o site de uma agência de marketing digital que apresenta branding, conteúdo, mídia online e performance.',
        },
        {
          href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20quanto%20tempo%20leva%20para%20criar%20um%20site%20profissional%20e%20quero%20entender%20qual%20prazo%20faz%20sentido%20para%20meu%20projeto.',
          label: 'Falar no WhatsApp',
          text: 'Me conte sobre seu projeto e eu te ajudo a entender qual prazo faz sentido para o tipo de site que sua empresa precisa.',
        },
      ],
    },
  ],
};

const escolherFreelancerInsight: InsightPublishedPost = {
  title:
    'Como escolher um desenvolvedor web freelancer: 9 critérios para comparar propostas',
  excerpt:
    'Aprenda a comparar portfólio, processo, proposta, tecnologia e suporte antes de contratar quem vai criar o site da sua empresa.',
  description:
    'Veja como escolher um desenvolvedor web freelancer com segurança: defina o escopo, avalie portfólio real, compare propostas, confirme acessos, contrato, SEO, performance e suporte.',
  category: 'Mercado',
  categorySlug: 'freelance',
  date: '30 jul. 2026',
  isoDate: '2026-07-30',
  readTime: '13 min',
  slug: 'como-escolher-desenvolvedor-web-freelancer',
  tags: [
    'Freelancer',
    'Criação de sites',
    'Portfólio',
    'Contrato',
    'SEO',
  ],
  published: true,
  heroImage: '/assets/insights/site-institucional-post.webp',
  heroImageAlt:
    'Mesa de trabalho com notebook e interface de site, representando a escolha de um desenvolvedor web freelancer.',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Para escolher um desenvolvedor web freelancer, compare quem entende o objetivo do negócio, mostra projetos reais, explica o processo e deixa claro o que será entregue, testado e transferido para você. Preço e tecnologia entram na comparação depois disso.',
    },
    {
      type: 'paragraph',
      text: 'Um site profissional precisa funcionar como parte da empresa: apresentar a marca, ser encontrado, carregar bem no celular e conduzir o visitante para uma ação. Por isso, avalie o que o site precisa fazer e quem responde por cada parte, além da aparência e da quantidade de páginas.',
    },
    {
      type: 'table',
      caption: 'Resumo dos critérios para comparar desenvolvedores web freelancers.',
      columns: ['Critério', 'O que confirmar', 'Por que importa'],
      rows: [
        ['Objetivo', 'Qual problema o site precisa resolver', 'Evita uma solução bonita, mas inadequada'],
        ['Portfólio', 'URLs reais e projetos próximos do seu', 'Permite avaliar o trabalho em uso'],
        ['Escopo', 'Páginas, funções, conteúdo e revisões', 'Deixa as propostas comparáveis'],
        ['Processo', 'Etapas, aprovações e responsabilidades', 'Reduz retrabalho e atrasos'],
        ['Base técnica', 'Mobile, SEO, performance, acessibilidade e segurança', 'Afeta carregamento, indexação e uso no celular'],
        ['Autonomia', 'Domínio, hospedagem, código e acessos em seu nome', 'Evita dependência do fornecedor'],
        ['Pós-lançamento', 'Garantia, manutenção e treinamento', 'Define quem cuida do site depois'],
      ],
    },
    {
      type: 'heading',
      id: 'defina-o-que-o-site-precisa-fazer',
      level: 2,
      text: '1. Defina o que o site precisa fazer',
    },
    {
      type: 'paragraph',
      text: 'Antes de pedir orçamento, escreva em uma frase qual resultado você espera. Pode ser apresentar a empresa, gerar pedidos de orçamento, divulgar um serviço, publicar conteúdo, vender produtos ou organizar uma operação com login e integrações. Objetivos diferentes exigem estruturas, prazos e investimentos diferentes.',
    },
    {
      type: 'list',
      items: [
        'Quem precisa encontrar o site e em que momento da decisão?',
        'Qual ação principal o visitante deve realizar?',
        'Quais páginas, serviços e conteúdos já existem?',
        'O site será institucional, uma landing page, um blog, uma loja ou uma aplicação?',
        'Quem fornecerá textos, imagens, identidade visual e aprovações?',
      ],
    },
    {
      type: 'paragraph',
      text: 'Quanto mais claro for o ponto de partida, menos a proposta dependerá de suposições. Um bom freelancer também fará perguntas antes de apresentar preço, porque precisa das respostas para dimensionar o projeto.',
    },
    {
      type: 'heading',
      id: 'avalie-o-portfolio-como-usuario',
      level: 2,
      text: '2. Avalie o portfólio como usuário',
    },
    {
      type: 'paragraph',
      text: 'Captura de tela mostra intenção visual, mas não mostra como o site funciona depois de publicado. Peça URLs reais e abra os projetos no celular e no computador. Navegue pelo menu, procure uma informação, clique nos botões e observe se a experiência parece coerente.',
    },
    {
      type: 'list',
      items: [
        'O site carrega sem esperar demais?',
        'O texto continua legível em uma tela pequena?',
        'O menu, os formulários e os botões funcionam?',
        'A proposta de valor fica clara rapidamente?',
        'O profissional explica qual era o problema e o que ele resolveu?',
        'Há cases de negócios parecidos com o seu, e não apenas telas bonitas?',
      ],
    },
    {
      type: 'paragraph',
      text: 'Portfólio relevante não precisa ser do mesmo segmento. O mais importante é enxergar situações próximas: site institucional, geração de leads, catálogo, blog, agendamento ou integração. Pergunte qual foi exatamente a participação do freelancer em cada projeto. Se a contratação é local, veja também <a href="/insights/como-escolher-quem-cria-site-em-belem/">o que conferir ao escolher quem cria o site em Belém</a>.',
    },
    {
      type: 'heading',
      id: 'compare-escopo-e-processo',
      level: 2,
      text: '3. Compare escopo e processo, não só o valor',
    },
    {
      type: 'paragraph',
      text: 'Duas propostas podem dizer "site profissional" e entregar coisas completamente diferentes. Coloque lado a lado páginas, funcionalidades, conteúdo, design, integrações, revisões, testes, publicação e suporte. Se um item importante não aparece, considere que ele ainda não está combinado.',
    },
    {
      type: 'heading',
      id: 'o-que-deve-aparecer-na-proposta',
      level: 3,
      text: 'O que deve aparecer na proposta',
    },
    {
      type: 'list',
      items: [
        'Lista de páginas e modelos incluídos.',
        'Funcionalidades, integrações e limites técnicos.',
        'Responsabilidade por textos, imagens e cadastro de conteúdo.',
        'Etapas de descoberta, estrutura, design, desenvolvimento, testes e publicação.',
        'Quantidade de rodadas de revisão e como as aprovações acontecem.',
        'Prazo por marcos, dependências do cliente e tratamento de mudanças de escopo.',
        'Forma de pagamento, impostos, ferramentas e custos de domínio ou hospedagem.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Preço só se torna comparável quando a base é a mesma. Uma proposta mais barata pode simplesmente ter omitido conteúdo, testes, suporte ou configuração técnica que outra pessoa incluiu.',
    },
    {
      type: 'heading',
      id: 'confirme-a-base-tecnica',
      level: 2,
      text: '4. Confirme a base técnica que será entregue',
    },
    {
      type: 'paragraph',
      text: 'Você não precisa escolher a linguagem ou o framework. Precisa entender se o profissional tem um plano para os requisitos que afetam o negócio: experiência mobile, carregamento, indexação, acessibilidade, segurança, formulários e manutenção.',
    },
    {
      type: 'list',
      items: [
        'Layout responsivo e navegação por toque.',
        'URLs, títulos, headings, sitemap e indexação configurados de forma coerente.',
        'Imagens e scripts tratados para não prejudicar a experiência.',
        'HTTPS, permissões, backups e atualizações compatíveis com a plataforma.',
        'Formulários, WhatsApp, e-mail e integrações testados antes da publicação.',
        'Contraste, foco de teclado, textos alternativos e leitura acessível.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Desconfie de promessa absoluta, como "primeiro lugar no Google", "segurança total" ou "nota 100 garantida". Um profissional sério explica o que controla, o que depende de conteúdo e servidor e como vai medir e corrigir problemas reais.',
    },
    {
      type: 'heading',
      id: 'garanta-autonomia-sobre-o-site',
      level: 2,
      text: '5. Garanta autonomia sobre o site',
    },
    {
      type: 'paragraph',
      text: 'Domínio, hospedagem, contas de analytics e acessos principais devem estar em seu nome ou em uma conta da empresa. O freelancer pode configurar tudo e orientar a escolha, mas a propriedade não deve ficar presa ao fornecedor.',
    },
    {
      type: 'list',
      items: [
        'Você receberá acesso ao domínio e à hospedagem?',
        'O código, o design e os arquivos finais serão entregues?',
        'As licenças de temas, plugins e serviços estão identificadas?',
        'Existe documentação ou treinamento para tarefas comuns?',
        'Outro profissional conseguiria assumir o projeto no futuro?',
      ],
    },
    {
      type: 'paragraph',
      text: 'Autonomia não significa que você precisa fazer tudo sozinho. Significa saber onde o projeto está, quem possui cada acesso e como a empresa pode continuar operando se a parceria mudar.',
    },
    {
      type: 'heading',
      id: 'entenda-freelancer-ou-agencia',
      level: 2,
      text: '6. Entenda quando freelancer ou agência faz mais sentido',
    },
    {
      type: 'paragraph',
      text: 'Freelancer costuma ser uma boa escolha quando você quer contato direto com quem desenvolve, escopo enxuto, decisão rápida e uma solução adaptada ao negócio. Agência pode fazer mais sentido quando o projeto exige várias especialidades simultâneas, operação de marketing integrada ou uma equipe dedicada por longo período.',
    },
    {
      type: 'paragraph',
      text: 'Não trate essa comparação como uma disputa de qualidade. Compare quem executará o trabalho, quanto de atenção o projeto receberá e quais entregas estão incluídas. Uma agência não é automaticamente melhor, assim como um freelancer não é automaticamente mais barato ou mais adequado.',
    },
    {
      type: 'heading',
      id: 'combine-contrato-pagamento-e-suporte',
      level: 2,
      text: '7. Combine contrato, pagamento e suporte',
    },
    {
      type: 'paragraph',
      text: 'O contrato coloca por escrito o que foi combinado. Ele deve registrar escopo, etapas, prazos, revisões, responsabilidades, propriedade dos arquivos, tratamento de mudanças, forma de pagamento e o que acontece depois da publicação.',
    },
    {
      type: 'list',
      items: [
        'Evite pagar 100% antes de qualquer etapa verificável.',
        'Prefira parcelas ligadas a marcos do projeto.',
        'Defina o que a garantia cobre e por quanto tempo.',
        'Separe manutenção recorrente de ajustes incluídos na entrega.',
        'Confirme como será o atendimento depois do lançamento.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Suporte não precisa ser mensal para todo negócio. Algumas empresas precisam de manutenção contínua; outras preferem receber treinamento e solicitar ajustes quando necessário. Combine isso antes da contratação, em vez de descobrir a responsabilidade depois que o site estiver no ar.',
    },
    {
      type: 'heading',
      id: 'identifique-sinais-de-alerta',
      level: 2,
      text: '8. Identifique sinais de alerta',
    },
    {
      type: 'list',
      items: [
        'Preço muito baixo sem explicação de escopo, prazo ou método.',
        'Promessa de ranking, velocidade ou segurança garantida.',
        'Portfólio formado apenas por imagens, sem links reais.',
        'Recusa em detalhar páginas, funções, revisões e responsabilidades.',
        'Domínio, hospedagem ou acessos registrados exclusivamente no nome do fornecedor.',
        'Prazo fechado antes de entender conteúdo, integrações e aprovações.',
        'Uso de jargão para evitar respostas simples sobre o que será entregue.',
        'Resistência a contrato ou a uma forma de pagamento ligada a etapas.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Um sinal isolado pode ter uma explicação. Vários juntos indicam risco alto. A melhor defesa é fazer perguntas objetivas, registrar as respostas e não contratar sob pressão.',
    },
    {
      type: 'heading',
      id: 'perguntas-para-comparar-propostas',
      level: 2,
      text: '9. Use estas perguntas antes de decidir',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Quais projetos do seu portfólio são mais próximos do meu objetivo?',
        'O que você precisa saber antes de fechar o escopo?',
        'Quais etapas teremos e o que depende de mim em cada uma?',
        'O que está incluído em conteúdo, SEO, testes e publicação?',
        'Como você testa o site no celular, em acessibilidade e em diferentes navegadores?',
        'Quem ficará com o domínio, hospedagem, código e contas de análise?',
        'Quantas revisões estão incluídas e como mudanças são orçadas?',
        'O que acontece se o conteúdo ou a aprovação atrasar?',
        'Qual suporte existe depois do lançamento?',
        'O que não está incluído nesta proposta?',
      ],
    },
    {
      type: 'blockquote',
      text: 'Se alguma resposta a essas perguntas vier em jargão, peça de novo em português simples.',
    },
    {
      type: 'heading',
      id: 'frequentes-sobre-contratar-freelancer',
      level: 2,
      text: 'Perguntas frequentes sobre contratar um freelancer',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Preciso contratar um desenvolvedor da minha cidade?',
          answer:
            'Não necessariamente. Um projeto pode ser conduzido remotamente quando há comunicação clara, documentação, etapas de aprovação e acesso organizado às informações. Para uma empresa local, conhecer o contexto do mercado pode ajudar, mas não substitui portfólio e processo.',
        },
        {
          question: 'É melhor contratar freelancer ou agência para criar um site?',
          answer:
            'Depende da complexidade e do tipo de acompanhamento. Freelancer costuma atender bem projetos pequenos e médios com contato direto. Agência pode fazer sentido quando o escopo exige uma equipe multidisciplinar e operação integrada.',
        },
        {
          question: 'O menor orçamento é a melhor escolha?',
          answer:
            'Não. Compare o que cada proposta entrega, incluindo conteúdo, testes, suporte, acessos e responsabilidades. Um preço menor pode refletir um escopo menor ou deixar itens importantes para serem cobrados depois.',
        },
        {
          question: 'O desenvolvedor precisa trabalhar com WordPress?',
          answer:
            'Não. A plataforma deve ser escolhida pelo objetivo, pela necessidade de edição, pelas integrações e pela manutenção esperada. O profissional deve explicar a escolha e suas limitações sem vender uma tecnologia como solução universal.',
        },
        {
          question: 'SEO vem incluído na criação do site?',
          answer:
            'Depende da proposta. No mínimo, confirme títulos, URLs, headings, indexação, sitemap, imagens e base técnica. SEO contínuo, conteúdo e autoridade são trabalhos adicionais que precisam ser combinados conforme a meta do negócio.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Se você já sabe o objetivo do projeto, reúna referências, liste as páginas necessárias e envie as mesmas perguntas para dois ou três profissionais. Prefira a proposta que diz como o site será planejado, construído, testado e entregue, mesmo que ela não seja a mais barata.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/criacao-de-sites/',
          label: 'Criação de sites',
          text: 'Veja como trabalho e compare com as perguntas da lista acima.',
        },
        {
          href: '/portfolio/urbem/',
          label: 'Case: site da Urbem',
          text: 'Veja o site institucional de uma empresa de madeira engenheirada, com produtos, projetos, biblioteca e blog.',
        },
        {
          href: '/portfolio/agencia-skyrocket/',
          label: 'Case: site da Agência Skyrocket',
          text: 'Abra o site da agência e avalie o projeto como usuário, do jeito descrito no critério 2.',
        },
        {
          href: '/insights/site-barato-vs-site-profissional/',
          label: 'Site barato vs site profissional',
          text: 'Veja o que costuma ficar de fora de um orçamento baixo e como isso aparece depois da entrega.',
        },
        {
          href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20como%20escolher%20um%20desenvolvedor%20web%20freelancer%20e%20quero%20conversar%20sobre%20meu%20projeto.',
          label: 'Falar no WhatsApp',
          text: 'Se quiser comparar o escopo do seu projeto, me envie uma mensagem e eu te ajudo a organizar os próximos passos.',
        },
      ],
    },
  ],
};

const cltMlcInsight: InsightPublishedPost = {
  title: 'CLT e MLC: o que são, onde se usam e como explicar no site',
  excerpt:
    'A diferença entre CLT e MLC, onde cada um entra na obra, o que o comprador deve avaliar e como o site de um fabricante deve apresentar esses produtos.',
  description:
    'CLT e MLC explicados: como cada madeira engenheirada é feita, onde se usa, o que avaliar antes de comprar e como o site de um fabricante deve apresentá-las.',
  category: 'Estrutura',
  categorySlug: 'desenvolvimento',
  date: '11 nov. 2026',
  isoDate: '2026-11-11',
  readTime: '9 min',
  slug: 'clt-e-mlc-madeira-engenheirada',
  tags: ['Madeira engenheirada', 'CLT', 'MLC', 'Site institucional'],
  published: true,
  heroImage: '/assets/insights/clt-e-mlc-post.webp',
  heroImageAlt:
    'Site da Tymber aberto em um notebook e em um celular, com o título "A madeira que projeta o amanhã" sobre a foto da estrutura de madeira de uma arena de hóquei.',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'CLT e MLC são dois produtos de madeira engenheirada feitos de lâminas de madeira coladas. No CLT, camadas de tábuas são coladas com as fibras cruzadas, e o resultado é um painel usado em paredes, lajes e coberturas. Na MLC, também chamada de glulam, as lâminas são coladas com as fibras no mesmo sentido, e o resultado é uma peça linear usada como viga, pilar, treliça ou arco.',
    },
    {
      type: 'paragraph',
      text: 'Quem busca esses termos costuma ser arquiteto, engenheiro, comprador de uma incorporadora ou profissional de obras que está avaliando o material pela primeira vez. Este texto responde primeiro à dúvida técnica. Depois mostra como o site de um fabricante deve apresentar esses produtos para que essas pessoas encontrem o que precisam. Ele não substitui o projeto estrutural. Dimensões, resistências e proteção contra incêndio dependem do fabricante, da madeira usada e do cálculo de cada obra.',
    },
    {
      type: 'heading',
      id: 'o-que-e-clt',
      level: 2,
      text: 'O que é CLT',
    },
    {
      type: 'paragraph',
      text: 'CLT vem do inglês cross-laminated timber. Em português o nome aparece como madeira lamelada cruzada ou laminada cruzada, e a sigla é a mesma. O painel é formado por camadas de tábuas sobrepostas, cada camada com as fibras a 90 graus da anterior, coladas entre si. O número de camadas costuma ser ímpar.',
    },
    {
      type: 'paragraph',
      text: 'O cruzamento das fibras faz o painel trabalhar como uma superfície, com resistência nos dois sentidos, e a madeira se movimenta menos no plano do painel do que uma tábua isolada. Os painéis costumam ser cortados em fábrica conforme o projeto, inclusive as aberturas de portas e janelas, e chegam à obra prontos para montagem. Por isso o CLT é usado em paredes, lajes e coberturas estruturais.',
    },
    {
      type: 'heading',
      id: 'o-que-e-mlc',
      level: 2,
      text: 'O que é MLC (glulam)',
    },
    {
      type: 'paragraph',
      text: 'MLC significa madeira laminada colada, ou lamelada colada, e o termo em inglês é glued laminated timber, abreviado como glulam. As lâminas são coladas com as fibras paralelas ao comprimento da peça. A colagem permite fabricar peças maiores do que as obtidas de uma tora serrada e, quando o projeto pede, peças curvas.',
    },
    {
      type: 'paragraph',
      text: 'Como a peça é linear, ela trabalha como elemento de esqueleto, em vigas, pilares, treliças e arcos. É o produto que aparece nas coberturas de grande vão e nas estruturas de madeira aparente, onde a própria peça faz parte da arquitetura.',
    },
    {
      type: 'heading',
      id: 'diferenca-entre-clt-e-mlc',
      level: 2,
      text: 'Qual é a diferença entre CLT e MLC',
    },
    {
      type: 'table',
      caption: 'CLT e MLC lado a lado: o que muda no produto e no uso.',
      columns: ['Aspecto', 'CLT', 'MLC (glulam)'],
      rows: [
        ['Direção das fibras', 'Camadas cruzadas, a 90 graus entre si.', 'Lâminas paralelas ao comprimento da peça.'],
        ['Formato', 'Painel, uma superfície.', 'Peça linear, reta ou curva.'],
        ['Papel na estrutura', 'Paredes, lajes e coberturas.', 'Vigas, pilares, treliças e arcos.'],
        ['Aparência', 'Pode ficar aparente em paredes e tetos.', 'Costuma ficar aparente como elemento do projeto.'],
        ['Fabricação', 'Painéis cortados sob medida, com aberturas.', 'Peças com seção e comprimento definidos em projeto.'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Os dois produtos aparecem juntos com frequência. Um edifício pode ter pilares e vigas em MLC e lajes e paredes em CLT. Outros projetos usam só painéis ou só peças lineares. A combinação é decisão do projeto estrutural e depende do vão, da carga e do sistema construtivo escolhido.',
    },
    {
      type: 'heading',
      id: 'o-que-avaliar-antes-de-comprar',
      level: 2,
      text: 'O que o comprador e o arquiteto precisam avaliar',
    },
    {
      type: 'paragraph',
      text: 'Fotos de obra não bastam para comparar dois fabricantes. As perguntas abaixo ajudam a separar uma ficha técnica de um texto comercial.',
    },
    {
      type: 'list',
      items: [
        'Origem da madeira: espécie, floresta de origem e certificação florestal que o fabricante consiga comprovar.',
        'Classificação das lâminas e controle de qualidade em fábrica, com a descrição de como cada etapa é verificada.',
        'Adesivo usado e como a qualidade da colagem é conferida.',
        'Umidade da madeira na fabricação e proteção das peças durante o transporte e a montagem, porque chuva na obra exige cuidado.',
        'Comportamento ao fogo, verificado no projeto. Peça o método e o laudo, em vez de aceitar uma frase genérica.',
        'Ligações, montagem e logística: quem monta, quais fixações são usadas e como as dimensões das peças se encaixam no transporte.',
        'Normas e ensaios que sustentam as propriedades declaradas, informados por escrito.',
        'Obras de referência, com aplicação, local e responsável técnico.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Este texto não traz vãos, densidades nem resistências. Esses valores variam com o fabricante, a madeira e o projeto, e só valem quando vêm de ficha técnica ou ensaio do produto que será comprado.',
    },
    {
      type: 'heading',
      id: 'como-o-site-do-fabricante-deve-explicar',
      level: 2,
      text: 'Como o site de um fabricante deve explicar CLT e MLC',
    },
    {
      type: 'paragraph',
      text: 'Quem faz essas perguntas chega ao site do fabricante com a mesma dúvida que este texto respondeu. Um <a href="/site-para-industria-de-madeira-engenheirada/">site para indústria de madeira engenheirada</a> precisa resolver essa dúvida sem exigir uma ligação. Uma empresa que projeta, fabrica ou monta sistemas em madeira engenheirada também não se resume a uma madeireira, e a organização do site deve deixar essa diferença clara.',
    },
    {
      type: 'list',
      items: [
        'Uma página por produto, com endereço próprio, como /madeira-engenheirada/clt/ e /madeira-engenheirada/mlc/. Cada página responde à busca pelo nome do produto.',
        'Uma definição em linguagem simples nas primeiras linhas, com o nome completo, a sigla e o termo em inglês, porque o público usa as três formas.',
        'Um esquema das camadas ou das lâminas, que mostre a direção das fibras. Uma foto de obra pronta não explica como o produto é feito.',
        'Aplicações por tipo de elemento (parede, laje, cobertura, viga, pilar), ligadas a projetos reais.',
        'Ficha técnica para baixar, com as normas e os ensaios que sustentam cada número publicado, e a data do documento.',
        'Perguntas frequentes escritas para quem especifica, com resposta curta e honesta sobre o que depende de projeto.',
        'Contato para projetos separado do contato comercial geral, para que o especificador chegue à pessoa técnica.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Todo número de desempenho publicado no site precisa de fonte, norma ou ensaio, com ano. Sem isso, o arquiteto que confere a página perde a confiança no restante.',
    },
    {
      type: 'heading',
      id: 'exemplos-do-portfolio',
      level: 2,
      text: 'Exemplos do portfólio: Urbem e Tymber',
    },
    {
      type: 'paragraph',
      text: 'A <a href="/portfolio/urbem/">Urbem</a> é uma indústria de CLT, Glulam e S4S. Desenvolvi o site, o blog e a customização do CMS a partir do design e da copy da agência parceira. Em uma consulta ao site em 11/11/2026, a página inicial apresentava os três produtos. O Glulam (MLC) aparecia descrito como lâminas coladas no sentido do comprimento, usado em colunas, vigas e treliças, e o CLT como lâminas coladas em camadas cruzadas, usado em lajes, paredes e coberturas estruturais. O S4S era descrito como o principal produto na fabricação dos elementos estruturais do mass timber. Cada produto levava à seção de madeira engenheirada, e o menu separava projetos, biblioteca, blog e contato.',
    },
    {
      type: 'paragraph',
      text: 'A <a href="/portfolio/tymber/">Tymber</a> fala com outro público. É uma incorporadora, e o site precisa explicar a madeira engenheirada a quem compra imóveis, não a quem especifica. Em 11/11/2026, o menu tinha uma página de mass timber, e a página inicial trazia uma seção que define madeira engenheirada e outra que organiza as vantagens em seis blocos, de sustentabilidade a estética. A mesma matéria-prima pede duas abordagens. O fabricante detalha produto e aplicação para o especificador. A incorporadora traduz o sistema construtivo em benefícios para o comprador.',
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'CLT e MLC são a mesma coisa?',
          answer:
            'Não. Os dois são feitos de lâminas de madeira coladas, mas no CLT as camadas são cruzadas e formam painéis, e na MLC as lâminas seguem o mesmo sentido e formam vigas, pilares e arcos.',
        },
        {
          question: 'CLT é o mesmo que madeira lamelada cruzada?',
          answer:
            'Sim. CLT é a sigla de cross-laminated timber. Em português, o nome aparece como madeira lamelada cruzada ou laminada cruzada, e a sigla permanece CLT.',
        },
        {
          question: 'Uma obra usa CLT ou MLC?',
          answer:
            'Pode usar os dois. A escolha vem do projeto estrutural, que define onde entram painéis e onde entram peças lineares conforme vão, carga e sistema construtivo.',
        },
        {
          question: 'O que o site de um fabricante de madeira engenheirada precisa mostrar além de fotos?',
          answer:
            'Uma página por produto, definição em linguagem simples, esquema de fabricação, aplicações, ficha técnica com normas e ensaios, projetos de referência e um contato para quem especifica.',
        },
        {
          question: 'O site de madeira engenheirada precisa de blog?',
          answer:
            'Ajuda quando a empresa quer responder dúvidas como as deste texto e ser encontrada por buscas técnicas, e tem alguém para escrever com revisão de um responsável técnico.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Liste cada produto da empresa e, para cada um, o que já existe: ficha técnica, ensaios, projetos de referência e fotos de obra. Essa lista mostra quais páginas do site podem ser publicadas agora e o que falta pedir à engenharia.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/site-para-industria-de-madeira-engenheirada/',
          label: 'Site para indústria de madeira engenheirada',
          text: 'Veja como organizo produtos, projetos e conteúdo técnico para arquitetos, construtoras e especificadores.',
        },
        {
          href: '/portfolio/urbem/',
          label: 'Case: site da Urbem',
          text: 'Veja o site de uma indústria de CLT, Glulam e S4S, com produtos, projetos, biblioteca e blog.',
        },
        {
          href: '/portfolio/tymber/',
          label: 'Case: site da Tymber',
          text: 'Veja como uma incorporadora de madeira engenheirada apresenta o sistema construtivo a quem compra.',
        },
      ],
    },
  ],
};

const wordpressSobMedidaInsight: InsightPublishedPost = {
  title: 'WordPress ou site sob medida? Como um criador de sites deve escolher',
  excerpt:
    'Uma comparação direta entre WordPress e site sob medida em edição de conteúdo, manutenção, plugins, segurança, velocidade e estrutura de custos.',
  description:
    'Compare WordPress e site sob medida em edição de conteúdo, plugins, segurança, velocidade e custos em 2 a 3 anos. Para quem publica toda semana e para quem só atualiza o site algumas vezes por ano.',
  category: 'Estrutura',
  categorySlug: 'desenvolvimento',
  date: '11 nov. 2026',
  isoDate: '2026-11-11',
  updatedIsoDate: '2026-11-28',
  readTime: '9 min',
  slug: 'criacao-de-site-wordpress-ou-sob-medida',
  tags: ['WordPress', 'Site sob medida', 'CMS', 'Manutenção'],
  published: true,
  heroImage: '/assets/insights/wordpress-ou-sob-medida-post.webp',
  heroImageAlt:
    'Site da Urbem aberto em um notebook e em um celular, com o título "Construa o futuro com a madeira engenheirada" sobre a foto de uma estrutura de madeira à noite.',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Quem compara WordPress e site sob medida ao atuar como criador de sites ou ao contratar um projeto costuma esbarrar na mesma dúvida: qual caminho sustenta melhor a rotina da empresa em dois a três anos. O WordPress costuma ser a melhor escolha quando a equipe vai editar o site com frequência, publicar conteúdo toda semana ou usar plugins que já resolvem uma necessidade conhecida, como uma loja virtual. Já um site sob medida compensa quando as páginas mudam poucas vezes por ano, o design foge de um tema pronto e velocidade, SEO técnico e baixa manutenção pesam mais do que a edição pelo painel.',
    },
    {
      type: 'paragraph',
      text: 'Eu desenvolvo sites sob medida, então leia esta comparação sabendo disso. Ela descreve o que cada caminho exige de manutenção, de dinheiro e de quem cuida do site, para você decidir com a sua rotina em mente. Nenhuma das duas opções é melhor em todos os casos.',
    },
    {
      type: 'heading',
      id: 'o-que-significa-cada-opcao',
      level: 2,
      text: 'O que é WordPress e o que é sob medida',
    },
    {
      type: 'paragraph',
      text: 'WordPress é um sistema de gerenciamento de conteúdo (CMS) de código aberto. Ele roda em um servidor com PHP e banco de dados, e o site é montado com um tema e com plugins. A equipe entra em um painel administrativo para criar páginas, publicar artigos e trocar textos sem mexer em código.',
    },
    {
      type: 'paragraph',
      text: 'Um site sob medida tem estrutura, design e código feitos para a empresa. No meu trabalho, as páginas são geradas antes da publicação e servidas como arquivos prontos, sem banco de dados nem painel exposto no site público. A forma de atualização é definida na proposta: pode ser uma alteração feita por mim ou um CMS ligado ao site, quando a rotina de publicação justifica.',
    },
    {
      type: 'table',
      caption: 'WordPress e site sob medida em cada critério de decisão.',
      columns: ['Critério', 'WordPress', 'Site sob medida'],
      rows: [
        ['Edição de conteúdo', 'Painel pronto para a equipe editar páginas e artigos.', 'Alteração pelo desenvolvedor ou por um CMS contratado como extensão.'],
        ['Design', 'Parte de um tema; personalizar muito exige desenvolvimento.', 'Desenhado para a empresa, sem as limitações de um tema.'],
        ['Funcionalidades', 'Plugins cobrem muitas necessidades prontas.', 'Cada funcionalidade é desenvolvida ou integrada ao projeto.'],
        ['Velocidade', 'Depende do tema, dos plugins, da hospedagem e do cache.', 'Páginas prontas, com controle direto sobre scripts e imagens.'],
        ['Atualizações e segurança', 'Núcleo, tema e plugins precisam de atualização periódica.', 'Menos peças expostas, mas dependências também são revisadas.'],
        ['Custos recorrentes', 'Hospedagem com PHP e banco, licenças de plugins e manutenção.', 'Hospedagem e domínio; mudanças de conteúdo e de funcionalidade entram no trabalho do desenvolvedor.'],
        ['Troca de profissional', 'Muitos profissionais conhecem a plataforma.', 'Exige repositório, documentação e acessos entregues ao cliente.'],
      ],
    },
    {
      type: 'heading',
      id: 'quando-wordpress-se-encaixa',
      level: 2,
      text: 'Quando o WordPress se encaixa',
    },
    {
      type: 'list',
      items: [
        'A equipe publica conteúdo toda semana e quer fazer isso sozinha, sem depender de ninguém.',
        'O site precisa de uma funcionalidade que existe como plugin maduro, como uma loja virtual ou uma área de membros.',
        'O orçamento inicial é pequeno e um tema pronto atende ao que a empresa precisa mostrar.',
        'Vários colaboradores precisam de contas com permissões diferentes para escrever, revisar e publicar.',
        'A empresa já tem uma equipe ou um fornecedor que mantém sites em WordPress e conhece a plataforma.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Nesses casos, o painel pronto e o ecossistema de plugins economizam tempo de desenvolvimento. Um WordPress bem configurado, com tema leve, poucos plugins, cache e boa hospedagem, também pode ser rápido e indexar bem no Google. O resultado depende da configuração, mais do que da plataforma.',
    },
    {
      type: 'heading',
      id: 'quando-o-site-sob-medida-compensa',
      level: 2,
      text: 'Quando o sob medida compensa',
    },
    {
      type: 'list',
      items: [
        'O conteúdo muda pouco: serviços, sobre, projetos e contato são atualizados algumas vezes por ano.',
        'O design e a estrutura de páginas precisam seguir uma identidade que um tema não acompanha sem muita adaptação.',
        'Velocidade no celular e SEO técnico são prioridade, e a empresa quer controle sobre cada script e cada imagem.',
        'A empresa não quer assumir a rotina de atualizar núcleo, tema e plugins.',
        'O site tem uma estrutura própria, como páginas de produto, de projeto ou de empreendimento, com campos definidos.',
      ],
    },
    {
      type: 'paragraph',
      text: 'O ponto fraco é a edição. Se cada correção de texto depende do desenvolvedor, a empresa precisa aceitar esse fluxo ou contratar um CMS como extensão. O <a href="/site-institucional/">site institucional</a> que desenvolvo costuma nascer nesse formato, e o painel de edição é uma decisão de escopo e não vem incluído automaticamente.',
    },
    {
      type: 'heading',
      id: 'manutencao-e-seguranca',
      level: 2,
      text: 'Manutenção, plugins e segurança',
    },
    {
      type: 'paragraph',
      text: 'WordPress é muito usado, e por isso é alvo frequente de tentativas de invasão. As vulnerabilidades divulgadas costumam estar em plugins e temas, mais do que no núcleo. Por isso a rotina inclui atualizar o núcleo, o tema e cada plugin, manter cópias de segurança e remover o que o site não usa. Um site que fica um ano sem atualização continua exposto a falhas já divulgadas.',
    },
    {
      type: 'paragraph',
      text: 'Em um site sob medida com páginas geradas antes da publicação, o site público não tem painel de login nem banco de dados para atacar. Isso reduz a superfície de risco, mas não elimina a manutenção. Dependências do projeto, formulários, integrações e o CMS, quando existe, continuam exigindo revisão. A pergunta útil é quem faz essa revisão e com que frequência, e a resposta precisa estar na proposta.',
    },
    {
      type: 'heading',
      id: 'velocidade-e-seo',
      level: 2,
      text: 'Velocidade e SEO',
    },
    {
      type: 'paragraph',
      text: 'O Google não escolhe resultados pela plataforma do site. Contam o conteúdo, a estrutura das páginas, os links internos e a experiência de carregamento. Um WordPress com um tema pesado e muitos plugins costuma entregar páginas lentas, principalmente no celular, e isso afeta a experiência e a conversão. Um site sob medida parte com menos peso e dá controle direto sobre o que carrega, mas só será rápido se imagens e scripts forem tratados com cuidado. Para ver por que isso afeta o contato, leia o texto sobre <a href="/insights/por-que-performance-site-afeta-conversao/">performance e conversão</a>.',
    },
    {
      type: 'heading',
      id: 'o-meio-termo-cms-no-site-sob-medida',
      level: 2,
      text: 'O meio-termo: CMS no site sob medida',
    },
    {
      type: 'paragraph',
      text: 'Existe uma opção intermediária. Na <a href="/portfolio/urbem/">Urbem</a>, uma indústria de madeira engenheirada, desenvolvi o site, o blog e a customização de um CMS para administrar páginas e conteúdo editorial, a partir do design e da copy da agência parceira. O site tem estrutura própria para produtos, projetos, biblioteca e blog. Em uma consulta em 11/11/2026, o blog tinha três posts de 2026 na página inicial.',
    },
    {
      type: 'paragraph',
      text: 'Esse caso mostra a combinação de design e estrutura próprios com um painel para o conteúdo recorrente. A <a href="/portfolio/conviva-engenharia/">Conviva Engenharia</a> segue a mesma lógica, com blog e CMS. Os cases mostram a estrutura publicada e o escopo que entreguei, não resultados medidos de tráfego ou de vendas.',
    },
    {
      type: 'heading',
      id: 'como-os-custos-se-organizam',
      level: 2,
      text: 'Como os custos se organizam',
    },
    {
      type: 'paragraph',
      text: 'Os dois caminhos têm custos de naturezas diferentes. Os valores variam com o escopo, por isso aqui só aparece a estrutura. Para faixas de preço por tipo de projeto, veja o texto sobre <a href="/insights/quanto-custa-um-site-profissional/">quanto custa um site profissional</a>.',
    },
    {
      type: 'list',
      items: [
        'WordPress: tema, plugins pagos com renovação periódica, hospedagem que suporte PHP e banco de dados, manutenção e, quando o tema não basta, desenvolvimento para personalizar.',
        'Site sob medida: desenvolvimento maior no início, porque design e código são feitos para o projeto, mais domínio e hospedagem. Alterações de conteúdo e de funcionalidade entram no trabalho do desenvolvedor ou em um CMS contratado.',
        'Nos dois: domínio, hospedagem e ferramentas externas ficam separados do desenvolvimento, com renovações e assinaturas.',
      ],
    },
    {
      type: 'paragraph',
      text: 'O custo inicial menor do WordPress pode ser compensado por manutenção e licenças ao longo dos anos. O custo inicial maior de um site sob medida pode ser compensado por menos peças para manter. Compare o total de dois a três anos, não só a primeira proposta.',
    },
    {
      type: 'heading',
      id: 'perguntas-antes-de-decidir',
      level: 2,
      text: 'Perguntas para responder antes de decidir',
    },
    {
      type: 'list',
      items: [
        'Quem vai editar o site, e com que frequência?',
        'Há funcionalidades que dependem de um plugin ou de uma integração específica?',
        'Quem atualiza, faz cópias de segurança e responde se algo quebrar?',
        'Onde o site fica hospedado e quem tem acesso ao domínio, à hospedagem e ao código?',
        'O que acontece se o profissional que criou o site deixar de atender a empresa?',
        'Quanto o site pesa no celular e como isso será medido depois da publicação?',
      ],
    },
    {
      type: 'paragraph',
      text: 'Se a empresa quer estudar o assunto de forma mais ampla, o texto sobre <a href="/insights/como-escolher-desenvolvedor-web-freelancer/">como escolher um desenvolvedor web freelancer</a> traz perguntas para conferir antes de fechar a contratação. Para quem busca referência local, o guia sobre <a href="/insights/como-escolher-quem-cria-site-em-belem/">como escolher quem cria site em Belém</a> também detalha o que comparar na proposta.',
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'WordPress é pior para SEO do que um site sob medida?',
          answer:
            'Não por si só. O Google avalia conteúdo, estrutura e carregamento, não a plataforma. Um WordPress com tema leve e boa configuração pode ter SEO sólido, e um site sob medida mal feito pode ter SEO fraco.',
        },
        {
          question: 'WordPress é mais barato?',
          answer:
            'Pode ser no início, quando um tema pronto atende ao projeto. Licenças de plugins, hospedagem e manutenção se somam ao longo do tempo, então compare o custo total de alguns anos e não só o da primeira proposta.',
        },
        {
          question: 'Um site sob medida pode ter painel de edição?',
          answer:
            'Pode. Um CMS pode ser ligado ao site para a equipe publicar páginas e artigos. Ele é uma extensão avaliada no escopo, conforme a frequência de publicação, e não faz parte automaticamente de todo projeto.',
        },
        {
          question: 'Dá para migrar de WordPress para um site sob medida?',
          answer:
            'Dá. O conteúdo é levado para o novo site e as URLs antigas precisam ser mapeadas com redirecionamentos, para não perder as páginas que o Google já conhece.',
        },
        {
          question: 'Qual das duas opções exige menos manutenção?',
          answer:
            'Em geral, o site sob medida com páginas prontas, porque tem menos componentes expostos. Mesmo assim, ele precisa de revisão periódica de dependências, formulários e integrações, e a proposta deve dizer quem faz isso.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Anote quem vai editar o site, quantas vezes por mês o conteúdo muda e quais funcionalidades são indispensáveis. Com essas três respostas, a escolha entre WordPress e site sob medida fica muito mais clara, e a conversa com qualquer profissional começa de um ponto concreto.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/site-institucional/',
          label: 'Site institucional',
          text: 'Veja como estruturo um site institucional sob medida, com SEO técnico e contato pelo WhatsApp.',
        },
        {
          href: '/criacao-de-sites/',
          label: 'Criação de sites',
          text: 'Conheça os formatos de site que desenvolvo e como escopo e etapas são definidos na proposta.',
        },
        {
          href: '/portfolio/',
          label: 'Portfólio',
          text: 'Veja projetos publicados com estrutura sob medida, blog e CMS configurado conforme o escopo.',
        },
        {
          href: '/portfolio/urbem/',
          label: 'Case: site da Urbem',
          text: 'Veja um site institucional com blog e CMS customizado para conteúdo técnico.',
        },
      ],
    },
  ],
};

const siteConstrutoraInsight: InsightPublishedPost = {
  title: 'Site de construtora: como mostrar obras e passar confiança',
  excerpt:
    'Como organizar o portfólio de obras, as certificações, as etapas do contrato à assistência técnica e os contatos de cada público no site de uma construtora.',
  description:
    'Veja o que um site de construtora precisa ter: portfólio de obras com escopo e status, certificações comprováveis, etapas da obra e contatos separados para orçamento, parceria e cliente.',
  category: 'Estrutura',
  categorySlug: 'desenvolvimento',
  date: '10 nov. 2026',
  isoDate: '2026-11-10',
  readTime: '10 min',
  slug: 'site-de-construtora-como-mostrar-obras',
  tags: ['Construtora', 'Portfólio de obras', 'Site institucional', 'B2B'],
  published: true,
  heroImage: '/assets/insights/site-de-construtora-post.webp',
  heroImageAlt:
    'Site da Conviva Engenharia aberto em um notebook e em um celular, com o título "Construindo o presente e transformando o futuro".',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Um site de construtora precisa mostrar as obras que a empresa executou, com tipologia, local, escopo e status de cada uma, e apresentar as certificações e os responsáveis técnicos que ela pode comprovar. Também precisa separar os contatos de cada público: quem quer orçamento, quem propõe parceria, quem já é cliente e quem quer trabalhar ou fornecer para a empresa.',
    },
    {
      type: 'paragraph',
      text: 'Quem contrata uma obra está tomando uma decisão cara e difícil de desfazer. A indicação abre a conversa, mas o site é onde o contratante confere se a construtora já fez algo parecido, se tem estrutura para o tamanho do projeto e se vai responder quando surgir um problema.',
    },
    {
      type: 'table',
      caption: 'O que o site de uma construtora precisa mostrar e o que cada item comprova.',
      columns: ['Elemento', 'O que comprova'],
      rows: [
        ['Portfólio de obras', 'Que a construtora já executou projetos parecidos com o do visitante.'],
        ['Escopo de cada obra', 'O que a empresa fez de fato: projeto, execução, gerenciamento ou só uma etapa.'],
        ['Status e ano de entrega', 'Que as obras são concluídas e quando.'],
        ['Segmentos atendidos', 'Se a empresa trabalha com residencial, comercial, industrial ou infraestrutura.'],
        ['Certificações e registros', 'Que existe um sistema de qualidade e responsáveis técnicos habilitados.'],
        ['Etapas da obra', 'Como o cliente acompanha o projeto do contrato à assistência técnica.'],
        ['Contatos por público', 'Que cada pedido chega à pessoa certa dentro da empresa.'],
      ],
    },
    {
      type: 'heading',
      id: 'quem-visita',
      level: 2,
      text: 'Quem visita o site de uma construtora',
    },
    {
      type: 'paragraph',
      text: 'O site de uma construtora atende públicos que querem coisas diferentes. Uma empresa que vai contratar a obra de um galpão quer ver obras industriais e pedir orçamento. Uma incorporadora quer saber se a construtora tem capacidade para executar um empreendimento. Quem comprou um apartamento quer acompanhar a obra ou pedir assistência técnica. Fornecedores e candidatos a vagas também chegam pelo site.',
    },
    {
      type: 'paragraph',
      text: 'Se o site trata todos como o mesmo visitante, com um único "fale conosco", cada um precisa explicar quem é na primeira mensagem, e o comercial perde tempo separando pedidos de orçamento de currículos. Uma construtora que monta estruturas em madeira engenheirada tem ainda outro público, o especificador, que precisa entender <a href="/insights/clt-e-mlc-madeira-engenheirada/">o que são CLT e MLC</a> antes de pedir orçamento.',
    },
    {
      type: 'heading',
      id: 'portfolio-de-obras',
      level: 2,
      text: 'Um portfólio de obras que mostra o que a empresa fez',
    },
    {
      type: 'paragraph',
      text: 'Uma galeria de fotos sem legenda não diz muito. Cada obra precisa de uma página ou de um bloco próprio com as informações que o contratante usa para comparar:',
    },
    {
      type: 'list',
      items: [
        'Tipo de obra e segmento, como residencial multifamiliar, galpão logístico ou reforma comercial.',
        'Cidade e bairro.',
        'Área construída e número de pavimentos ou unidades, quando fizer sentido.',
        'Escopo da construtora: execução completa, gerenciamento, estrutura, acabamento.',
        'Status (em andamento ou entregue) e ano de entrega.',
        'Fotos reais da execução e da obra pronta, não só renders.',
        'Cliente ou incorporadora parceira, quando houver autorização para citar.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Filtros por segmento e por status ajudam quando o portfólio passa de uma dúzia de obras. As fotos precisam entrar comprimidas e em tamanho adequado: uma galeria de obra com imagens pesadas trava justamente no celular de quem está avaliando a empresa no canteiro ou no carro.',
    },
    {
      type: 'heading',
      id: 'certificacoes',
      level: 2,
      text: 'Certificações, registros e responsáveis técnicos',
    },
    {
      type: 'paragraph',
      text: 'Certificações como o PBQP-H (Programa Brasileiro da Qualidade e Produtividade do Habitat) e a ISO 9001 são pedidas por alguns contratantes e programas habitacionais. Se a construtora tem uma delas, o site deve dizer qual é, o nível ou o escopo certificado e a validade. Um selo sem essas informações parece decoração.',
    },
    {
      type: 'paragraph',
      text: 'O mesmo vale para o registro da empresa no CREA e para os responsáveis técnicos das obras. Mostre só o que a empresa pode comprovar. Um contratante cuidadoso vai conferir, e uma certificação vencida ou inventada destrói a confiança que o resto do site construiu.',
    },
    {
      type: 'heading',
      id: 'etapas-da-obra',
      level: 2,
      text: 'Do contrato à assistência técnica',
    },
    {
      type: 'paragraph',
      text: 'Explicar as etapas reduz a ansiedade de quem vai contratar ou comprar. Para uma obra contratada, o site pode mostrar como funciona o orçamento, o que entra no contrato, como o cliente recebe os relatórios de andamento e o que acontece na entrega. Para quem vende unidades, as etapas vão da compra à entrega das chaves.',
    },
    {
      type: 'paragraph',
      text: 'A assistência técnica merece um caminho próprio. O cliente que precisa de um reparo quer saber onde pedir, quais informações enviar e qual é o prazo. Quando esse caminho está claro, ele não precisa ligar para o comercial, e a construtora mostra para os próximos clientes que continua presente depois da entrega.',
    },
    {
      type: 'heading',
      id: 'contatos-por-publico',
      level: 2,
      text: 'Um contato para cada público',
    },
    {
      type: 'list',
      items: [
        'Orçamento de obra: formulário ou WhatsApp com tipo de obra, cidade, área aproximada e prazo desejado.',
        'Parcerias: um canal para incorporadoras, proprietários de terreno e investidores.',
        'Cliente: acompanhamento de obra e assistência técnica.',
        'Fornecedores: cadastro de materiais e serviços.',
        'Trabalhe conosco: envio de currículo, longe do botão de orçamento.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Cada botão de WhatsApp pode abrir a conversa com uma mensagem pronta que identifica o tipo de pedido, como "Quero um orçamento para uma obra comercial". O comercial já sabe do que se trata, e a empresa consegue medir quantos pedidos de cada tipo o site gerou.',
    },
    {
      type: 'heading',
      id: 'exemplo-conviva',
      level: 2,
      text: 'Exemplo: o site da Conviva Engenharia',
    },
    {
      type: 'paragraph',
      text: 'A <a href="/portfolio/conviva-engenharia/">Conviva Engenharia</a> constrói e vende os próprios empreendimentos em Niterói. Desenvolvi o site, o blog e o CMS a partir do design e da copy da Agência Skyrocket.',
    },
    {
      type: 'paragraph',
      text: 'Em uma consulta ao site em 10/11/2026, a página inicial tinha uma seção "Fases da obra" que explicava cada etapa para o comprador: interesse de compra, contrato, andamento das obras, conclusão da obra, vistoria e entrega das chaves, e assistência técnica. Na mesma página estavam uma seção de resultados com lançamentos, unidades lançadas e área construída, os stands de atendimento com endereço e um link para cada empreendimento. O blog publica conteúdo sobre financiamento, tendências e valorização de imóveis.',
    },
    {
      type: 'paragraph',
      text: 'A seção de fases é o que mais diferencia o site. Em vez de parar na venda, ela mostra o que acontece até a entrega e depois dela, que é exatamente a dúvida de quem compra um imóvel na planta.',
    },
    {
      type: 'heading',
      id: 'construtora-e-incorporadora',
      level: 2,
      text: 'Quando a construtora também incorpora',
    },
    {
      type: 'paragraph',
      text: 'Muitas construtoras também lançam os próprios empreendimentos. Nesse caso, o site tem duas funções: provar a capacidade de execução para contratantes e parceiros, e vender unidades para compradores. As obras entregues servem às duas, mas cada empreendimento à venda precisa de uma página própria, com plantas, localização e contato do comercial. O guia de <a href="/insights/site-para-incorporadora-o-que-precisa-ter/">site para incorporadora</a> detalha essa parte.',
    },
    {
      type: 'heading',
      id: 'erros-comuns',
      level: 2,
      text: 'Erros comuns em sites de construtora',
    },
    {
      type: 'list',
      items: [
        'Galeria de fotos sem tipo de obra, local, escopo ou ano.',
        'Só renders, sem nenhuma foto de obra real.',
        'Selos de certificação sem nível, escopo ou validade.',
        'Um único formulário para orçamento, currículo e assistência técnica.',
        'Obras antigas removidas do site, levando junto o histórico de entregas.',
        'Fotos pesadas que deixam o portfólio lento no celular.',
      ],
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Cada obra precisa de uma página própria?',
          answer:
            'Não é obrigatório. Um bloco por obra com tipo, local, escopo, status e fotos já resolve. Páginas próprias ajudam quando a obra tem muito conteúdo ou quando a empresa quer ser encontrada pelo nome do projeto.',
        },
        {
          question: 'Posso mostrar obras que fiz como subcontratada?',
          answer:
            'Sim, desde que o site diga qual parte da obra a empresa executou e que haja autorização para citar o projeto e o cliente.',
        },
        {
          question: 'O site precisa mostrar certificações?',
          answer:
            'Só se a empresa tiver certificações válidas. Nesse caso, mostre qual é, o escopo ou nível e a validade.',
        },
        {
          question: 'Site de construtora precisa de blog?',
          answer:
            'Não é obrigatório. Ajuda quando a empresa quer aparecer em buscas sobre tipos de obra, financiamento ou bairros onde atua, e tem alguém para publicar com frequência.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Liste as obras que podem entrar no site e, para cada uma, o que você já tem: fotos reais, ano de entrega, área, escopo e autorização do cliente. Essa lista define o portfólio e mostra o que falta reunir antes de começar o projeto.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/site-para-construtora/',
          label: 'Site para construtora',
          text: 'Veja como funciona o serviço de site para construtora, com portfólio de obras e contato por tipo de pedido.',
        },
        {
          href: '/portfolio/conviva-engenharia/',
          label: 'Case: site da Conviva Engenharia',
          text: 'Veja o site de uma construtora que acompanha o comprador da compra à assistência técnica.',
        },
        {
          href: '/insights/site-para-incorporadora-o-que-precisa-ter/',
          label: 'Site para incorporadora',
          text: 'Veja o que muda quando a construtora também lança e vende os próprios empreendimentos.',
        },
      ],
    },
  ],
};

const escolherSiteBelemInsight: InsightPublishedPost = {
  title: 'Como escolher quem cria o site da sua empresa em Belém',
  excerpt:
    'O que conferir antes de contratar a criação de sites em Belém: projetos de empresas da região, forma de atendimento, Perfil da Empresa no Google e perguntas para a proposta.',
  description:
    'Guia para contratar a criação de sites em Belém: como avaliar projetos locais, atendimento remoto ou presencial, Perfil da Empresa no Google e o que perguntar antes de fechar.',
  category: 'Mercado',
  categorySlug: 'freelance',
  date: '10 nov. 2026',
  isoDate: '2026-11-10',
  readTime: '9 min',
  slug: 'como-escolher-quem-cria-site-em-belem',
  tags: ['Belém', 'SEO local', 'Contratação', 'Perfil da Empresa no Google'],
  published: true,
  heroImage: '/assets/insights/escolher-site-belem-post.webp',
  heroImageAlt:
    'Site da consultoria BNTS / Poliana Bentes aberto em um notebook e em um celular, com o título "Construindo o futuro do seu negócio".',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Para escolher quem cria o site da sua empresa em Belém, abra sites que a pessoa ou a agência já publicou para empresas da região, pergunte como o atendimento funciona, confirme quem vai cuidar do Perfil da Empresa no Google e peça uma proposta que diga o que entra no projeto. Estar na mesma cidade ajuda, mas não substitui nenhum desses pontos.',
    },
    {
      type: 'paragraph',
      text: 'Este guia trata do que muda quando a contratação é local. Para os critérios gerais de qualquer contratação, como escopo, contrato e autonomia sobre o domínio, veja <a href="/insights/como-escolher-desenvolvedor-web-freelancer/">como escolher um desenvolvedor web freelancer</a>.',
    },
    {
      type: 'table',
      caption: 'O que conferir antes de contratar a criação de um site em Belém.',
      columns: ['O que conferir', 'Como conferir'],
      rows: [
        ['Projetos de empresas da região', 'Abra os sites publicados no celular e procure cidade, endereço e telefone de contato.'],
        ['Participação no projeto', 'Pergunte se a pessoa fez design, texto, desenvolvimento ou tudo.'],
        ['Forma de atendimento', 'Pergunte como são as reuniões, por qual canal e com quem você vai falar.'],
        ['Perfil da Empresa no Google', 'Confirme se o perfil fica na conta da sua empresa e se o site e o perfil vão mostrar os mesmos dados.'],
        ['Informação local no site', 'Pergunte onde a cidade e a região de atendimento vão aparecer no site.'],
        ['Proposta por escrito', 'Peça páginas, prazos, revisões, suporte e o que fica fora do escopo.'],
      ],
    },
    {
      type: 'heading',
      id: 'projetos-da-regiao',
      level: 2,
      text: 'Comece pelos sites que já estão no ar',
    },
    {
      type: 'paragraph',
      text: 'Um print no portfólio mostra o layout, mas não mostra se o site funciona. Peça os endereços dos sites e abra cada um no celular. Veja se o menu funciona, se o botão de WhatsApp abre a conversa, se a página carrega rápido no 4G e se dá para descobrir onde a empresa fica e quem ela atende.',
    },
    {
      type: 'paragraph',
      text: 'Projetos de empresas de Belém e do Pará mostram que o profissional já precisou apresentar um negócio para o público daqui: cidade e bairros, telefone com DDD 91, endereço, região atendida. Não precisa ser do seu segmento. Uma clínica, uma consultoria e uma construtora têm problemas parecidos na hora de passar confiança.',
    },
    {
      type: 'heading',
      id: 'remoto-ou-presencial',
      level: 2,
      text: 'Atendimento remoto ou presencial',
    },
    {
      type: 'paragraph',
      text: 'A maior parte de um projeto de site acontece a distância: briefing, envio de textos e fotos, aprovação de layout e revisões. Videochamadas e WhatsApp resolvem essas etapas, e o histórico das conversas fica registrado. Uma reunião presencial ajuda em momentos específicos, como conhecer o espaço da empresa ou alinhar o projeto com vários sócios.',
    },
    {
      type: 'paragraph',
      text: 'O que importa é saber com quem você vai falar e em quanto tempo as mensagens são respondidas. Pergunte se quem atende é a mesma pessoa que desenvolve o site e o que acontece quando surge uma dúvida no meio do projeto. No meu caso, atendo de Belém com processo remoto, e as conversas acontecem pelo WhatsApp.',
    },
    {
      type: 'heading',
      id: 'perfil-da-empresa-no-google',
      level: 2,
      text: 'O site e o Perfil da Empresa no Google',
    },
    {
      type: 'paragraph',
      text: 'Quem procura um serviço em Belém costuma ver primeiro o mapa com perfis de empresas e só depois os sites. O Perfil da Empresa no Google e o site trabalham juntos: o perfil aparece no mapa, e o site explica os serviços para quem clica.',
    },
    {
      type: 'list',
      items: [
        'O perfil deve ficar na conta Google da sua empresa, não na conta de quem fez o site.',
        'Nome, endereço e telefone precisam ser iguais no site e no perfil.',
        'Se a empresa atende no local do cliente e não recebe clientes no próprio endereço, o perfil deve ocultar o endereço e mostrar a área de atendimento.',
        'O perfil deve ter o link do site, e o site pode mostrar o mapa ou o endereço quando houver atendimento presencial.',
        'Avaliações vêm de clientes reais. Ninguém consegue prometer uma posição no mapa.',
      ],
    },
    {
      type: 'heading',
      id: 'informacao-local-no-site',
      level: 2,
      text: 'Como o site deve falar de Belém',
    },
    {
      type: 'paragraph',
      text: 'Repetir "Belém" em todos os parágrafos não ajuda ninguém. O site precisa dizer onde a empresa fica, quais cidades ou bairros ela atende de verdade e como o cliente chega até ela. Se a empresa atende Belém, Ananindeua e Marituba, essa informação aparece uma vez, de forma clara, na página de serviços ou de contato.',
    },
    {
      type: 'paragraph',
      text: 'Desconfie de propostas que incluem dezenas de páginas iguais, uma para cada bairro, com o mesmo texto e só o nome trocado. Elas não ajudam o visitante, e o Google tende a tratá-las como conteúdo repetido.',
    },
    {
      type: 'heading',
      id: 'perguntas-antes-de-contratar',
      level: 2,
      text: 'Perguntas para fazer antes de contratar',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Quais sites de empresas de Belém ou do Pará você publicou, e o que fez em cada um?',
        'Quem vai atender o projeto e por qual canal?',
        'Dá para fazer uma reunião presencial se precisarmos?',
        'Você configura ou revisa o Perfil da Empresa no Google? Em qual conta ele fica?',
        'Onde a cidade e a região de atendimento vão aparecer no site?',
        'O domínio, a hospedagem e o analytics ficam no nome da minha empresa?',
        'O que acontece depois da publicação, se eu precisar de um ajuste?',
      ],
    },
    {
      type: 'heading',
      id: 'exemplo-poliana-bentes',
      level: 2,
      text: 'Exemplo: o site da consultoria Poliana Bentes',
    },
    {
      type: 'paragraph',
      text: 'A <a href="/portfolio/poliana-bentes/">BNTS / Poliana Bentes</a> é uma consultoria sediada em Belém que trabalha com relações institucionais e governamentais para empresas e indústrias no Pará. Desenvolvi o site, o blog e o CMS a partir do design e da copy da Parawara Design.',
    },
    {
      type: 'paragraph',
      text: 'Em uma consulta ao site em 10/11/2026, a apresentação dizia logo no início que a consultoria fica em Belém e atua em todo o território paraense. A página inicial também citava as associações das quais a BNTS faz parte, ABRIG e IBRAM, mostrava os clientes atendidos e trazia o botão "Agende uma consultoria". O menu tinha páginas de serviços, publicações, agenda, blog e contato. A cidade aparece uma vez, como contexto da empresa, e o restante da página fala do serviço.',
    },
    {
      type: 'heading',
      id: 'sinais-de-alerta',
      level: 2,
      text: 'Sinais de alerta',
    },
    {
      type: 'list',
      items: [
        'Promessa de "primeiro lugar no Google em Belém".',
        'Portfólio só com prints, sem endereço dos sites publicados.',
        'Perfil da Empresa no Google criado na conta do fornecedor.',
        'Oferta de avaliações compradas ou trocadas.',
        'Páginas por bairro com o mesmo texto e só o nome trocado.',
        'Proposta sem lista de páginas, prazo ou número de revisões.',
      ],
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Preciso contratar alguém de Belém para fazer meu site?',
          answer:
            'Não. O projeto pode ser feito a distância. Quem conhece a região tende a entender melhor o público local, mas o que decide são os projetos publicados, o atendimento e a proposta.',
        },
        {
          question: 'Ter um site ajuda a aparecer no mapa do Google?',
          answer:
            'O mapa mostra perfis do Perfil da Empresa no Google. Um site com os mesmos dados do perfil ajuda o Google a confirmar as informações da empresa, mas ninguém consegue garantir posição no mapa.',
        },
        {
          question: 'Minha empresa não tem endereço aberto ao público. Posso ter um Perfil da Empresa no Google?',
          answer:
            'Sim. Se a empresa atende no local do cliente e não recebe clientes no próprio endereço, o Google pede que o endereço fique oculto no perfil, que passa a mostrar só a área de atendimento.',
        },
        {
          question: 'Quanto custa criar um site em Belém?',
          answer:
            'Depende de páginas, conteúdo, funcionalidades e suporte, como em qualquer cidade. O guia de quanto custa um site profissional mostra faixas de preço por tipo de projeto.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Escolha dois ou três profissionais, envie as mesmas perguntas da lista acima e compare as respostas lado a lado. Abra os sites que cada um indicar antes da primeira reunião.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/criacao-de-sites-belem/',
          label: 'Criação de sites em Belém',
          text: 'Veja como funciona o meu serviço para empresas de Belém e região metropolitana.',
        },
        {
          href: '/portfolio/poliana-bentes/',
          label: 'Case: site da Poliana Bentes',
          text: 'Veja o site de uma consultoria de Belém com atuação em todo o Pará.',
        },
        {
          href: '/insights/quanto-custa-um-site-profissional/',
          label: 'Quanto custa um site profissional',
          text: 'Compare faixas de preço por tipo de projeto antes de pedir propostas.',
        },
      ],
    },
  ],
};

const siteIncorporadoraInsight: InsightPublishedPost = {
  title: 'Site para incorporadora: o que precisa ter para vender lançamentos',
  excerpt:
    'O que o comprador procura antes de visitar o decorado e como organizar plantas, localização, andamento de obra e contato do comercial em cada empreendimento.',
  description:
    'Veja o que um site para incorporadora precisa ter: página por empreendimento, plantas, localização, ficha técnica, andamento de obra e WhatsApp que identifica o lançamento.',
  category: 'Estrutura',
  categorySlug: 'desenvolvimento',
  date: '10 nov. 2026',
  isoDate: '2026-11-10',
  readTime: '10 min',
  slug: 'site-para-incorporadora-o-que-precisa-ter',
  tags: ['Incorporadora', 'Mercado imobiliário', 'Site institucional', 'WhatsApp'],
  published: true,
  heroImage: '/assets/insights/site-para-incorporadora-post.webp',
  heroImageAlt:
    'Site da Trésor Incorporações aberto em um notebook e em um celular, com a foto de um terraço e o título "Exclusividade & Sofisticação".',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'Um site para incorporadora precisa ter uma página para cada empreendimento, com conceito, localização, plantas, metragens, ficha técnica, andamento da obra e um contato que chegue ao comercial com o nome do lançamento. As páginas institucionais apresentam a incorporadora, o padrão dos projetos e os bairros onde ela atua. Uma imobiliária, que vende e aluga imóveis de terceiros, precisa de outra estrutura, descrita na página de <a href="/site-para-imobiliaria/">site para imobiliária</a>.',
    },
    {
      type: 'paragraph',
      text: 'O comprador de um imóvel na planta volta ao site várias vezes antes de visitar o decorado. Ele compara plantas, confere o endereço, mostra o projeto para a família e procura sinais de que a obra vai ser entregue. Se cada visita exige procurar informação em PDFs, posts antigos ou conversas de WhatsApp, o site está atrapalhando a venda.',
    },
    {
      type: 'table',
      caption:
        'O que o site de uma incorporadora precisa mostrar em cada empreendimento.',
      columns: ['Elemento', 'O que o comprador quer saber'],
      rows: [
        ['Conceito e status', 'Que projeto é esse e se ainda há unidades disponíveis.'],
        ['Localização', 'Endereço, bairro e o que existe por perto.'],
        ['Plantas e tipologias', 'Metragem, número de quartos, suítes e vagas de cada unidade.'],
        ['Perspectivas', 'Como ficam as áreas comuns e o interior do apartamento.'],
        ['Ficha técnica', 'Autor do projeto, responsável técnico, número de unidades e áreas.'],
        ['Andamento da obra', 'Em que etapa a construção está.'],
        ['Book ou material completo', 'Um arquivo para guardar e mostrar a outras pessoas.'],
        ['Contato identificado', 'Como falar com o comercial sem explicar de qual empreendimento está falando.'],
      ],
    },
    {
      type: 'heading',
      id: 'o-que-o-comprador-procura',
      level: 2,
      text: 'O que o comprador procura antes de visitar o decorado',
    },
    {
      type: 'paragraph',
      text: 'A visita ao decorado ou ao stand é o momento em que o corretor tem mais chance de fechar. Antes dela, o comprador usa o site para decidir se a visita vale o deslocamento. As dúvidas costumam ser práticas: o apartamento cabe na rotina da família, o bairro faz sentido, a incorporadora já entregou outros projetos e a obra está andando.',
    },
    {
      type: 'paragraph',
      text: 'Por isso, um site de incorporadora não pode se resumir a uma galeria de renders com um botão "fale conosco". As imagens criam desejo, mas são as informações concretas que levam o comprador até o comercial.',
    },
    {
      type: 'heading',
      id: 'uma-pagina-por-empreendimento',
      level: 2,
      text: 'Uma página para cada empreendimento',
    },
    {
      type: 'paragraph',
      text: 'Cada lançamento precisa de um endereço próprio no site, como /empreendimento/nome-do-projeto/. Essa página pode ser compartilhada pelo corretor, usada em anúncios, indexada pelo Google com o nome do empreendimento e atualizada durante toda a obra. Um carrossel na home não faz nada disso.',
    },
    {
      type: 'heading',
      id: 'conceito-localizacao',
      level: 3,
      text: 'Conceito, status e localização',
    },
    {
      type: 'paragraph',
      text: 'A primeira dobra da página diz o nome do empreendimento, o status (lançamento, em obras, disponível, entregue) e o bairro. Logo abaixo, o conceito em poucas frases e os números que o comprador compara: faixa de metragem, quartos, suítes e vagas. O endereço completo e um mapa ajudam quem quer saber quanto tempo leva até o trabalho ou a escola.',
    },
    {
      type: 'heading',
      id: 'plantas-perspectivas',
      level: 3,
      text: 'Plantas e perspectivas',
    },
    {
      type: 'paragraph',
      text: 'Separe as perspectivas (áreas comuns, sala, varanda) das plantas de cada tipologia. Plantas precisam abrir em tamanho legível no celular, com nome da tipologia e metragem. É a seção que o comprador mais revisita, e é a que mais sofre quando as imagens entram sem compressão: renders pesados deixam a página lenta justamente em quem está decidindo.',
    },
    {
      type: 'heading',
      id: 'ficha-tecnica-andamento',
      level: 3,
      text: 'Ficha técnica e andamento da obra',
    },
    {
      type: 'paragraph',
      text: 'A ficha técnica mostra endereço, autor do projeto, responsável técnico, número de unidades, área do terreno e área construída. São dados que o comprador raramente lê com atenção, mas que mostram que existe um projeto aprovado e pessoas responsáveis por ele.',
    },
    {
      type: 'paragraph',
      text: 'O andamento da obra responde à principal dúvida de quem compra na planta: a obra vai ser entregue? Um bloco com etapas (infraestrutura, estrutura, instalações, acabamento, fachada) e o percentual de cada uma resolve isso, desde que alguém da incorporadora atualize os números. Um andamento parado há meses passa a impressão contrária. Se ninguém vai atualizar, é melhor mostrar só o status e a data da última atualização.',
    },
    {
      type: 'heading',
      id: 'tabela-e-book',
      level: 3,
      text: 'Tabela de preços e book do empreendimento',
    },
    {
      type: 'paragraph',
      text: 'Publicar ou não a tabela é uma decisão comercial da incorporadora. Muitas preferem passar valores e condições na conversa com o corretor. Nesse caso, o site deve dizer como pedir a tabela e o que acontece depois do pedido, em vez de esconder o assunto. O book do empreendimento para download funciona bem como material para o comprador guardar e encaminhar.',
    },
    {
      type: 'heading',
      id: 'contato-com-o-comercial',
      level: 2,
      text: 'O contato que chega ao comercial com o nome do lançamento',
    },
    {
      type: 'paragraph',
      text: 'Na maioria das incorporadoras, a conversa de venda acontece no WhatsApp. O botão de cada página de empreendimento deve abrir a conversa com uma mensagem pronta, como "Olá! Vi o site e quero saber mais sobre o Residencial X". O corretor já sabe de qual projeto se trata, e a incorporadora consegue contar quantos contatos cada lançamento gerou.',
    },
    {
      type: 'list',
      items: [
        'Um botão de WhatsApp visível em cada página de empreendimento, inclusive no celular.',
        'Mensagem pré-preenchida com o nome do empreendimento.',
        'Número do comercial responsável por aquele lançamento, quando a equipe é dividida por projeto.',
        'Um cadastro opcional para quem quer receber novos lançamentos por e-mail.',
        'Evento de clique no WhatsApp registrado no analytics, separado por empreendimento.',
      ],
    },
    {
      type: 'heading',
      id: 'paginas-institucionais',
      level: 2,
      text: 'As páginas institucionais da incorporadora',
    },
    {
      type: 'paragraph',
      text: 'O comprador também avalia quem está construindo. A página institucional conta a história da incorporadora, o padrão dos projetos, os bairros onde atua e o grupo ou as empresas parceiras, quando existem. Empreendimentos entregues, com fotos reais e data de entrega, são a prova mais forte que a incorporadora pode mostrar. Quando a mesma empresa também constrói, o <a href="/insights/site-de-construtora-como-mostrar-obras/">guia de site de construtora</a> mostra como apresentar as obras executadas.',
    },
    {
      type: 'paragraph',
      text: 'A estrutura mínima costuma ser: início, sobre a incorporadora, lista de empreendimentos com filtro por status, uma página por empreendimento e contato com endereço, telefone e horário de atendimento.',
    },
    {
      type: 'heading',
      id: 'exemplos-do-portfolio',
      level: 2,
      text: 'Exemplos do portfólio: Trésor, Conviva e Tymber',
    },
    {
      type: 'paragraph',
      text: 'A <a href="/portfolio/tresor-incorporacoes/">Trésor Incorporações</a> é uma incorporadora de alto padrão de Niterói, e o site dela foi um projeto em que fiz o desenvolvimento e as animações. O menu tem só quatro itens: início, a Trésor, empreendimentos e contato, com atalhos para Instagram, YouTube e WhatsApp.',
    },
    {
      type: 'paragraph',
      text: 'Em uma consulta ao site em 10/11/2026, a página do empreendimento Trésor Dior reunia status, faixa de metragem, quartos, suítes e vagas, andamento da obra por etapa, perspectivas e plantas separadas por tipologia, ficha técnica com responsáveis e áreas, book para download e contato pelo WhatsApp. A lista de empreendimentos tem filtro por status, e o rodapé traz endereço, telefone, horário de atendimento e um cadastro para receber lançamentos.',
    },
    {
      type: 'paragraph',
      text: 'A <a href="/portfolio/conviva-engenharia/">Conviva Engenharia</a>, do mesmo grupo da Trésor, constrói e vende os próprios empreendimentos em Niterói. Desenvolvi o site a partir do design e da copy da Agência Skyrocket. Em 10/11/2026, o menu listava nove empreendimentos, e a página inicial destacava seis deles, a maioria com tipologias e distância até a praia. O site também tem páginas de stands, blog e portal do cliente, e acompanha o comprador depois da compra, com andamento da obra, entrega e assistência técnica.',
    },
    {
      type: 'paragraph',
      text: 'A <a href="/portfolio/tymber/">Tymber</a> mostra outro lado do mesmo problema. Ela lança empreendimentos construídos com madeira engenheirada, então o site precisa explicar o sistema construtivo para quem compra antes de apresentar os projetos. Quando o diferencial da incorporadora é técnico, a explicação ganha uma seção própria. O texto sobre <a href="/insights/clt-e-mlc-madeira-engenheirada/">CLT e MLC</a> mostra o que esse comprador costuma perguntar sobre madeira engenheirada.',
    },
    {
      type: 'heading',
      id: 'site-ou-landing-page',
      level: 2,
      text: 'Site, landing page ou os dois?',
    },
    {
      type: 'paragraph',
      text: 'O site da incorporadora é permanente: guarda todos os empreendimentos, a história da marca e o histórico de entregas. Uma <a href="/landing-page/">landing page</a> serve a uma campanha de lançamento específica, com uma única oferta e um único botão. Muitas incorporadoras usam os dois: a landing page recebe o tráfego pago do lançamento, e a página do empreendimento no site continua disponível durante e depois da obra.',
    },
    {
      type: 'heading',
      id: 'seo-para-incorporadora',
      level: 2,
      text: 'SEO para site de incorporadora',
    },
    {
      type: 'paragraph',
      text: 'Muita gente pesquisa pelo nome do empreendimento depois de ver um anúncio, uma placa ou um post. Se a página do empreendimento tem o nome e o bairro no title e no título principal, ela tem chance de aparecer nessa busca, em vez de um portal imobiliário ou de um anúncio de revenda.',
    },
    {
      type: 'list',
      items: [
        'Title e H1 com o nome do empreendimento e o bairro.',
        'Texto de verdade na página, não só imagens com texto dentro.',
        'Imagens comprimidas, com dimensões definidas e texto alternativo descritivo.',
        'Uma URL estável por empreendimento, mantida depois da entrega.',
        'Links da página institucional e da lista de empreendimentos para cada projeto.',
      ],
    },
    {
      type: 'heading',
      id: 'erros-comuns',
      level: 2,
      text: 'Erros comuns em sites de incorporadora',
    },
    {
      type: 'list',
      items: [
        'Todos os empreendimentos em uma única página, sem endereço próprio para cada um.',
        'Plantas ilegíveis no celular ou disponíveis só dentro de um PDF.',
        'Andamento de obra desatualizado.',
        'Um WhatsApp genérico que obriga o comprador a explicar de qual lançamento está falando.',
        'Renders sem compressão que deixam a página lenta no 4G.',
        'Empreendimentos entregues removidos do site, levando junto a prova de entrega.',
      ],
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes',
      level: 2,
      text: 'Perguntas frequentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Cada empreendimento precisa de uma página própria?',
          answer:
            'Sim. Uma página por empreendimento pode ser compartilhada pelo corretor, usada em anúncios, encontrada pelo nome no Google e atualizada durante a obra.',
        },
        {
          question: 'A incorporadora precisa publicar a tabela de preços no site?',
          answer:
            'Não. É uma decisão comercial. Se a tabela não for publicada, o site deve explicar como pedi-la e levar o comprador ao contato com o comercial.',
        },
        {
          question: 'Como saber qual empreendimento gerou cada contato?',
          answer:
            'Use um botão de WhatsApp por empreendimento, com mensagem pré-preenchida com o nome do projeto, e registre o clique no analytics com essa informação.',
        },
        {
          question: 'Site de incorporadora precisa de blog?',
          answer:
            'Não é obrigatório. Ajuda quando a incorporadora quer aparecer em buscas sobre bairros, tipos de imóvel ou sistema construtivo, e tem alguém para publicar com frequência.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Comece listando os empreendimentos e, para cada um, quais informações já existem: plantas, perspectivas, ficha técnica, book e status da obra. Essa lista define as páginas do site e mostra o que falta pedir ao time de projeto ou de marketing.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/site-para-incorporadora/',
          label: 'Site para incorporadora',
          text: 'Veja como funciona o serviço de site para incorporadora, com uma página por empreendimento e contato identificado.',
        },
        {
          href: '/portfolio/tresor-incorporacoes/',
          label: 'Case: site da Trésor Incorporações',
          text: 'Veja o site de uma incorporadora de alto padrão, com marca, empreendimentos e contato na mesma navegação.',
        },
        {
          href: '/insights/landing-page-ou-site-institucional/',
          label: 'Landing page ou site institucional',
          text: 'Entenda quando usar uma landing page de lançamento e quando o site institucional resolve.',
        },
      ],
    },
  ],
};

const performanceConversaoInsight: InsightPublishedPost = {
  title: 'Por que a performance do site afeta a conversão?',
  excerpt:
    'Entenda como velocidade, estabilidade e resposta aos cliques influenciam confiança, SEO e geração de contatos, especialmente no celular.',
  description:
    'Descubra por que a performance do site afeta a conversão e o SEO. Veja como LCP, INP, CLS, peso da página, scripts, imagens, hospedagem e formulários afetam o caminho até o contato.',
  category: 'SEO',
  categorySlug: 'seo',
  date: '30 jul. 2026',
  isoDate: '2026-07-30',
  readTime: '11 min',
  slug: 'por-que-performance-site-afeta-conversao',
  tags: ['Performance', 'Conversão', 'SEO', 'Core Web Vitals', 'Mobile'],
  published: true,
  heroImage: '/assets/site-institucional-hero.webp',
  heroImageAlt:
    'Site da Urbem apresentado em notebook e celular, com a mesma identidade e conteúdo adaptados a cada tela.',
  author: {
    name: 'Luan Alves',
    role: 'Desenvolvedor web freelancer',
    bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
  },
  content: [
    {
      type: 'paragraph',
      text: 'A performance do site afeta a conversão porque cada espera, travamento ou salto visual acontece antes de o visitante conseguir entender a oferta e agir. Uma página rápida, estável e responsiva reduz atrito; uma página lenta faz a pessoa desistir, desconfiar ou adiar o contato.',
    },
    {
      type: 'paragraph',
      text: 'Isso vale para e-commerce, mas também para um site institucional, uma landing page ou um blog profissional. Se o objetivo é receber uma mensagem no WhatsApp, um formulário ou um pedido de orçamento, performance é parte do caminho até essa ação, e não um detalhe separado do marketing.',
    },
    {
      type: 'table',
      caption: 'Como problemas de performance aparecem no funil de conversão.',
      columns: ['Problema percebido', 'O que o visitante sente', 'Risco para o negócio'],
      rows: [
        ['Primeiro carregamento lento', 'A página parece não responder', 'Abandono antes da proposta aparecer'],
        ['Imagem ou texto demora a aparecer', 'A primeira impressão fica incompleta', 'Menos confiança e atenção'],
        ['Layout pula durante o carregamento', 'A navegação parece instável', 'Clique errado ou perda de foco'],
        ['Botão demora para responder', 'A ação parece quebrada', 'Menos formulários, compras ou mensagens'],
        ['Site pesa no celular', 'A experiência consome tempo e dados', 'Abandono em conexões móveis lentas'],
      ],
    },
    {
      type: 'heading',
      id: 'performance-nao-e-so-velocidade',
      level: 2,
      text: 'Performance não é só velocidade de carregamento',
    },
    {
      type: 'paragraph',
      text: 'Quando alguém diz que um site é rápido, normalmente está falando de mais de uma coisa: o conteúdo principal aparece cedo, os cliques respondem sem travar, a navegação continua fluida e os elementos não ficam pulando. Uma página pode abrir depressa e ainda assim falhar quando o visitante tenta interagir.',
    },
    {
      type: 'list',
      items: [
        'Carregamento: quanto tempo leva para o conteúdo principal ficar disponível.',
        'Resposta: quanto tempo o site demora para reagir a um toque ou clique.',
        'Estabilidade: se textos, imagens e botões mantêm a posição durante o carregamento.',
        'Resiliência: como a experiência se comporta em celulares, redes lentas e dispositivos menos potentes.',
      ],
    },
    {
      type: 'heading',
      id: 'performance-em-cada-etapa-do-funil',
      level: 2,
      text: 'A performance influencia cada etapa do funil',
    },
    {
      type: 'heading',
      id: 'descoberta-e-primeiro-carregamento',
      level: 3,
      text: 'Descoberta e primeiro carregamento',
    },
    {
      type: 'paragraph',
      text: 'Antes de converter, a pessoa precisa chegar e conseguir ver a página. Conteúdo pesado, scripts demais ou uma renderização dependente de JavaScript podem atrasar o primeiro contato. Isso também reduz o aproveitamento de campanhas, links compartilhados e visitas vindas do Google. Você paga ou trabalha para trazer alguém e perde essa pessoa antes de a mensagem aparecer.',
    },
    {
      type: 'heading',
      id: 'entendimento-e-confianca',
      level: 3,
      text: 'Entendimento e confiança',
    },
    {
      type: 'paragraph',
      text: 'O visitante usa sinais rápidos para decidir se vale continuar. Se o conteúdo aparece na ordem certa e os botões respondem ao toque, a pessoa continua lendo. Quando o site trava, pula ou demora para mostrar o botão de contato, o visitante tende a desconfiar da empresa.',
    },
    {
      type: 'heading',
      id: 'engajamento-e-navegacao',
      level: 3,
      text: 'Engajamento e navegação',
    },
    {
      type: 'paragraph',
      text: 'Depois de chegar, a pessoa precisa navegar entre serviços, cases, perguntas e contato. Links lentos, transições pesadas e formulários que não respondem interrompem o caminho até o contato. É por isso que vale observar não só a entrada na página, mas também os caminhos que levam até a conversão.',
    },
    {
      type: 'heading',
      id: 'acao-e-reengajamento',
      level: 3,
      text: 'Ação e reengajamento',
    },
    {
      type: 'paragraph',
      text: 'Um botão de WhatsApp, orçamento ou compra precisa estar visível, rotulado e pronto para responder quando a intenção aparece. Uma ação interrompida pode não ser repetida.',
    },
    {
      type: 'heading',
      id: 'as-metricas-que-ajudam-a-diagnosticar',
      level: 2,
      text: 'As métricas que ajudam a diagnosticar',
    },
    {
      type: 'paragraph',
      text: 'As Core Web Vitals ajudam a organizar o diagnóstico, mas não substituem o objetivo do negócio. LCP observa quando o conteúdo principal aparece, INP observa a resposta às interações e CLS observa a estabilidade visual. Junto delas, peso da página, tempo de resposta do servidor, erros de JavaScript e conclusão de formulários explicam melhor o que o visitante realmente vive.',
    },
    {
      type: 'table',
      caption: 'Métricas técnicas e perguntas de negócio para investigar.',
      columns: ['Métrica ou sinal', 'Pergunta prática'],
      rows: [
        ['LCP', 'A proposta principal aparece cedo o suficiente?'],
        ['INP', 'O botão ou formulário responde quando a pessoa tenta agir?'],
        ['CLS', 'A página fica estável ou o CTA muda de lugar?'],
        ['Peso e rede', 'A experiência continua aceitável no celular e em conexão limitada?'],
        ['Fluxo de conversão', 'Em qual etapa as pessoas abandonam antes do contato?'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Não transforme uma nota única em diagnóstico. Ferramentas de laboratório simulam condições; dados de usuários mostram o que acontece no mundo real. Use PageSpeed Insights ou Lighthouse para encontrar causas, Search Console para acompanhar sinais de experiência e Analytics para relacionar velocidade com páginas, eventos e conversões.',
    },
    {
      type: 'heading',
      id: 'o-que-mais-costuma-deixar-um-site-lento',
      level: 2,
      text: 'O que mais costuma deixar um site lento?',
    },
    {
      type: 'list',
      items: [
        'Imagens grandes ou entregues em formato inadequado.',
        'Vídeos e animações carregados antes de o conteúdo principal.',
        'Scripts de terceiros, widgets e pixels que não são usados.',
        'CSS e JavaScript que bloqueiam a leitura inicial.',
        'Fontes demais ou arquivos sem estratégia de carregamento.',
        'Hospedagem, cache ou CDN mal configurados para o público do site.',
        'Elementos sem dimensões reservadas, causando saltos no layout.',
        'Formulários e integrações que travam no momento da ação.',
      ],
    },
    {
      type: 'heading',
      id: 'como-priorizar-melhorias-de-performance',
      level: 2,
      text: 'Como priorizar melhorias de performance',
    },
    {
      type: 'paragraph',
      text: 'A ordem certa depende do diagnóstico, mas existe uma lógica segura: corrija primeiro o que aparece na primeira tela e impede a ação principal. Depois trate gargalos que se repetem em várias páginas. Só então invista em ajustes menores que não mudam o comportamento do visitante.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Defina a conversão principal: mensagem, formulário, ligação, agendamento ou compra.',
        'Meça a página de entrada em mobile e desktop.',
        'Identifique o maior bloqueio: imagem, script, servidor, fonte, layout ou integração.',
        'Otimize o conteúdo acima da dobra sem remover clareza ou prova de valor.',
        'Teste o fluxo completo até a conversão, não apenas a tela inicial.',
        'Compare os dados antes e depois para confirmar se a mudança ajudou.',
      ],
    },
    {
      type: 'heading',
      id: 'melhorias-praticas-que-costumam-ajudar',
      level: 2,
      text: 'Melhorias práticas que costumam ajudar',
    },
    {
      type: 'list',
      items: [
        'Comprimir imagens e escolher o formato adequado ao uso.',
        'Carregar imagens fora da primeira tela apenas quando necessário.',
        'Remover scripts, fontes e integrações sem função clara.',
        'Usar cache, compactação e uma infraestrutura compatível com o público.',
        'Reservar espaço para imagens, banners e fontes antes de eles aparecerem.',
        'Manter botões e formulários leves, acessíveis e fáceis de testar.',
        'Evitar adicionar animação só porque a tecnologia permite.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Performance não significa deixar o site sem personalidade. Um visual forte continua possível quando o projeto escolhe o que merece carregar primeiro e o que pode esperar.',
    },
    {
      type: 'heading',
      id: 'como-medir-o-impacto-na-conversao',
      level: 2,
      text: 'Como medir o impacto na conversão',
    },
    {
      type: 'paragraph',
      text: 'Antes de otimizar, registre a situação atual. Anote o tempo e as métricas da página principal, a taxa de conclusão do formulário ou o número de cliques no WhatsApp. Depois da mudança, compare o mesmo fluxo e um período semelhante. Se a performance melhora, mas o CTA continua confuso, o próximo gargalo pode ser mensagem, oferta ou confiança, e não mais velocidade.',
    },
    {
      type: 'list',
      items: [
        'Cliques no CTA principal.',
        'Início e conclusão de formulários.',
        'Tempo até a primeira interação importante.',
        'Abandono por página ou etapa do fluxo.',
        'Conversões por dispositivo e origem de tráfego.',
      ],
    },
    {
      type: 'heading',
      id: 'perguntas-frequentes-sobre-performance-e-conversao',
      level: 2,
      text: 'Perguntas frequentes sobre performance e conversão',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Um site rápido sempre converte mais?',
          answer:
            'Não. Performance remove atrito, mas oferta, copy, confiança, preço e clareza do CTA também influenciam a conversão. Um site rápido faz o visitante chegar a ver esses elementos.',
        },
        {
          question: 'Performance ajuda o site a aparecer no Google?',
          answer:
            'Ajuda a oferecer uma experiência melhor e participa dos sinais de experiência usados pelo Google, mas não é o único fator de ranqueamento. Conteúdo útil, relevância, arquitetura e autoridade continuam importantes.',
        },
        {
          question: 'Preciso refazer o site para melhorar a performance?',
          answer:
            'Nem sempre. Muitas melhorias começam com imagens, scripts, fontes, cache, layout e integrações. Uma análise identifica se a estrutura atual pode ser otimizada ou se o custo de continuar remendando já não compensa.',
        },
        {
          question: 'Qual é a melhor ferramenta para medir a velocidade?',
          answer:
            'Use mais de uma fonte. PageSpeed Insights e Lighthouse ajudam no diagnóstico técnico; dados reais de Analytics e Search Console mostram comportamento, páginas afetadas e resultados de negócio.',
        },
        {
          question: 'Por que devo priorizar o celular?',
          answer:
            'Porque a experiência mobile costuma ocorrer em telas menores, redes variáveis e dispositivos com menos recursos. Um site que só funciona bem em um computador rápido pode perder visitantes justamente no momento em que eles tentam entrar em contato.',
        },
      ],
    },
    {
      type: 'heading',
      id: 'proximo-passo',
      level: 2,
      text: 'Próximo passo',
    },
    {
      type: 'paragraph',
      text: 'Comece escolhendo uma página importante e uma conversão clara. Meça a experiência no celular, encontre o maior bloqueio e teste o caminho completo até o contato. Ligue cada ajuste a uma métrica, como cliques no WhatsApp ou formulários enviados.',
    },
    {
      type: 'links',
      items: [
        {
          href: '/criacao-de-sites/',
          label: 'Criação de sites',
          text: 'Veja como estruturo sites profissionais com base técnica, SEO e foco em conversão.',
        },
        {
          href: '/landing-page/',
          label: 'Landing page',
          text: 'Conheça uma estrutura enxuta para campanhas e ofertas que precisam carregar e converter com foco.',
        },
        {
          href: '/portfolio/urbem/',
          label: 'Case: site da Urbem',
          text: 'Veja um projeto institucional organizado para conteúdo técnico, leitura e crescimento orgânico.',
        },
        {
          href: '/insights/como-escolher-desenvolvedor-web-freelancer/',
          label: 'Como escolher um desenvolvedor web freelancer',
          text: 'Use o guia para comparar profissionais que possam cuidar da performance desde o planejamento.',
        },
        {
          href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20performance%20do%20site%20e%20quero%20entender%20como%20melhorar%20a%20convers%C3%A3o%20do%20meu%20projeto.',
          label: 'Falar no WhatsApp',
          text: 'Se o seu site está lento ou perdendo contatos, me envie o endereço e conversamos sobre o próximo diagnóstico.',
        },
      ],
    },
  ],
};

export const insights: InsightPost[] = [
  cltMlcInsight,
  wordpressSobMedidaInsight,
  siteConstrutoraInsight,
  escolherSiteBelemInsight,
  siteIncorporadoraInsight,
  performanceConversaoInsight,
  escolherFreelancerInsight,
  checklistInsight,
  siteInstitucionalInsight,
  quantoTempoInsight,
  {
    title:
      'Quanto custa um site profissional em 2026? Veja preços por tipo de projeto',
    excerpt:
      'Faixas de preço comuns em propostas do mercado para landing page, site institucional, blog, loja virtual e projetos sob medida.',
    description:
      'Veja quanto custa criar um site profissional em 2026, com faixas de preço comuns em propostas do mercado para landing page, site institucional, blog, loja virtual, manutenção, domínio e hospedagem.',
    category: 'Mercado',
    categorySlug: 'freelance',
    date: '05 jun. 2026',
    isoDate: '2026-06-05',
    readTime: '12 min',
    slug: 'quanto-custa-um-site-profissional',
    tags: ['Preço', 'Site profissional', 'Criação de sites', 'SEO'],
    featured: true,
    published: true,
    heroImage: '/assets/insights/quanto-custa-post.webp',
    heroImageAlt:
      'Mesa de trabalho com notebook representando planejamento de preço e estrutura de site profissional.',
    author: {
      name: 'Luan Alves',
      role: 'Desenvolvedor web freelancer',
      bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
    },
    content: [
      {
        type: 'paragraph',
        text: 'Nas propostas do mercado, um site profissional vai de menos de R$1.000 a mais de R$30.000, conforme o tipo de projeto, o nível de personalização, as funcionalidades, a tecnologia, o SEO e a manutenção.',
      },
      {
        type: 'paragraph',
        text: 'Em 2026, uma landing page simples costuma aparecer em propostas entre R$800 e R$2.500, e um site institucional entre R$2.000 e R$8.000. Projetos com blog, CMS, loja virtual ou funcionalidades sob medida custam mais.',
      },
      {
        type: 'table',
        caption:
          'Faixas de preço comuns em propostas de criação de site no Brasil em 2026. O valor de cada projeto depende do escopo.',
        columns: ['Tipo de site', 'Faixa de preço'],
        rows: [
          ['Landing page simples', 'R$800 a R$2.500'],
          ['Site one page', 'R$1.000 a R$3.000'],
          ['Site institucional', 'R$2.000 a R$8.000'],
          ['Blog profissional', 'R$2.500 a R$10.000'],
          ['Site com CMS', 'R$3.000 a R$12.000'],
          ['Loja virtual', 'R$5.000 a R$30.000+'],
          ['Projeto sob medida', 'R$10.000 a R$100.000+'],
        ],
      },
      {
        type: 'heading',
        id: 'quanto-custa-criar-um-site',
        level: 2,
        text: 'Quanto custa criar um site?',
      },
      {
        type: 'paragraph',
        text: 'O preço de um site varia porque a palavra "site" pode significar coisas muito diferentes. Uma página simples para validar presença digital não tem o mesmo escopo de um site institucional com várias páginas, blog, SEO técnico, integração com ferramentas e manutenção recorrente.',
      },
      {
        type: 'paragraph',
        text: 'Por isso, comparar apenas o preço final pode confundir. O mais importante é entender o que está incluso: estratégia, estrutura das páginas, design, desenvolvimento, performance, SEO, suporte, domínio, hospedagem e evolução depois do lançamento.',
      },
      {
        type: 'heading',
        id: 'o-que-influencia-no-preco',
        level: 2,
        text: 'O que mais influencia no preço de um site?',
      },
      {
        type: 'heading',
        id: 'tipo-de-site',
        level: 3,
        text: 'Tipo de site',
      },
      {
        type: 'paragraph',
        text: 'Landing page, site institucional, blog, loja virtual e projeto sob medida têm objetivos diferentes. Quanto mais páginas, regras, integrações e necessidades de gestão, maior tende a ser o valor.',
      },
      {
        type: 'heading',
        id: 'numero-de-paginas',
        level: 3,
        text: 'Número de páginas',
      },
      {
        type: 'paragraph',
        text: 'Uma página única custa menos que um site com home, sobre, serviços, portfólio, blog, contato e páginas específicas para cada oferta. Cada nova página exige estrutura, copy, layout, revisão e otimização.',
      },
      {
        type: 'heading',
        id: 'design-personalizado',
        level: 3,
        text: 'Design personalizado',
      },
      {
        type: 'paragraph',
        text: 'Adaptar um template custa menos que criar um layout exclusivo para a marca. Quanto mais o visual e a estrutura das páginas forem desenhados para o negócio, maior o investimento.',
      },
      {
        type: 'heading',
        id: 'funcionalidades',
        level: 3,
        text: 'Funcionalidades',
      },
      {
        type: 'paragraph',
        text: 'Formulário, WhatsApp, blog, CMS, área administrativa, integrações, pagamentos, automações e filtros mudam bastante o escopo. Funcionalidade simples pode ser rápida; funcionalidade crítica exige teste, segurança e manutenção.',
      },
      {
        type: 'heading',
        id: 'seo-e-performance',
        level: 3,
        text: 'SEO e performance',
      },
      {
        type: 'paragraph',
        text: 'SEO inicial inclui title, description, headings, estrutura semântica, URLs, sitemap, schema quando fizer sentido, performance e indexação. Performance envolve carregamento rápido, imagens otimizadas, responsividade e atenção a Core Web Vitals.',
      },
      {
        type: 'heading',
        id: 'manutencao',
        level: 3,
        text: 'Manutenção',
      },
      {
        type: 'paragraph',
        text: 'Domínio, hospedagem, atualizações, segurança, ajustes de conteúdo, correções e evolução entram na conta depois do lançamento. Um site barato que ninguém mantém pode sair caro quando começa a travar, ficar lento ou perder conversão.',
      },
      {
        type: 'heading',
        id: 'quanto-custa-cada-tipo-de-site',
        level: 2,
        text: 'Quanto custa cada tipo de site?',
      },
      {
        type: 'heading',
        id: 'quanto-custa-uma-landing-page',
        level: 3,
        text: 'Quanto custa uma landing page?',
      },
      {
        type: 'paragraph',
        text: 'Em propostas do mercado, uma landing page profissional costuma ficar entre R$800 e R$2.500 quando o objetivo é apresentar uma oferta, captar leads ou apoiar uma campanha de tráfego pago. Projetos com copy mais estratégica, seções personalizadas, testes e integrações podem passar disso.',
      },
      {
        type: 'heading',
        id: 'quanto-custa-um-site-institucional',
        level: 3,
        text: 'Quanto custa um site institucional?',
      },
      {
        type: 'paragraph',
        text: 'Um site institucional costuma aparecer em propostas entre R$2.000 e R$8.000. Ele é indicado para empresas que precisam apresentar serviços, mostrar portfólio, responder dúvidas e receber pedidos de orçamento.',
      },
      {
        type: 'heading',
        id: 'quanto-custa-um-blog-profissional',
        level: 3,
        text: 'Quanto custa um blog profissional?',
      },
      {
        type: 'paragraph',
        text: 'Um blog profissional costuma ficar entre R$2.500 e R$10.000 nas propostas do mercado. O custo sobe porque o blog precisa de estrutura editorial, páginas de artigo, categorias, SEO, performance, gestão de conteúdo e bom fluxo de publicação.',
      },
      {
        type: 'heading',
        id: 'quanto-custa-uma-loja-virtual',
        level: 3,
        text: 'Quanto custa uma loja virtual?',
      },
      {
        type: 'paragraph',
        text: 'Propostas de loja virtual costumam começar perto de R$5.000 e podem passar de R$30.000. Catálogo, estoque, frete, pagamento, segurança, recuperação de carrinho, emissão fiscal e integrações aumentam o escopo e o tempo de teste.',
      },
      {
        type: 'heading',
        id: 'quanto-custa-um-site-sob-medida',
        level: 3,
        text: 'Quanto custa um site sob medida?',
      },
      {
        type: 'paragraph',
        text: 'Propostas de site sob medida vão de R$10.000 a R$100.000 ou mais quando o projeto envolve funcionalidades específicas, sistemas internos, integrações complexas, múltiplos perfis de usuário ou uma experiência digital muito personalizada.',
      },
      {
        type: 'heading',
        id: 'wordpress-wix-freelancer-ou-agencia',
        level: 2,
        text: 'WordPress, Wix, freelancer ou agência: qual opção vale mais a pena?',
      },
      {
        type: 'paragraph',
        text: 'A melhor opção depende do objetivo, orçamento e nível de exigência técnica. Criadores de site ajudam a começar rápido, WordPress funciona bem para muitos blogs, freelancer tende a equilibrar personalização e custo, e agência faz sentido quando o projeto precisa de um time maior. Para comparar WordPress e site sob medida em edição, manutenção e custos, veja <a href="/insights/criacao-de-site-wordpress-ou-sob-medida/">WordPress ou sob medida</a>.',
      },
      {
        type: 'table',
        caption:
          'Comparação prática entre opções comuns para criar um site profissional.',
        columns: ['Opção', 'Melhor para', 'Limitação'],
        rows: [
          [
            'Criador de sites',
            'Começar barato e rápido',
            'Menos controle técnico e personalização',
          ],
          [
            'WordPress',
            'Blogs e sites com CMS',
            'Exige manutenção, plugins e cuidado técnico',
          ],
          [
            'Desenvolvedor freelancer',
            'Site profissional sob medida',
            'Custa mais que builder',
          ],
          ['Agência', 'Projetos maiores e times completos', 'Custo maior'],
        ],
      },
      {
        type: 'heading',
        id: 'por-que-o-mesmo-site-pode-ter-precos-diferentes',
        level: 2,
        text: 'Por que o mesmo site pode custar R$1.500 ou R$8.000?',
      },
      {
        type: 'paragraph',
        text: 'Dois orçamentos podem parecer parecidos na descrição e serem completamente diferentes na entrega. Um pode usar template pronto, não incluir SEO técnico, ter pouca revisão e não oferecer suporte. Outro pode incluir design exclusivo, SEO técnico, performance, versão mobile revisada, orientação de conteúdo e ajustes depois da publicação.',
      },
      {
        type: 'blockquote',
        text: 'Preço baixo vira problema quando a proposta não diz o que inclui em planejamento, SEO, performance e suporte.',
      },
      {
        type: 'heading',
        id: 'quanto-custa-manter-um-site',
        level: 2,
        text: 'Quanto custa manter um site?',
      },
      {
        type: 'paragraph',
        text: 'Depois da criação, existe o custo de manter o site funcionando. Em projetos simples, domínio e hospedagem podem ser suficientes. Em projetos profissionais, também entram manutenção técnica, melhorias de conteúdo, ajustes de SEO e evolução de páginas.',
      },
      {
        type: 'list',
        items: [
          'Domínio: pagamento anual pelo endereço do site.',
          'Hospedagem: servidor onde o site fica publicado.',
          'Certificado SSL: normalmente incluso em boas hospedagens, mas precisa estar ativo.',
          'Manutenção técnica: correções, atualizações e monitoramento.',
          'Atualizações de conteúdo: novas páginas, textos, imagens e artigos.',
          'Ajustes de SEO: melhorias de títulos, descrições, links internos e conteúdo.',
          'Ferramentas externas: e-mail, automação, analytics, CRM ou plugins pagos.',
        ],
      },
      {
        type: 'heading',
        id: 'vale-a-pena-criar-um-site-sozinho',
        level: 2,
        text: 'Vale a pena criar um site sozinho?',
      },
      {
        type: 'paragraph',
        text: 'Vale a pena criar sozinho quando o orçamento é muito limitado, o projeto é simples e você aceita abrir mão de personalização, performance e estratégia. Mas, se o site precisa aparecer no Google e gerar pedidos de orçamento, contratar um profissional tende a ser uma escolha mais segura.',
      },
      {
        type: 'heading',
        id: 'qual-site-minha-empresa-precisa',
        level: 2,
        text: 'Como saber qual site minha empresa precisa?',
      },
      {
        type: 'table',
        caption:
          'Matriz simples para escolher o tipo de site conforme o objetivo do negócio.',
        columns: ['Objetivo', 'Melhor opção'],
        rows: [
          ['Captar leads de campanha', 'Landing page'],
          ['Apresentar empresa e serviços', 'Site institucional'],
          ['Atrair tráfego orgânico', 'Blog profissional'],
          ['Vender produtos online', 'Loja virtual'],
          ['Validar presença digital rápida', 'One page'],
        ],
      },
      {
        type: 'heading',
        id: 'perguntas-frequentes',
        level: 2,
        text: 'Perguntas frequentes sobre preço de site',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'Quanto custa um site simples?',
            answer:
              'Em propostas do mercado, um site simples costuma ficar entre R$800 e R$3.000, dependendo do número de seções, design, conteúdo, formulário, WhatsApp e nível de acabamento.',
          },
          {
            question: 'Quanto custa um site profissional?',
            answer:
              'Em propostas do mercado, um site profissional institucional costuma ficar entre R$2.000 e R$8.000, podendo passar disso quando inclui CMS, blog, integrações ou funcionalidades sob medida.',
          },
          {
            question: 'Quanto custa uma landing page?',
            answer:
              'Em propostas do mercado, uma landing page profissional costuma ficar entre R$800 e R$2.500, mas pode custar mais quando envolve copy estratégica, design exclusivo, integrações e testes.',
          },
          {
            question: 'Quanto custa um site institucional?',
            answer:
              'Em propostas do mercado, um site institucional normalmente fica entre R$2.000 e R$8.000, conforme quantidade de páginas, complexidade visual, SEO, conteúdo e suporte incluso.',
          },
          {
            question: 'Quanto custa manter um site por mês?',
            answer:
              'A manutenção pode variar de poucas dezenas de reais por mês, em custos básicos de domínio e hospedagem, até planos recorrentes maiores com suporte, conteúdo, SEO e evolução técnica.',
          },
          {
            question: 'O domínio está incluso no preço do site?',
            answer:
              'Depende da proposta. Alguns profissionais incluem orientação ou configuração, mas o domínio geralmente é um custo anual separado e deve ficar no nome do cliente.',
          },
          {
            question: 'Hospedagem está inclusa?',
            answer:
              'Pode estar inclusa ou ser contratada separadamente. O importante é saber quem administra a hospedagem, qual suporte existe e se ela atende performance e segurança.',
          },
          {
            question: 'Quanto tempo demora para criar um site?',
            answer:
              'Uma landing page pode levar poucos dias ou semanas. Um site institucional costuma levar algumas semanas, dependendo de conteúdo, revisões, páginas e disponibilidade para aprovação.',
          },
          {
            question: 'Site barato vale a pena?',
            answer:
              'Vale quando o objetivo é simples e o orçamento é limitado. Não vale quando o site precisa ranquear no Google, carregar rápido no celular e gerar pedidos de orçamento.',
          },
          {
            question: 'É melhor Wix, WordPress ou site sob medida?',
            answer:
              'Wix pode servir para começar rápido, WordPress é forte para CMS e blogs, e site sob medida dá mais controle técnico, performance e personalização. A melhor escolha depende do objetivo e do orçamento.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'proximo-passo',
        level: 2,
        text: 'Próximo passo',
      },
      {
        type: 'paragraph',
        text: 'Antes de investir, defina o objetivo principal do site: captar leads, apresentar serviços, publicar conteúdo, vender produtos ou validar presença digital. A partir disso, fica muito mais fácil escolher uma estrutura proporcional ao momento da empresa.',
      },
      {
        type: 'links',
        items: [
          {
            href: '/criacao-de-sites/',
            label: 'Criação de sites',
            text: 'Veja como estruturo sites para empresas que querem receber pedidos de orçamento.',
          },
          {
            href: '/site-institucional/',
            label: 'Site institucional',
            text: 'Páginas de serviço, cases e FAQ para quem compara fornecedores antes de pedir orçamento.',
          },
          {
            href: '/landing-page/',
            label: 'Landing page',
            text: 'Entenda o formato ideal para campanhas, tráfego pago e geração de leads.',
          },
          {
            href: '/blog-profissional/',
            label: 'Blog profissional',
            text: 'Veja como estruturar um blog para atrair visitas do Google com artigos.',
          },
          {
            href: '/portfolio/conviva-engenharia/',
            label: 'Case: site da Conviva Engenharia',
            text: 'Conheça um projeto institucional organizado para apresentar marca, empreendimentos e diferenciais comerciais.',
          },
          {
            href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20quanto%20custa%20um%20site%20e%20quero%20entender%20qual%20estrutura%20faz%20sentido%20para%20meu%20projeto.',
            label: 'Falar no WhatsApp',
            text: 'Me conte sobre seu projeto e eu te digo qual estrutura faz mais sentido antes de você investir.',
          },
        ],
      },
    ],
  },
  {
    title: 'Site barato vs site profissional: qual a diferença?',
    excerpt:
      'Entenda o que realmente muda entre um site barato e um site profissional em estratégia, SEO, performance, conversão, suporte e custo-benefício.',
    description:
      'Compare site barato vs site profissional e veja o que muda em planejamento, design, conteúdo, SEO, performance, segurança, suporte e resultado antes de contratar.',
    category: 'Mercado',
    categorySlug: 'freelance',
    date: '05 jun. 2026',
    isoDate: '2026-06-05',
    readTime: '14 min',
    slug: 'site-barato-vs-site-profissional',
    tags: ['Site profissional', 'Custo-benefício', 'Criação de sites', 'Freelancer'],
    published: true,
    heroImage: '/assets/insights/barato-x-caro-post.webp',
    heroImageAlt:
      'Comparativo visual entre uma estrutura de site genérica e outra profissional em ambiente editorial escuro.',
    author: {
      name: 'Luan Alves',
      role: 'Desenvolvedor web freelancer',
      bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
    },
    content: [
      {
        type: 'paragraph',
        text: 'A diferença entre um site barato e um site profissional aparece no que vem incluso: briefing, páginas planejadas para o objetivo, SEO técnico, performance no celular e quem cuida do site depois da publicação.',
      },
      {
        type: 'paragraph',
        text: 'Site barato não é automaticamente um erro. Em alguns cenários ele pode fazer sentido. O problema começa quando a economia inicial vira custo depois, com um site lento, difícil de alterar ou que não gera contato.',
      },
      {
        type: 'table',
        caption:
          'Resumo prático das diferenças entre site barato e site profissional.',
        columns: ['Critério', 'Site barato', 'Site profissional'],
        rows: [
          [
            'Estratégia',
            'Pouco ou nenhum planejamento',
            'Estrutura pensada para objetivo de negócio',
          ],
          [
            'Design',
            'Template genérico ou adaptação rápida',
            'Visual alinhado à marca e à ordem de leitura do visitante',
          ],
          [
            'Conteúdo',
            'Texto genérico e pouco orientado à conversão',
            'Mensagem clara, escaneável e comercial',
          ],
          [
            'SEO',
            'Base limitada ou inexistente',
            'Estrutura pronta para indexação e crescimento',
          ],
          [
            'Performance',
            'Pode carregar devagar, principalmente no celular',
            'Código e imagens otimizados',
          ],
          [
            'Conversão',
            'Contato solto no fim da página',
            'CTAs e provas, como cases e depoimentos, ao longo da página',
          ],
          [
            'Suporte',
            'Entrega sem acompanhamento',
            'Etapas de revisão e suporte pós-publicação definidos na proposta',
          ],
          [
            'Resultado',
            'Presença mínima',
            'Mais chance de gerar contato',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'qual-e-a-diferenca-entre-site-barato-e-site-profissional',
        level: 2,
        text: 'Qual é a diferença entre site barato e site profissional?',
      },
      {
        type: 'paragraph',
        text: 'A diferença está no processo. Site barato prioriza custo e prazo de publicação. Site profissional parte do objetivo comercial e inclui planejamento, SEO técnico e testes.',
      },
      {
        type: 'blockquote',
        text: 'Compare o que cada proposta inclui, não só o valor final.',
      },
      {
        type: 'heading',
        id: 'o-que-e-um-site-barato',
        level: 2,
        text: 'O que é um site barato?',
      },
      {
        type: 'paragraph',
        text: 'Um site barato normalmente é criado com foco em reduzir investimento inicial e publicar rápido. Isso pode significar template pronto, pouca personalização, SEO limitado, textos genéricos, menos revisão e pouco suporte depois da entrega.',
      },
      {
        type: 'list',
        items: [
          'Uso de modelo pronto ou adaptação simples.',
          'Poucas páginas e pouco diagnóstico do negócio.',
          'Layout parecido com muitos outros sites.',
          'Texto improvisado ou sem direcionamento comercial.',
          'Otimização limitada para Google e celular.',
          'Dificuldade maior para evoluir depois.',
        ],
      },
      {
        type: 'heading',
        id: 'o-que-e-um-site-profissional',
        level: 2,
        text: 'O que é um site profissional?',
      },
      {
        type: 'paragraph',
        text: 'Um site profissional é construído para representar bem a empresa, facilitar entendimento da oferta, carregar rápido, funcionar em qualquer tela, aparecer melhor no Google e guiar o visitante até o contato.',
      },
      {
        type: 'list',
        items: [
          'Briefing e planejamento antes de desenhar a página.',
          'Estrutura de navegação coerente com serviços e objeções.',
          'Design mais alinhado à marca e à leitura.',
          'SEO técnico inicial e performance melhor resolvida.',
          'CTAs e contato organizados para conversão.',
          'Testes antes da publicação, com revisão e suporte definidos na proposta.',
        ],
      },
      {
        type: 'heading',
        id: 'estrategia-template-ou-objetivo',
        level: 2,
        text: 'O projeto começa pelo template ou pelo objetivo?',
      },
      {
        type: 'paragraph',
        text: 'Site barato costuma começar pela pergunta "qual modelo você quer?". Site profissional começa por "o que seu site precisa fazer pelo negócio?". Essa pergunta define as páginas necessárias, a ordem da informação, onde ficam os CTAs e a profundidade do conteúdo.',
      },
      {
        type: 'heading',
        id: 'design-bonito-nao-e-o-mesmo-que-design-estrategico',
        level: 2,
        text: 'O que o design de um site profissional resolve',
      },
      {
        type: 'paragraph',
        text: 'Muitos sites baratos parecem aceitáveis à primeira vista, mas ainda passam sensação de improviso. Em projeto profissional, o design define a ordem da leitura: o que o visitante vê primeiro, onde está o serviço e onde fica o botão de contato.',
      },
      {
        type: 'heading',
        id: 'conteudo-texto-generico-ou-mensagem-que-vende-confianca',
        level: 2,
        text: 'Texto genérico ou mensagem que explica o negócio',
      },
      {
        type: 'paragraph',
        text: 'Site barato muitas vezes fala pouco sobre problema, solução, diferencial e próximo passo. Site profissional deixa claro o que a empresa faz, para quem faz, que provas apresenta e como iniciar a conversa. Isso ajuda quem lê e também ajuda o SEO.',
      },
      {
        type: 'list',
        items: [
          'Proposta de valor clara logo no início.',
          'Cada serviço explicado com o que inclui e para quem é.',
          'Diferenciais reais, cases, depoimentos e FAQ.',
          'Chamadas para ação depois de cada bloco importante.',
        ],
      },
      {
        type: 'heading',
        id: 'seo-site-barato-pode-existir-mas-nao-ser-encontrado',
        level: 2,
        text: 'Site barato pode existir e não ser encontrado no Google',
      },
      {
        type: 'paragraph',
        text: 'Título, meta description, headings, URLs, links internos, sitemap, alt text e base semântica organizada ajudam o Google a entender a página. Em site barato, isso costuma ficar incompleto ou ser tratado como opcional.',
      },
      {
        type: 'paragraph',
        text: 'Para ver quanto o SEO técnico pesa no orçamento, consulte o guia <a href="/insights/quanto-custa-um-site-profissional/">quanto custa um site profissional</a>.',
      },
      {
        type: 'heading',
        id: 'performance-segundos-de-lentidao-custam-oportunidades',
        level: 2,
        text: 'Por que site lento perde contato no celular',
      },
      {
        type: 'paragraph',
        text: 'Template inchado, plugins demais, imagens pesadas e scripts sem controle deixam o site lento, principalmente no celular. Site profissional tende a nascer com mais atenção a carregamento rápido, experiência mobile e estabilidade, especialmente para quem recebe tráfego no celular. Se a dúvida é entre um tema pronto e um projeto próprio, o texto sobre <a href="/insights/criacao-de-site-wordpress-ou-sob-medida/">WordPress ou site sob medida</a> compara os dois caminhos.',
      },
      {
        type: 'heading',
        id: 'conversao-site-profissional-guia-visitante-ate-o-contato',
        level: 2,
        text: 'Como o site profissional leva o visitante até o contato',
      },
      {
        type: 'paragraph',
        text: 'Um site barato pode ter só um formulário no rodapé. Um site profissional distribui o contato pela página: CTA na primeira dobra, botão depois dos serviços, prova social antes do contato, FAQ para tirar dúvidas e WhatsApp nos pontos em que a decisão acontece.',
      },
      {
        type: 'paragraph',
        text: 'Em campanha de tráfego pago, essa organização costuma ficar em uma <a href="/landing-page/">landing page</a> com uma única oferta.',
      },
      {
        type: 'heading',
        id: 'seguranca-e-manutencao-problema-costuma-aparecer-depois',
        level: 2,
        text: 'Problemas de segurança e manutenção costumam aparecer depois',
      },
      {
        type: 'paragraph',
        text: 'O risco de um site barato nem sempre aparece no primeiro dia. Ele costuma surgir depois, quando o formulário para de enviar, um plugin quebra, o SSL falha, a atualização fica sem responsável ou trocar um texto exige chamar alguém. Num projeto profissional, publicação, atualizações e responsável pela manutenção ficam definidos antes da entrega.',
      },
      {
        type: 'heading',
        id: 'custo-beneficio-barato-nem-sempre-e-mais-economico',
        level: 2,
        text: 'Por que site barato nem sempre sai mais econômico',
      },
      {
        type: 'paragraph',
        text: 'Um site barato pode custar menos na contratação, mas sair caro se não gerar contato, precisar ser refeito cedo ou não aceitar novas páginas. Por outro lado, um site profissional costuma exigir mais investimento porque embute mais planejamento, revisão e base técnica.',
      },
      {
        type: 'heading',
        id: 'quando-um-site-barato-pode-fazer-sentido',
        level: 2,
        text: 'Quando um site barato pode fazer sentido?',
      },
      {
        type: 'list',
        items: [
          'Projeto temporário ou campanha curta.',
          'Validação rápida de ideia.',
          'Orçamento muito limitado no começo.',
          'Presença digital mínima sem ambição imediata de SEO.',
          'Página simples enquanto uma estrutura maior ainda não é prioridade.',
        ],
      },
      {
        type: 'heading',
        id: 'quando-vale-investir-em-um-site-profissional',
        level: 2,
        text: 'Quando vale investir em um site profissional?',
      },
      {
        type: 'list',
        items: [
          'A empresa precisa transmitir mais confiança.',
          'O site vai apoiar vendas ou orçamentos.',
          'O público compara fornecedores antes de decidir.',
          'Existe interesse em aparecer melhor no Google.',
          'A marca precisa parecer mais madura no digital.',
          'O projeto precisa durar, evoluir e integrar conteúdo ou campanhas.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Para empresas com vários serviços para apresentar, o formato mais comum é o <a href="/site-institucional/">site institucional</a>.',
      },
      {
        type: 'heading',
        id: 'como-identificar-se-um-orcamento-de-site-esta-barato-demais',
        level: 2,
        text: 'Como identificar se um orçamento de site está barato demais?',
      },
      {
        type: 'list',
        items: [
          'Ninguém pergunta sobre seu negócio, público ou objetivo.',
          'Promessa de entrega muito rápida sem entender escopo.',
          'Nada é dito sobre SEO, performance ou celular.',
          'Processo, revisão e suporte ficam vagos.',
          'Não explicam o que está incluso em páginas e funcionalidades.',
          'Domínio, hospedagem, publicação e manutenção ficam indefinidos.',
          'Tudo é vendido como "site completo" sem detalhamento real.',
        ],
      },
      {
        type: 'heading',
        id: 'o-que-perguntar-antes-de-contratar-um-site',
        level: 2,
        text: 'O que perguntar antes de contratar um site?',
      },
      {
        type: 'list',
        items: [
          'O site será personalizado ou baseado em template?',
          'Quantas páginas estão inclusas?',
          'SEO básico entra no projeto?',
          'A versão mobile será revisada de verdade?',
          'Quem cuida de publicação, hospedagem e suporte?',
          'Formulário, WhatsApp e eventos de contato serão testados?',
          'O que acontece depois da entrega?',
        ],
      },
      {
        type: 'heading',
        id: 'perguntas-frequentes',
        level: 2,
        text: 'Perguntas frequentes sobre site barato e site profissional',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'Qual a diferença entre site barato e site profissional?',
            answer:
              'A diferença está no que vem incluso: planejamento, design, conteúdo, SEO, performance e suporte. O preço é só uma parte da comparação.',
          },
          {
            question: 'Site barato vale a pena?',
            answer:
              'Pode valer em projetos simples, temporários ou de validação rápida. Para empresas que precisam vender, parecer mais profissionais e aparecer no Google, o risco costuma ser maior.',
          },
          {
            question: 'Por que um site profissional custa mais?',
            answer:
              'Porque envolve mais diagnóstico, estrutura, copy, desenvolvimento, SEO inicial, responsividade, performance e testes, além do suporte definido na proposta.',
          },
          {
            question: 'Um site barato pode aparecer no Google?',
            answer:
              'Pode, mas normalmente tem menos base técnica e menos estrutura de conteúdo para competir bem em SEO. Isso reduz consistência no longo prazo.',
          },
          {
            question: 'Todo site profissional precisa ser feito do zero?',
            answer:
              'Não. Um site profissional pode partir de uma base pronta, desde que seja personalizado, rápido e adequado ao objetivo do projeto.',
          },
          {
            question: 'Como saber se estou contratando um bom site?',
            answer:
              'Analise portfólio, processo, o que está incluso, qualidade da comunicação, atenção a SEO, performance, mobile e suporte depois da entrega.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'proximo-passo',
        level: 2,
        text: 'Próximo passo',
      },
      {
        type: 'paragraph',
        text: 'Se você está comparando propostas, o melhor caminho é entender qual estrutura faz sentido para o momento do seu negócio. Assim você evita pagar por excesso e também evita cortar SEO, performance ou suporte que o projeto vai precisar.',
      },
      {
        type: 'links',
        items: [
          {
            href: '/criacao-de-sites/',
            label: 'Criação de sites',
            text: 'Veja como estruturo sites profissionais com base técnica, clareza comercial e foco em conversão.',
          },
          {
            href: '/site-institucional/',
            label: 'Site institucional',
            text: 'Páginas de serviço, cases e FAQ para quem compara fornecedores antes de pedir orçamento.',
          },
          {
            href: '/landing-page/',
            label: 'Landing page',
            text: 'Conheça a estrutura indicada para campanhas, ofertas específicas e geração de leads.',
          },
          {
            href: '/insights/quanto-custa-um-site-profissional/',
            label: 'Quanto custa um site profissional',
            text: 'Compare este artigo com o guia de preço para entender investimento e escopo sem misturar valor com estrutura.',
          },
          {
            href: '/portfolio/clinica-cdv/',
            label: 'Case: site da Clínica CDV',
            text: 'Veja como o site organiza especialidades, exames e canais de agendamento.',
          },
          {
            href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20site%20barato%20vs%20site%20profissional%20e%20quero%20entender%20qual%20estrutura%20faz%20mais%20sentido%20para%20meu%20projeto.',
            label: 'Falar no WhatsApp',
            text: 'Me conte sobre seu projeto e eu te ajudo a escolher uma estrutura que faça sentido para seu momento.',
          },
        ],
      },
    ],
  },
  {
    title: 'Landing page ou site institucional: qual escolher?',
    excerpt:
      'Entenda quando vale mais ter um site institucional, uma landing page ou os dois juntos, com base em objetivo, SEO, conversão e momento do negócio.',
    description:
      'Compare landing page e site institucional e veja qual formato escolher para sua empresa com base em presença digital, confiança, SEO, campanhas e conversão.',
    category: 'Mercado',
    categorySlug: 'freelance',
    date: '05 jun. 2026',
    isoDate: '2026-06-05',
    readTime: '14 min',
    slug: 'landing-page-ou-site-institucional',
    tags: ['Landing page', 'Site institucional', 'Criação de sites', 'Conversão'],
    published: true,
    heroImage: '/assets/insights/site-institucional-vs-landing-post.webp',
    heroImageAlt:
      'Comparação visual entre um site institucional e uma landing page em ambiente editorial escuro.',
    author: {
      name: 'Luan Alves',
      role: 'Desenvolvedor web freelancer',
      bio: 'Desenvolvo sites, blogs e landing pages com foco em performance, SEO técnico e conversão via WhatsApp.',
    },
    content: [
      {
        type: 'paragraph',
        text: 'Se sua empresa precisa apresentar a marca, explicar serviços, transmitir confiança e aparecer no Google, o site institucional costuma ser a melhor escolha. Se o objetivo é divulgar uma oferta específica, captar leads, vender um serviço ou rodar uma campanha, a landing page tende a ser mais eficiente.',
      },
      {
        type: 'paragraph',
        text: 'Landing page e site institucional resolvem problemas diferentes. Muitas empresas usam os dois: o site institucional para apresentar a empresa e os serviços, e landing pages para campanhas e ofertas específicas.',
      },
      {
        type: 'table',
        caption:
          'Resumo prático das diferenças entre site institucional e landing page.',
        columns: ['Critério', 'Site institucional', 'Landing page'],
        rows: [
          ['Objetivo', 'Apresentar a empresa', 'Gerar uma ação específica'],
          ['Estrutura', 'Várias páginas', 'Página única'],
          ['Conteúdo', 'Mais completo', 'Mais direto e persuasivo'],
          ['Melhor para', 'Credibilidade, SEO e presença digital', 'Campanhas, anúncios e conversão'],
          ['Prazo', 'Geralmente maior', 'Geralmente menor'],
          ['SEO', 'Mais forte no longo prazo', 'Pode ranquear, mas costuma apoiar campanha'],
          ['Conversão', 'Distribuída em várias páginas', 'Concentrada em uma única oferta'],
        ],
      },
      {
        type: 'heading',
        id: 'resposta-rapida-qual-e-melhor',
        level: 2,
        text: 'Qual é melhor, em resumo?',
      },
      {
        type: 'paragraph',
        text: 'O melhor formato depende do objetivo do projeto. Se sua empresa precisa aparecer no Google e explicar vários serviços, o site institucional normalmente vem primeiro. Se você quer divulgar uma campanha, testar uma oferta ou gerar leads com mais foco, a landing page tende a fazer mais sentido.',
      },
      {
        type: 'heading',
        id: 'o-que-e-um-site-institucional',
        level: 2,
        text: 'O que é um site institucional?',
      },
      {
        type: 'paragraph',
        text: 'O site institucional é a presença oficial da empresa na internet. Ele apresenta a empresa, seus serviços e o contato, e pode crescer com blog, cases e novas páginas para SEO.',
      },
      {
        type: 'list',
        items: [
          'Home para proposta de valor e visão geral.',
          'Páginas de serviços com explicação mais clara.',
          'Sobre, contato, prova de confiança e diferenciais.',
          'Possibilidade de blog, cases e expansão futura.',
        ],
      },
      {
        type: 'heading',
        id: 'quando-escolher-um-site-institucional',
        level: 2,
        text: 'Quando escolher um site institucional?',
      },
      {
        type: 'list',
        items: [
          'Quando a empresa precisa apresentar vários serviços.',
          'Quando o cliente compara fornecedores antes de pedir orçamento.',
          'Quando o site precisa sustentar SEO e presença digital.',
          'Quando o público precisa entender melhor a empresa antes de entrar em contato.',
          'Quando o projeto é pensado para crescer no longo prazo.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Se sua empresa precisa organizar serviços, cases e contato em um só lugar, o site institucional costuma ser a melhor base.',
      },
      {
        type: 'heading',
        id: 'o-que-e-uma-landing-page',
        level: 2,
        text: 'O que é uma landing page?',
      },
      {
        type: 'paragraph',
        text: 'A landing page é uma página criada com foco em uma única ação. Ela reduz distrações e conduz o visitante para uma conversão específica, como pedir orçamento, preencher formulário, agendar conversa, baixar material ou responder a uma campanha.',
      },
      {
        type: 'list',
        items: [
          'Promessa principal clara logo no início.',
          'Benefícios e oferta organizados em narrativa linear.',
          'Prova social, objeções, FAQ e CTA forte.',
          'Menos navegação paralela e menos dispersão.',
        ],
      },
      {
        type: 'heading',
        id: 'quando-escolher-uma-landing-page',
        level: 2,
        text: 'Quando escolher uma landing page?',
      },
      {
        type: 'list',
        items: [
          'Quando você tem uma campanha específica.',
          'Quando precisa captar leads com mais foco.',
          'Quando quer validar uma oferta ou serviço.',
          'Quando vai investir em tráfego pago.',
          'Quando quer uma página mais enxuta e orientada à conversão.',
        ],
      },
      {
        type: 'heading',
        id: 'objetivo-presenca-ou-conversao',
        level: 2,
        text: 'O objetivo é presença ou conversão?',
      },
      {
        type: 'paragraph',
        text: 'O site institucional explica quem é a empresa. A landing page ajuda a capturar uma ação específica com menos distração. Os dois podem coexistir sem conflito quando a estratégia está clara.',
      },
      {
        type: 'heading',
        id: 'estrutura-varias-paginas-ou-narrativa-linear',
        level: 2,
        text: 'Várias páginas ou uma narrativa linear?',
      },
      {
        type: 'paragraph',
        text: 'No site institucional, o visitante navega por diferentes páginas e caminhos. Na landing page, a leitura segue uma ordem única, de cima para baixo. Isso muda a forma como você organiza informação, CTAs, objeções e prova social.',
      },
      {
        type: 'heading',
        id: 'conteudo-explicacao-ampla-ou-oferta-especifica',
        level: 2,
        text: 'Explicação ampla ou oferta específica?',
      },
      {
        type: 'paragraph',
        text: 'O site institucional explica a empresa como um todo. A landing page aprofunda uma única oferta, campanha ou promessa. Se o visitante precisa entender sua empresa antes de confiar, o institucional tende a funcionar melhor. Se ele já veio por anúncio ou busca específica, a landing page pode converter melhor.',
      },
      {
        type: 'heading',
        id: 'seo-qual-ajuda-mais-no-longo-prazo',
        level: 2,
        text: 'Qual ajuda mais no SEO de longo prazo?',
      },
      {
        type: 'paragraph',
        text: 'O site institucional costuma ter vantagem para SEO de longo prazo porque acomoda páginas de serviço, estrutura semântica mais ampla, conteúdo e blog. Landing pages também podem ser otimizadas, mas normalmente funcionam melhor como apoio a campanhas e ofertas específicas.',
      },
      {
        type: 'heading',
        id: 'conversao-onde-o-foco-fica-mais-forte',
        level: 2,
        text: 'Qual formato concentra mais a conversão?',
      },
      {
        type: 'paragraph',
        text: 'A landing page tende a concentrar melhor a atenção em uma única ação. O site institucional converte de forma mais distribuída, em diferentes páginas e momentos da visita.',
      },
      {
        type: 'heading',
        id: 'prazo-e-investimento-como-isso-muda',
        level: 2,
        text: 'Como mudam prazo e investimento',
      },
      {
        type: 'paragraph',
        text: 'Em geral, o site institucional exige mais páginas, mais organização de conteúdo e mais planejamento. A landing page tende a ser mais rápida e enxuta, mas ainda precisa de planejamento, copy e testes para funcionar bem.',
      },
      {
        type: 'heading',
        id: 'site-institucional-ou-landing-page-qual-vem-primeiro',
        level: 2,
        text: 'Site institucional ou landing page, qual vem primeiro?',
      },
      {
        type: 'table',
        caption:
          'Cenários práticos para decidir qual formato costuma vir primeiro.',
        columns: ['Situação', 'Melhor escolha'],
        rows: [
          ['Empresa nova sem presença digital', 'Site institucional simples'],
          ['Campanha de tráfego pago', 'Landing page'],
          ['Serviço único com oferta clara', 'Landing page'],
          ['Empresa com vários serviços', 'Site institucional'],
          ['Estratégia de SEO', 'Site institucional + blog'],
          ['Validação rápida de mercado', 'Landing page'],
          ['Crescimento com anúncios e SEO', 'Os dois juntos'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Se a empresa ainda não tem presença profissional, o site institucional tende a ser a base mais segura. Se já existe uma presença mínima e a urgência é converter uma oferta ou campanha, a landing page pode vir primeiro.',
      },
      {
        type: 'heading',
        id: 'quando-usar-os-dois-juntos',
        level: 2,
        text: 'Quando usar os dois juntos?',
      },
      {
        type: 'paragraph',
        text: 'Essa costuma ser a estratégia mais completa. O site institucional reúne serviços, cases e contato, e pode crescer no Google com conteúdo. As landing pages atendem campanhas, anúncios e ofertas pontuais, cada uma com uma única ação. Incorporadoras costumam seguir esse modelo: uma página permanente por empreendimento no site e uma landing page para cada campanha de lançamento, como explico no guia de <a href="/insights/site-para-incorporadora-o-que-precisa-ter/">site para incorporadora</a>.',
      },
      {
        type: 'heading',
        id: 'erros-comuns-ao-escolher-entre-landing-page-e-site-institucional',
        level: 2,
        text: 'Erros comuns ao escolher entre landing page e site institucional',
      },
      {
        type: 'list',
        items: [
          'Criar landing page quando a empresa ainda não tem nenhuma presença online para o visitante conferir.',
          'Criar site institucional grande sem estratégia clara.',
          'Usar landing page sem oferta bem definida.',
          'Investir em tráfego sem página de conversão adequada.',
          'Esperar que uma landing page substitua toda a presença digital.',
          'Criar site institucional sem CTAs claros.',
          'Decidir só pelo preço, não pelo objetivo.',
        ],
      },
      {
        type: 'heading',
        id: 'como-decidir-em-5-perguntas',
        level: 2,
        text: 'Como decidir em 5 perguntas',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'O objetivo é apresentar a empresa ou vender uma oferta específica?',
          'Você precisa aparecer no Google ou captar leads com anúncios?',
          'O público precisa conhecer melhor sua empresa antes de entrar em contato?',
          'Você tem vários serviços ou apenas uma oferta principal?',
          'O projeto é de longo prazo ou uma campanha pontual?',
        ],
      },
      {
        type: 'paragraph',
        text: 'Se a maioria das respostas aponta para autoridade, serviços, presença e SEO, o site institucional tende a fazer mais sentido. Se aponta para campanha, oferta e conversão imediata, a landing page tende a ser a melhor escolha. Se aponta para os dois cenários, faz sentido ter os dois.',
      },
      {
        type: 'heading',
        id: 'perguntas-frequentes',
        level: 2,
        text: 'Perguntas frequentes sobre landing page e site institucional',
      },
      {
        type: 'faq',
        items: [
          {
            question: 'Qual a diferença entre landing page e site institucional?',
            answer:
              'A landing page é focada em uma ação específica. O site institucional apresenta a empresa de forma mais completa, com várias páginas para serviços, cases e contato.',
          },
          {
            question: 'Landing page substitui site institucional?',
            answer:
              'Em alguns cenários simples, pode funcionar temporariamente. Mas para empresas que precisam explicar vários serviços e aparecer no Google, o site institucional é mais completo.',
          },
          {
            question: 'Qual converte mais: landing page ou site institucional?',
            answer:
              'A landing page tende a converter melhor em campanhas específicas porque concentra a atenção em uma única ação. O site institucional converte de forma mais ampla, em diferentes páginas e momentos da visita.',
          },
          {
            question: 'Qual é melhor para SEO?',
            answer:
              'O site institucional costuma ser melhor para SEO de longo prazo, especialmente quando inclui páginas de serviço, estrutura semântica organizada e conteúdo estratégico.',
          },
          {
            question: 'Quando devo criar uma landing page?',
            answer:
              'Quando você tem uma campanha, oferta, lançamento, serviço específico ou precisa captar leads com foco em uma ação clara.',
          },
          {
            question: 'Quando devo criar um site institucional?',
            answer:
              'Quando sua empresa precisa apresentar vários serviços, mostrar cases e aparecer no Google.',
          },
          {
            question: 'Posso ter site institucional e landing pages?',
            answer:
              'Sim. O site institucional apresenta a empresa e os serviços, e cada landing page atende uma campanha ou oferta específica.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'proximo-passo',
        level: 2,
        text: 'Próximo passo',
      },
      {
        type: 'paragraph',
        text: 'Me diga o que a página precisa gerar (pedido de orçamento, agendamento ou lead de campanha) e eu indico se faz mais sentido um site institucional, uma landing page ou os dois.',
      },
      {
        type: 'links',
        items: [
          {
            href: '/criacao-de-sites/',
            label: 'Criação de sites',
            text: 'Veja como estruturo sites profissionais com foco em SEO, performance e conversão.',
          },
          {
            href: '/site-institucional/',
            label: 'Site institucional',
            text: 'Páginas de serviço, cases e FAQ para quem compara fornecedores antes de pedir orçamento.',
          },
          {
            href: '/landing-page/',
            label: 'Landing page',
            text: 'Entenda o formato ideal para campanhas, ofertas específicas e captação de leads.',
          },
          {
            href: '/insights/site-institucional-o-que-precisa-ter/',
            label: 'O que um site institucional precisa ter',
            text: 'Veja quais páginas e seções um site institucional precisa ter.',
          },
          {
            href: '/portfolio/poliana-bentes/',
            label: 'Case: site da Poliana Bentes',
            text: 'Veja um site de consultoria com base institucional, área editorial e gestão de conteúdo simples.',
          },
          {
            href: 'https://wa.me/5591982890565?text=Ol%C3%A1%2C%20Luan!%20Li%20o%20artigo%20sobre%20landing%20page%20ou%20site%20institucional%20e%20quero%20entender%20qual%20estrutura%20faz%20mais%20sentido%20para%20meu%20projeto.',
            label: 'Falar no WhatsApp',
            text: 'Me conte sobre seu projeto e eu te ajudo a decidir se faz mais sentido ter um site institucional, uma landing page ou os dois juntos.',
          },
        ],
      },
    ],
  },
];

export const publishedInsights = insights.filter(
  (post): post is InsightPublishedPost => post.published === true,
);

// Missing or unpublished selections fall back to broad project-planning questions.
export function getCuratedInsights(slugs: string[], limit = 2) {
  const fallbackSlugs = ['landing-page-ou-site-institucional', 'quanto-custa-um-site-profissional'];
  return [...new Set([...slugs, ...fallbackSlugs])]
    .map((slug) => publishedInsights.find((post) => post.slug === slug))
    .filter((post): post is InsightPublishedPost => Boolean(post))
    .slice(0, limit);
}

interface InsightContact {
  label: string;
  intent: string;
}

const insightContacts: Record<string, InsightContact> = {
  'clt-e-mlc-madeira-engenheirada': {
    label: 'Planejar o site de madeira engenheirada',
    intent: 'quero organizar as páginas de produtos e o contato para especificadores no site da minha empresa de madeira engenheirada',
  },
  'criacao-de-site-wordpress-ou-sob-medida': {
    label: 'Escolher como criar o site',
    intent: 'quero decidir como o site da minha empresa será criado, considerando edição de conteúdo, manutenção e custos',
  },
  'site-de-construtora-como-mostrar-obras': {
    label: 'Planejar o site da construtora',
    intent: 'quero organizar o portfólio de obras e os contatos de orçamento no site da minha construtora',
  },
  'como-escolher-quem-cria-site-em-belem': {
    label: 'Conversar sobre o site em Belém',
    intent: 'quero entender como funciona a criação do site da minha empresa em Belém e o que preciso preparar',
  },
  'site-para-incorporadora-o-que-precisa-ter': {
    label: 'Planejar o site da incorporadora',
    intent: 'quero organizar as páginas dos empreendimentos e o contato do comercial no site da minha incorporadora',
  },
  'checklist-lancamento-site-empresarial': {
    label: 'Conversar sobre o lançamento',
    intent: 'quero revisar o lançamento do meu site e alinhar os pontos que precisam ser conferidos antes de publicar',
  },
  'site-institucional-o-que-precisa-ter': {
    label: 'Planejar a estrutura do site',
    intent: 'quero organizar as páginas, os serviços e os caminhos de contato do site da minha empresa',
  },
  'quanto-tempo-leva-para-criar-um-site-profissional': {
    label: 'Planejar o prazo do projeto',
    intent: 'quero conversar sobre o objetivo do meu site e a data desejada para publicação, considerando materiais e aprovações',
  },
  'como-escolher-desenvolvedor-web-freelancer': {
    label: 'Conversar sobre a contratação',
    intent: 'quero conhecer seu processo e alinhar o escopo de um site para minha empresa',
  },
  'por-que-performance-site-afeta-conversao': {
    label: 'Conversar sobre performance',
    intent: 'quero entender como revisar carregamento, estabilidade e contato no celular no meu site',
  },
  'quanto-custa-um-site-profissional': {
    label: 'Alinhar escopo e investimento',
    intent: 'quero alinhar as páginas, funcionalidades e materiais do meu projeto para receber uma proposta',
  },
  'site-barato-vs-site-profissional': {
    label: 'Definir prioridades do projeto',
    intent: 'quero definir as prioridades e os limites do meu projeto de site antes de comparar propostas',
  },
  'landing-page-ou-site-institucional': {
    label: 'Escolher o formato do site',
    intent: 'quero decidir entre landing page e site institucional conforme a oferta e o objetivo da minha empresa',
  },
};

export function getInsightContact(post: Pick<InsightPost, 'slug' | 'title'>) {
  const contact = insightContacts[post.slug] ?? {
    label: 'Conversar sobre meu site',
    intent: 'quero alinhar o objetivo e a estrutura de um site para minha empresa',
  };
  return {
    label: contact.label,
    href: `https://wa.me/5591982890565?text=${encodeURIComponent(
      `Olá, Luan! Li o artigo "${post.title}" e ${contact.intent}.`,
    )}`,
  };
}

export const insightFilters: InsightFilter[] = [
  { label: 'Todos', value: 'all', current: true },
  ...Array.from(
    new Map(
      publishedInsights.map((post) => [
        post.categorySlug,
        {
          label: post.category,
          value: post.categorySlug,
        },
      ]),
    ).values(),
  ),
];

export const getInsightPath = (post: Pick<InsightPost, 'slug'>) =>
  `/insights/${post.slug}/`;

export const insightHeroPrompts: Record<string, string> = {
  'landing-page-ou-site-institucional':
    'Create a premium dark editorial blog hero image for an article comparing a landing page and an institutional website. Show a realistic web design workspace or split-scene contrast between a broader multi-page brand presence and a focused single-offer conversion page, without cheesy labels or text overlays. Use sharp architectural composition, dark surfaces, restrained gold accent lighting, believable shadows, high detail, clean negative space, and a polished but realistic studio feel. Emphasize decision-making, clarity, trust, SEO, and conversion rather than literal charts or marketing clichés. Wide 16:10 composition suitable for a website article hero. No text in the image, no logos, no watermark, no cluttered UI, no exaggerated neon.',
  'site-barato-vs-site-profissional':
    'Create a premium dark editorial blog hero image for an article comparing a cheap website versus a professional website. Show a realistic web design workspace or split-scene contrast between a generic, low-effort site setup and a more polished, strategic professional build, without using cheesy before/after labels. Use sharp architectural composition, dark surfaces, restrained gold accent lighting, believable shadows, high detail, clean negative space, and a polished but realistic studio feel. Emphasize contrast in structure, quality, and trust rather than literal money symbols. Wide 16:10 composition suitable for a website article hero. No text in the image, no logos, no watermark, no cluttered UI, no exaggerated neon.',
  'quanto-tempo-leva-para-criar-um-site-profissional':
    'Create a premium dark editorial blog hero image for an article about how long it takes to build a professional website. Show a realistic web design workspace or laptop setup with subtle project-planning cues such as notes, layout sketches, timeline marks, or progress indicators, but avoid literal clocks or cheesy deadline symbolism. Use sharp, architectural composition, dark surfaces, restrained gold accent lighting, believable cinematic shadows, high detail, clean negative space, and a polished but realistic studio feel. The image should feel strategic, technical, and trustworthy, not like generic stock photography. Wide 16:10 composition suitable for a website article hero. No text in the image, no logos, no watermark, no cluttered UI, no exaggerated neon.',
};

export const getInsightToc = (post: InsightPublishedPost) =>
  post.content
    .filter(
      (block): block is Extract<InsightArticleBlock, { type: 'heading' }> =>
        block.type === 'heading',
    )
    .map((heading) => ({
      id: heading.id,
      text: heading.text,
      level: heading.level,
    }));
