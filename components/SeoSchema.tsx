import {officialOrigin} from '../lib/launch';
type Props={path:string;name:string;description:string;features?:[string,string][];service?:boolean};
export default function SeoSchema({path,name,description,features,service=false}:Props){
 const url=officialOrigin+path;
 const org={'@id':officialOrigin+'/#organization'};
 const graph:Record<string,unknown>[]=[
 {'@type':'WebPage','@id':url+'#webpage',url,name,description,inLanguage:'pt-BR',isPartOf:{'@id':officialOrigin+'/#website'},publisher:org,breadcrumb:{'@id':url+'#breadcrumb'},...(service?{mainEntity:{'@id':url+'#service'}}:{})},
 {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'Início',item:officialOrigin+'/'},{'@type':'ListItem',position:2,name,item:url}]}
 ];
 if(service)graph.push({'@type':'Service','@id':url+'#service',name,description,url,provider:org,serviceType:name,...(features?.length?{hasOfferCatalog:{'@type':'OfferCatalog',name,itemListElement:features.map(([n,d])=>({'@type':'OfferCatalog',name:n,description:d}))}}:{})});
 const schema={'@context':'https://schema.org','@graph':graph};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>;
}
