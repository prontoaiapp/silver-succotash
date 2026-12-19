export type LegalDocument = readonly [slug: string, title: string];
export type LegalCategory = readonly [group: string, items: readonly LegalDocument[]];
export const docs: readonly LegalCategory[] = [
  [
    "ProntoAí — Geral",
    [
      [
        "termos-gerais-de-uso",
        "Termos Gerais de Uso"
      ],
      [
        "politica-de-privacidade",
        "Política de Privacidade"
      ],
      [
        "politica-de-cookies",
        "Política de Cookies"
      ],
      [
        "codigo-de-conduta-e-seguranca",
        "Código de Conduta da Comunidade"
      ],
      [
        "politica-de-seguranca-e-prevencao-a-fraudes",
        "Política de Segurança, Prevenção a Fraudes e Ocorrências"
      ],
      [
        "politica-de-pagamentos-e-repasses",
        "Política de Pagamentos, Retenção e Repasses"
      ],
      [
        "cancelamentos-e-reembolsos",
        "Política de Cancelamentos e Reembolsos"
      ],
      [
        "direitos-de-privacidade",
        "Central de Direitos de Privacidade"
      ]
    ]
  ],
  [
    "ProntoAí Serviços",
    [
      [
        "termos-de-uso-clientes",
        "Condições de Uso para Clientes"
      ],
      [
        "termos-de-uso-profissionais",
        "Condições de Uso para Profissionais Parceiros"
      ],
      [
        "politica-de-servicos",
        "Política de Serviços Profissionais"
      ],
      [
        "condicoes-de-garantia-operacional",
        "Política de Garantia Operacional de 48 Horas"
      ]
    ]
  ],
  [
    "ProntoAí Entregas e Fretes",
    [
      [
        "politica-de-entregas",
        "Política de Entregas"
      ],
      [
        "politica-de-fretes",
        "Política de Fretes"
      ],
      [
        "politica-de-transporte-e-mercadorias",
        "Política de Itens Proibidos e Condições de Transporte"
      ]
    ]
  ],
  [
    "ProntoAí Empresas",
    [
      [
        "termos-de-uso-empresas-e-comercios",
        "Condições da Parceria Empresarial Operation OPs"
      ],
      [
        "condicoes-de-uso-colaboradores",
        "Condições de Uso dos Colaboradores Vinculados"
      ],
      [
        "politica-de-produtos-restritos",
        "Política de Produtos Proibidos e Restritos para Comercialização"
      ]
    ]
  ]
];
export const groups:Record<string,[string,string][]> = {'Profissionais':[['Como ser profissional','/profissionais'],['Requisitos','/requisitos'],['Ganhos e repasses','/repasses'],['Pagamentos','/pagamentos'],['Segurança','/seguranca'],['Cidades','/cidades']], 'Clientes':[['Serviços','/servicos'],['Entregas','/entregas'],['Fretes','/fretes'],['ProntoAí Negocia','/negocia']], 'Entregas':[['Como funciona','/entregas'],['Entregas sob demanda','/empresas/entregas-sob-demanda'],['Seja entregador','/profissionais'],['Padrões e condições de transporte','/padroes-de-transporte']], 'Fretes':[['Como funciona','/fretes'],['Seja transportador','/profissionais'],['Padrões e condições de transporte','/padroes-de-transporte']], 'Empresas':[['Soluções empresariais','/empresas'],['Operation OPs — Gestão de equipes','/empresas/gestao-de-equipes'],['Entregas sob demanda','/empresas/entregas-sob-demanda'],['Comércio e vendas','/empresas/comercio-e-vendas']], 'Conteúdo':[['Quem somos','/sobre'],['Cidades','/cidades'],['Documentos jurídicos','/legal']], 'Ajuda':[['Central de Ajuda','/ajuda'],['Segurança e confiança','/seguranca'],['Pagamentos','/pagamentos']]};
export const info:Record<string,[string,string]> = {'/padroes-de-transporte':['Padrões e condições de transporte','Consulte peso, dimensões, acondicionamento e condições de coleta.'],'/servicos':['Serviços','Encontre profissionais para serviços e necessidades do dia a dia.'],'/entregas':['Entregas','Solicite o transporte de mercadorias entre endereços.'],'/fretes':['Fretes','Conheça as modalidades de transporte de cargas.'],'/empresas':['Conheça as soluções','Soluções para gestão de equipes, entregas e comércio.'],'/empresas/operation':['Operation OPs','Soluções para gestão de equipes, entregas e comércio.'],'/empresas/gestao-de-equipes':['Gestão de equipes','Organização de solicitações e equipes empresariais.'],'/empresas/entregas-sob-demanda':['Entregas sob demanda','Soluções de entrega para empresas e comércios.'],'/empresas/comercio-e-vendas':['Comércio e vendas','Conexão entre estabelecimentos comerciais e clientes.'],'/profissionais':['Seja um profissional','Conheça as oportunidades de prestação de serviços, entregas e fretes.'],'/requisitos':['Requisitos','Consulte as condições de cadastro e habilitação aplicáveis à sua atividade.'],'/repasses':['Ganhos e repasses','Informações sobre pagamentos e repasses serão disponibilizadas conforme as condições contratuais aprovadas.'],'/negocia':['ProntoAí Negocia','Conheça as possibilidades de negociação nas modalidades elegíveis.'],'/ajuda':['Central de Ajuda','Entre em contato pelo e-mail suporte@prontoaiapp.com.br.'],'/seguranca':['Segurança','Conheça orientações de segurança e os canais de atendimento.'],'/cidades':['Cidades','A disponibilidade das modalidades será informada pelos canais oficiais.'],'/sobre':['Quem somos','Conheça o ecossistema ProntoAí.'],'/pagamentos':['Pagamentos','Conheça as condições de pagamento.']};
export const searchEntries: [string,string][] = [...Object.entries(info).map(([href,[title]])=>[title,href] as [string,string]),['Início','/'],['Comece agora','/comecar'],['Baixe o app','/baixar-app'],['ProntoAí Cliente','/baixar-app/cliente'],['ProntoAí Profissional','/baixar-app/profissional'],['Cadastro Operation OPs','/cadastro-ops'],['Documentos jurídicos','/legal'],...docs.flatMap(([,items])=>items.map(([slug,title])=>[title,'/legal/'+slug] as [string,string]))];
export const norm=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export function actionFor(path:string):[string,string]{if(['/servicos','/entregas','/fretes'].includes(path))return ['Baixe o app','/baixar-app'];if(['/profissionais','/requisitos','/repasses'].includes(path))return ['Baixe o app Profissional','/baixar-app/profissional'];if(path==='/empresas/comercio-e-vendas')return ['Cadastre seu comércio','/cadastro-ops'];if(path.startsWith('/empresas'))return ['Cadastre sua empresa','/cadastro-ops'];return ['Comece agora','/comecar'];}
