import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {brand,categories,concernFilters,services} from '../src/data/content.js';
import {filterServiceRecords} from '../src/js/service-search.js';
import {respond} from '../src/js/ai-knowledge.js';
import {overlays,renderMain,routePaths} from '../src/pages/render.js';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
const slugs=(query,options={})=>filterServiceRecords({query,...options}).map(service=>service.slug);
const includes=(query,expected,options={})=>{
  const actual=slugs(query,options);
  expected.forEach(slug=>assert(actual.includes(slug),`${JSON.stringify(query)} should include ${slug}; received ${actual.join(', ')}`));
  return actual;
};

includes('implant',['dental-implants','implant-supported-crowns','implant-supported-dentures']);
assert.deepEqual(slugs('Invisalign'),['invisalign']);
assert.deepEqual(slugs('aligners'),['invisalign']);
includes('cleaning',['dental-cleanings-exams','scaling-root-planing']);
includes('veneer',['dental-veneers']);
includes('smile',['smile-makeovers','tooth-bonding','dental-veneers']);
includes('pain',['emergency-dental-care','cracked-tooth-treatment','dental-sensitivity']);
includes('sedation',['nitrous-oxide','oral-sedation','iv-sedation']);
includes('gum',['gum-disease-treatment','scaling-root-planing']);
includes('crown',['dental-crowns','implant-supported-crowns']);
includes('denture',['dentures','implant-supported-dentures']);
assert.deepEqual(slugs('extraction'),['tooth-extractions']);
assert.deepEqual(slugs('IMPLANT'),slugs('implant'));
assert.deepEqual(slugs('   clear   aligners   '),['invisalign']);
assert.equal(slugs('this treatment does not exist xyz').length,0);
assert.equal(slugs('').length,services.length);

for(const category of categories){
  const actual=filterServiceRecords({category});
  if(category==='All')assert.equal(actual.length,services.length);
  else assert(actual.length>0,`${category} should have at least one service`);
  assert(actual.every(service=>category==='All'||service.category===category));
}
for(const concern of concernFilters){
  const actual=filterServiceRecords({concern:concern.id});
  if(concern.id==='all')assert.equal(actual.length,services.length);
  else assert.deepEqual(new Set(actual.map(service=>service.slug)),new Set(concern.slugs));
}
assert.deepEqual(slugs('tooth',{concern:'pain',category:'Emergency'}),['emergency-dental-care','cracked-tooth-treatment']);
assert.deepEqual(slugs('invisalign',{concern:'smile',category:'Orthodontics'}),['invisalign']);

const servicesHtml=renderMain('/services');
assert.equal((servicesHtml.match(/data-service-slug=/g)||[]).length,services.length);
assert(servicesHtml.includes('data-concern-filter="smile"'));
assert(servicesHtml.includes('data-service-results'));
assert(servicesHtml.includes('No matching treatments found.'));

const aiShell=overlays();
assert(aiShell.includes('class="ai-chat-scroll"'));
assert(aiShell.includes('class="ai-chat-composer"'));
assert(aiShell.includes('data-ai-close>Back to website'));
const contactAnswer=respond('How can I contact the clinic?');
assert.deepEqual(contactAnswer.actions.map(action=>action.href),[brand.phoneHref,brand.officialBooking,brand.map]);
const appointmentAnswer=respond('I want to book an appointment');
assert(appointmentAnswer.actions.some(action=>action.href===brand.officialBooking));
assert(appointmentAnswer.actions.some(action=>action.href===brand.phoneHref));

for(const route of routePaths){
  const htmlPath=route==='/'?path.join(dist,'index.html'):path.join(dist,route.slice(1),'index.html');
  assert(existsSync(htmlPath),`Missing generated route: ${route}`);
}
const htmlFiles=routePaths.map(route=>route==='/'?path.join(dist,'index.html'):path.join(dist,route.slice(1),'index.html'));
for(const htmlPath of htmlFiles){
  const html=await readFile(htmlPath,'utf8');
  assert(!/Hilton|NOVA Dental|Dulce247|Phil Dental/i.test(html),`Legacy clinic content found in ${htmlPath}`);
  let phoneIndex=html.indexOf(brand.phone);
  while(phoneIndex!==-1){
    const lastTagOpen=html.lastIndexOf('<',phoneIndex),lastTagClose=html.lastIndexOf('>',phoneIndex);
    if(lastTagOpen>lastTagClose){phoneIndex=html.indexOf(brand.phone,phoneIndex+brand.phone.length);continue}
    const lastOpen=html.lastIndexOf('<a',phoneIndex),lastClose=html.lastIndexOf('</a>',phoneIndex);
    assert(lastOpen>lastClose&&html.slice(lastOpen,phoneIndex).includes(brand.phoneHref),`Plain, unlinked phone number in ${htmlPath}`);
    phoneIndex=html.indexOf(brand.phone,phoneIndex+brand.phone.length);
  }
  for(const match of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)){
    const url=match[1].split(/[?#]/)[0];
    if(!url||url.startsWith('//'))continue;
    const target=path.join(dist,url.slice(1));
    const resolved=path.extname(target)?target:path.join(target,'index.html');
    assert(existsSync(resolved),`Broken local asset or route ${url} in ${htmlPath}`);
  }
}

console.log(`QA passed: ${services.length} services, ${routePaths.length} routes, search aliases, concern filters, categories, and local assets verified.`);
