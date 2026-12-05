import './globals.css';
import './portal.css';
import PortalNav from '../components/PortalNav';
import {Footer} from '../components/Portal';
import {site} from '../lib/portal';
export const metadata={metadataBase:new URL(site),title:{default:'ProntoAí | Serviços, entregas, fretes e empresas',template:'%s | ProntoAí'},description:'Conectamos clientes, profissionais e empresas em uma única plataforma.',robots:{index:false,follow:false},openGraph:{type:'website',locale:'pt_BR',siteName:'ProntoAí',images:[{url:'/hero-desktop.webp'}]}};
export default function RootLayout({children}){return <html lang="pt-BR"><body><PortalNav/><main id="conteudo">{children}</main><Footer/></body></html>}
