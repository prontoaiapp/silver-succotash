import {docs} from './v4';
export type LegalSection={heading:string;paragraphs:string[]};
export type PublishedVersion={version:string;effectiveDate:string;publishedDate:string;sections:LegalSection[];pdfUrl?:string};
/** Populate only with final, approved public texts. No drafts or personal data in this repository. */
const releases:Record<string,PublishedVersion[]>={};
export const legalRegistry=docs.flatMap(([category,items])=>items.map(([slug,title])=>({slug,title,category})));
export function getVersions(slug:string){return [...(releases[slug]||[])].filter(v=>/^\d{4}-\d{2}-\d{2}$/.test(v.effectiveDate)&&/^\d{4}-\d{2}-\d{2}$/.test(v.publishedDate)).sort((a,b)=>b.effectiveDate.localeCompare(a.effectiveDate)||b.publishedDate.localeCompare(a.publishedDate))}
export function getCurrent(slug:string){const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return getVersions(slug).find(v=>v.effectiveDate<=today&&v.publishedDate<=today)}
export function displayDate(date:string){return date.split('-').reverse().join('/')}
