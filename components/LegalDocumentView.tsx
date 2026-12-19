import Link from 'next/link';
import type {ReactNode} from 'react';
import {displayDate, type PublishedVersion} from '../lib/legal-registry';

function InlineText({text}:{text:string}) {
  const parts=text.split(/(\[[^\]]+\]\((?:\/legal(?:\/[^)]+)?|\/padroes-de-transporte)\)|\*\*[^*]+\*\*)/g);
  return <>{parts.map((part,i)=>{
    const link=part.match(/^\[([^\]]+)\]\(((?:\/legal(?:\/[^)]+)?|\/padroes-de-transporte))\)$/);
    if(link)return <Link key={i} href={link[2]}>{link[1]}</Link>;
    if(part.startsWith('**')&&part.endsWith('**'))return <strong key={i}>{part.slice(2,-2)}</strong>;
    return <span key={i}>{part}</span>;
  })}</>
}
function Body({paragraphs}:{paragraphs:string[]}) {
  const blocks: ReactNode[]=[];
  for(let i=0;i<paragraphs.length;){
    const line=paragraphs[i];
    if(line.startsWith('|')){
      const rows:string[][]=[];
      const start=i;
      while(i<paragraphs.length&&paragraphs[i].startsWith('|')){
        const cells=paragraphs[i].trim().slice(1,-1).split('|').map(s=>s.trim());
        if(!cells.every(s=>/^:?-{3,}:?$/.test(s)))rows.push(cells);
        i++;
      }
      if(rows.length)blocks.push(<div key={start} style={{overflowX:'auto',margin:'1rem 0'}} tabIndex={0} aria-label="Tabela de condições"><table style={{borderCollapse:'collapse',width:'100%',minWidth:400,fontSize:'inherit'}}><thead><tr>{rows[0].map((cell,j)=><th key={j} scope="col" style={{padding:'0.65rem',border:'1px solid #d0d4d4',textAlign:'left'}}><InlineText text={cell}/></th>)}</tr></thead><tbody>{rows.slice(1).map((row,r)=><tr key={r}>{row.map((cell,j)=><td key={j} style={{padding:'0.65rem',border:'1px solid #d0d4d4',verticalAlign:'top'}}><InlineText text={cell}/></td>)}</tr>)}</tbody></table></div>);
    }else if(line.startsWith('- ')){
      const items:string[]=[];const start=i;
      while(i<paragraphs.length&&paragraphs[i].startsWith('- '))items.push(paragraphs[i++].slice(2));
      blocks.push(<ul key={start} style={{paddingLeft:'1.5rem',margin:'0.8rem 0'}}>{items.map((item,j)=><li key={j} style={{marginBottom:'0.4rem'}}><InlineText text={item}/></li>)}</ul>);
    }else{blocks.push(<p key={i}><InlineText text={line}/></p>);i++;}
  }
  return <>{blocks}</>;
}
function LegalSectionHighlight({sections}:{sections:PublishedVersion['sections']}) {
  // Only numeric section IDs enter these selectors; legal text is never interpolated in CSS.
  const activeLinks=sections.flatMap((s,i)=>s.heading?[
    `.legal-document:has(> #secao-${i+1}:target) > .legal-toc a[href="#secao-${i+1}"]`
  ]:[]).join(',\n');
  return <style>{`
    .legal-document > section[id^="secao-"] {
      position: relative;
      isolation: isolate;
      scroll-margin-top: 100px;
    }
    .legal-document > section[id^="secao-"]:target::before {
      content: "";
      position: absolute;
      inset: -8px -10px;
      z-index: -1;
      pointer-events: none;
      border-radius: 12px;
      background: #effbd6;
      background: color-mix(in srgb, var(--brand-green, #B6F000) 18%, white);
      box-shadow: inset 4px 0 0 var(--brand-green, #B6F000);
    }
    .legal-document > .legal-toc a {
      padding: 7px 10px;
      border-radius: 8px;
    }
    .legal-document > .legal-toc a:focus-visible {
      outline: 2px solid #648500;
      outline-offset: 2px;
    }
    ${activeLinks ? activeLinks + ` {
      color: #171917;
      background: #e1f8a6;
      background: color-mix(in srgb, var(--brand-green, #B6F000) 36%, white);
      box-shadow: inset 4px 0 0 var(--brand-green, #B6F000);
      font-weight: 700;
    }` : ''}
    @media (prefers-reduced-motion: reduce) {
      html:has(.legal-document) { scroll-behavior: auto; }
    }
    @media print {
      .legal-document > section[id^="secao-"]:target::before { display: none; }
    }
  `}</style>;
}
export default function LegalDocumentView({title,category,slug,version,history,archive=false}:{title:string;category:string;slug:string;version?:PublishedVersion;history:PublishedVersion[];archive?:boolean}){
  const headings=version?.sections.filter(s=>s.heading)??[];
  return <article className="legal-document"><Link className="legal-back" href="/legal">← Central Jurídica</Link><p className="eyebrow">{category}</p><h1>{title}</h1>{!version?<div className="notice"><h2>Documento indisponível</h2><p>Entre em contato com o suporte.</p></div>:<>
    <p className="muted">Data de atualização: {displayDate(version.publishedDate)}</p>
    {archive&&<p><Link href={'/legal/'+slug}>Consultar documento atual ↗</Link></p>}
    {version.pdfUrl&&<p><a className="cta" href={version.pdfUrl}>Consultar PDF ↗</a></p>}
    <LegalSectionHighlight sections={version.sections}/>
    {headings.length>3&&<nav className="legal-toc" aria-label="Índice do documento"><h2>Índice</h2>{version.sections.map((s,i)=>s.heading?<a key={i} href={'#secao-'+(i+1)}>{s.heading}</a>:null)}</nav>}
    {version.sections.map((s,i)=><section id={'secao-'+(i+1)} key={i}>{s.heading&&<h2>{s.heading}</h2>}<Body paragraphs={s.paragraphs}/></section>)}
    {history.length>1&&<section className="legal-history"><h2>Documentos anteriores</h2>{history.filter(v=>v.version!==version.version).map(v=><Link key={v.version} href={'/legal/'+slug+'/versoes/'+encodeURIComponent(v.version)}>{displayDate(v.effectiveDate)} ↗</Link>)}</section>}
  </> }<div className="legal-contact"><p>Dúvidas? <a href="mailto:suporte@prontoaiapp.com.br">suporte@prontoaiapp.com.br</a></p></div></article>
}
