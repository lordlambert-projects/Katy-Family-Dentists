import {concernFilters,serviceSearchAliases,services} from '../data/content.js';

export function normalizeText(value=''){
  return String(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g,'')
    .replace(/&/g,' and ')
    .replace(/[^a-z0-9]+/g,' ')
    .replace(/\s+/g,' ')
    .trim();
}

function tokenForms(token){
  const forms=new Set([token]);
  if(token.length>4&&token.endsWith('ies'))forms.add(`${token.slice(0,-3)}y`);
  if(token.length>4&&token.endsWith('es'))forms.add(token.slice(0,-2));
  if(token.length>3&&token.endsWith('s'))forms.add(token.slice(0,-1));
  return [...forms];
}

const concernIndex=new Map(concernFilters.map(item=>[item.id,new Set(item.slugs)]));
const searchIndex=new Map(services.map(service=>{
  const aliases=serviceSearchAliases[service.slug]||[];
  const text=normalizeText([service.name,service.category,service.summary,...service.keywords,...aliases].join(' '));
  return [service.slug,{text,tokens:text.split(' ')}];
}));

export function serviceMatchesQuery(service,query=''){
  const normalized=normalizeText(query);
  if(!normalized)return true;
  const entry=searchIndex.get(service.slug);
  if(!entry)return false;
  if(entry.text.includes(normalized))return true;
  return normalized.split(' ').every(queryToken=>{
    const forms=tokenForms(queryToken);
    return entry.tokens.some(token=>forms.some(form=>token.startsWith(form)));
  });
}

export function filterServiceRecords({query='',category='All',concern='all'}={}){
  const allowed=concernIndex.get(concern)||new Set();
  return services.filter(service=>
    (category==='All'||service.category===category)&&
    (concern==='all'||allowed.has(service.slug))&&
    serviceMatchesQuery(service,query)
  );
}

export function getConcern(id='all'){
  return concernFilters.find(item=>item.id===id)||concernFilters[0];
}
