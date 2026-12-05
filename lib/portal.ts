export const site = 'https://www.prontoaiapp.com.br';
export const modules = [
{slug:'servicos',name:'Serviços',image:'/servicos-card.webp',title:'Encontre ajuda para o que você precisa.',description:'Conecte-se a profissionais da sua região para serviços do dia a dia.',steps:['Descreva o serviço','Compare as propostas disponíveis','Contrate e acompanhe pelo aplicativo']},
{slug:'entregas',name:'Entregas',image:'/entregas-card.webp',title:'Sua entrega, do ponto de retirada ao destino.',description:'Solicite entregas pontuais e acompanhe o andamento pelo aplicativo.',steps:['Informe retirada e destino','Escolha a modalidade','Acompanhe a entrega']},
{slug:'fretes',name:'Fretes',image:'/fretes-card.webp',title:'O frete certo para sua necessidade.',description:'Encontre opções de transporte para cargas e pequenos fretes na sua região.',steps:['Informe origem, destino e carga','Escolha a modalidade disponível','Acompanhe a coleta e a entrega']},
{slug:'empresas',name:'Empresas',image:'/ops-card.webp',title:'Conecte sua empresa ao ProntoAí.',description:'Conheça o OPS Operation e suas soluções empresariais.',steps:['Conheça as soluções','Cadastre sua empresa','Aguarde a orientação de ativação']}
];
export const business = [
{slug:'entregas-sob-demanda',name:'Entregas sob demanda',description:'Solicite entregas para sua empresa independentemente de uma venda.'},
{slug:'gestao-de-equipes',name:'Gestão de serviços e equipes',description:'Organize solicitações de atendimento e acompanhe a execução pelas suas equipes.'},
{slug:'comercio-e-vendas',name:'Comércio e vendas com entrega',description:'Conecte seu comércio a clientes e organize as entregas das vendas.'}
];
export const companySignup = site + '/cadastro-comercio.html';
export const routes = [{name:'Início',href:'/'},...modules.map(m=>({name:m.name,href:'/'+m.slug})),{name:'OPS Operation',href:'/empresas/operation'},...business.map(m=>({name:m.name,href:'/empresas/'+m.slug})),{name:'Comece agora',href:'/comecar'},{name:'App Cliente',href:'/baixar-app/cliente'},{name:'App Profissional',href:'/baixar-app/profissional'},{name:'Central Jurídica',href:'/legal'}];
