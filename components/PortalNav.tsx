'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {routes,companySignup} from '../lib/portal';
export default function PortalNav(){
const path=usePathname();const [panel,setPanel]=useState<'menu'|'search'|null>(null);const [q,setQ]=useState('');const dialog=useRef<HTMLDialogElement>(null);const opener=useRef<HTMLButtonElement|null>(null);
useEffect(()=>{setPanel(null)},[path]);
useEffect(()=>{const d=dialog.current;if(panel && d&&!d.open)d.showModal();else if(!panel&&d?.open)d.close();},[panel]);
const isCompany=path.startsWith('/empresas')||path==='/ops';const isApp= ['/servicos','/entregas','/fretes'].includes(path);const isDownload=path.startsWith('/baixar-app');
const cta=isCompany?'Cadastre sua empresa':isApp?'Baixe o app':'Comece agora';
function open(p:'menu'|'search',e:React.MouseEvent<HTMLButtonElement>){opener.current=e.currentTarget;setQ('');setPanel(p)}
return <><a className="p-skip" href="#conteudo">Ir para o conteúdo</a><header className="p-header"><button aria-label="Pesquisar" onClick={e=>open('search',e)}>⌕ <span>Pesquisar</span></button><Link href="/" aria-label="ProntoAí, início"><img src="/logo-prontoai.webp" alt="ProntoAí"/></Link><button aria-label="Abrir menu" onClick={e=>open('menu',e)}>☰ <span>Menu</span></button></header><dialog ref={dialog} className="p-dialog" onClose={()=>{setPanel(null);opener.current?.focus()}}><div className="p-dialog-top"><h2>{panel==='search'?'Pesquisar no portal':'Explore o ProntoAí'}</h2><button onClick={()=>setPanel(null)} aria-label="Fechar">✕</button></div>{panel==='search'&&<input autoFocus aria-label="Buscar página" value={q} onChange={e=>setQ(e.target.value)} placeholder="O que você procura?"/>}<nav aria-label="Navegação principal">{routes.filter(r=>r.name.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,''))).map(r=><Link key={r.href} href={r.href} onClick={()=>setPanel(null)}>{r.name}<span>→</span></Link>)}</nav></dialog>{!isDownload&&!path.startsWith('/cadastro/')&&<a className="p-float" href={isCompany?companySignup:'/comecar'}>{cta} <span aria-hidden="true">→</span></a>}</>;
}
