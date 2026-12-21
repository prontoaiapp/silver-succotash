'use client';
import Link from 'next/link';
import {useState} from 'react';
import {docs,norm} from '../lib/v4';
// The transport guide is an existing standalone page, listed alongside the legal documents.
const transportGuideSlug='padroes-de-transporte';
const catalog=docs.map(([group,items])=>({
  group,
  items:group==='ProntoAí Entregas e Fretes'
    ? [...items,[transportGuideSlug,'Padrões e condições de transporte'] as const]
    : items
}));
type Status={slug:string;version:string|null;date:string|null};
export default function Legal({statuses}:{statuses:Status[]}){const [q,setQ]=useState('');const [category,setCategory]=useState('');const filtered=catalog.filter(({group})=>!category||group===category).map(({group,items})=>({group,items:items.filter(([,t])=>norm(t+' '+group).includes(norm(q.trim())))})).filter(g=>g.items.length);const count=filtered.reduce((n,g)=>n+g.items.length,0);return <div className="legal legal-center"><div className="legalhero"><h1>Central Jurídica</h1><p>Encontre termos de uso, políticas e condições aplicáveis aos diferentes públicos e modalidades do ProntoAí.</p></div><div className="legal-filter"><label htmlFor="legal-q">Pesquisar documentos</label><div className="legal-search-row"><input className="search" id="legal-q" type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Ex.: privacidade, termos de uso, cancelamento"/>{q&&<button type="button" onClick={()=>setQ('')}>Limpar</button>}</div><div className="legal-chips" aria-label="Filtrar por categoria"><button aria-pressed={!category} onClick={()=>setCategory('')}>Todos</button>{docs.map(([g])=><button key={g} aria-pressed={category===g} onClick={()=>setCategory(g)}>{g}</button>)}</div></div><p className="muted" aria-live="polite">{count} {count===1?'documento':'documentos'}</p>{!count&&<div className="notice">Nenhum documento encontrado. Tente outro termo ou selecione todas as categorias.</div>}{filtered.map(g=><section className="legal-category" key={g.group}><h2>{g.group}</h2>{g.items.map(([s,t])=>{const status=statuses.find(x=>x.slug===s);return <Link className="doclink" key={s} href={s===transportGuideSlug?'/padroes-de-transporte':'/legal/'+s}><div><strong>{t}</strong>{s!==transportGuideSlug&&!status?.version&&<small>Documento indisponível</small>}</div><span aria-hidden="true">›</span></Link>})}</section>)}<section className="legal-contact"><h2>Precisa de orientação?</h2><p>Entre em contato pelos canais oficiais de atendimento.</p><a className="cta" href="mailto:suporte@prontoaiapp.com.br">Fale com o suporte ↗</a></section></div>}
