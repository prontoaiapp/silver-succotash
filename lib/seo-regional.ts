export const regionalCities = ['Peruíbe', 'Itanhaém', 'Itariri'] as const;
export const regionalSeo = {
  "home": [
    "ProntoAí App | Serviços, entregas, fretes e empresas",
    "ProntoAí App conecta clientes, prestadores de serviços, entregadores, freteiros e empresas, com foco em Peruíbe, Itanhaém e Itariri."
  ],
  "servicos": [
    "Serviços — eletricistas, encanadores e profissionais",
    "Conheça eletricistas, encanadores, pintores e outros profissionais pelo ProntoAí Serviços, com foco regional em Peruíbe, Itanhaém e Itariri."
  ],
  "entregas": [
    "Motoboys e entregas avulsas",
    "Conheça o ProntoAí Entregas para documentos, encomendas e mercadorias com motoboys e entregadores em Peruíbe, Itanhaém e Itariri, conforme disponibilidade."
  ],
  "fretes": [
    "Freteiros, carretos e transporte de cargas",
    "Conheça opções de fretes, carretos, mudanças e transporte de cargas do ProntoAí, com foco em Peruíbe, Itanhaém e Itariri."
  ],
  "empresas": [
    "Empresas — gestão de equipes e entregas sob demanda",
    "Conheça as soluções OPS Operation para equipes, comércio e entregas sob demanda, com foco em Peruíbe, Itanhaém e Itariri."
  ],
  "profissionais": [
    "Profissionais — oportunidades em serviços, entregas e fretes",
    "Conheça oportunidades para prestadores, motoboys, entregadores e freteiros pelo ProntoAí em Peruíbe, Itanhaém e Itariri, conforme disponibilidade."
  ],
  "cidades": [
    "Cidades — Peruíbe, Itanhaém e Itariri",
    "Conheça a região inicial do ProntoAí no Litoral Sul de São Paulo e o planejamento de expansão de serviços, entregas e fretes."
  ]
} as const;
export function regionalMetadata(slug: Exclude<keyof typeof regionalSeo,'home'>) {
 const [title,description]=regionalSeo[slug];
 const url='/'+slug;
 return {title,description,alternates:{canonical:url},openGraph:{title:title+' | ProntoAí',description,url,siteName:'ProntoAí',locale:'pt_BR',type:'website' as const,images:[{url:'/fotografias/home-hero-desktop.webp',width:1600,height:1600}]}};
}
