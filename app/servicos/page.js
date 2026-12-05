import {Hero,Steps,Cards} from '../../components/Portal';
import {modules,business,companySignup} from '../../lib/portal';
const m=modules.find(m=>m.slug==='servicos');
export const metadata={title:m.name,description:m.description,alternates:{canonical:'/servicos'},openGraph:{images:[m.image]}};
export default function Page(){return <><Hero eyebrow={'ProntoAí '+m.name} title={m.title} description={m.description} image={m.image} href={m.slug==='empresas'?companySignup:'/comecar'} cta={m.slug==='empresas'?'Cadastre sua empresa':'Baixe o app'}/><Steps steps={m.steps}/>{m.slug==='empresas'&&<section className="p-wrap p-section"><h2>OPS Operation</h2><Cards items={business.map(b=>({...b,href:'/empresas/'+b.slug}))}/></section>}</>}
