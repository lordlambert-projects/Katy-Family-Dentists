import {brand,services,doctors,insurancePlans} from '../data/content.js';
import {filterServiceRecords,normalizeText} from './service-search.js';

const callAction={type:'call',label:'Call clinic',href:brand.phoneHref};
const bookingAction={type:'booking',label:'Book appointment',href:brand.officialBooking};
const directionsAction={type:'directions',label:'Get directions',href:brand.map};
const navigate=(label,href)=>({type:'navigate',label,href});

export function serviceBySlug(slug){return services.find(item=>item.slug===slug)}

export function matchService(text='',context=''){
  const contextual=serviceBySlug(context);
  if(contextual)return contextual;
  const normalized=normalizeText(text);
  const named=services.find(service=>normalized.includes(normalizeText(service.name))||normalized.includes(normalizeText(service.slug)));
  return named||filterServiceRecords({query:normalized})[0];
}

export function respond(question='',context=''){
  const text=normalizeText(question);
  if(/^(hi|hello|hey)\b|what s up|good (morning|afternoon|evening)|how are you|can you help/.test(text))
    return {text:'Hey! Welcome to Katy Family Dentists. I can explain treatments, introduce the doctors, help with new-patient preparation, or point you to the official scheduler. What would you like to explore?',followups:['What happens at a first visit?','Tell me about Invisalign','How do I schedule?']};
  if(/\b(i have|my tooth|my teeth|diagnos|prescrib|what medicine|severe pain|facial swelling|bleeding)\b/.test(text))
    return {text:'I can share general education, but I cannot diagnose symptoms, prescribe medication, or choose treatment for you. Please call the clinic for a professional assessment. Trouble breathing, uncontrolled bleeding, or a life-threatening emergency needs emergency services.',actions:[callAction,bookingAction],followups:['Explain emergency dental care']};
  if(/contact|phone|call|number|reach/.test(text))
    return {text:`You can contact Katy Family Dentists by calling ${brand.phone}. You can also open the clinic’s official appointment page or get directions to ${brand.address}.`,actions:[callAction,bookingAction,directionsAction]};
  if(/doctor|dentist|team|kara|nguyen|byron|hall/.test(text))
    return {text:`Katy Family Dentists lists ${doctors[0].name}, ${doctors[0].credentials}, and ${doctors[1].name}, ${doctors[1].credentials}. The Doctors page includes their published education and care philosophies.`,actions:[navigate('Meet the doctors','/doctors'),bookingAction]};
  if(/insurance|benefit|coverage|plan/.test(text))
    return {text:`The clinic publishes ${insurancePlans.length} insurance organizations, including Aetna, Blue Cross Blue Shield, Cigna, Delta Dental, GEHA, Humana, UnitedHealthcare, and others. Participation and individual benefits can change, so call the clinic to verify your exact plan before care.`,actions:[navigate('View insurance list','/insurance'),callAction]};
  if(/payment|financ|carecredit|vantage/.test(text))
    return {text:'The official site lists cash, checks, major credit cards, CareCredit subject to approval, and the VantageOne dental savings plan. Ask the clinic to confirm current terms, fees, and eligibility before treatment.',actions:[navigate('View payment options','/payment-options'),callAction]};
  if(/hour|open|close|weekend|saturday|sunday/.test(text))
    return {text:brand.hoursNote,actions:[callAction,directionsAction]};
  if(/address|location|direction|where/.test(text))
    return {text:`Katy Family Dentists is listed at ${brand.address}.`,actions:[directionsAction,callAction]};
  if(/book|schedule|appointment|visit/.test(text))
    return {text:`You can organize your preferences in the Appointment Guide, then continue to the clinic’s official scheduler or call ${brand.phone}. A selected date is not confirmed until the clinic confirms it.`,actions:[navigate('Open appointment guide','/appointments'),bookingAction,callAction]};
  if(/first visit|new patient|paperwork|bring/.test(text))
    return {text:'For a first visit, prepare photo ID, your insurance card if applicable, medications, relevant records, and questions. The clinic asks new patients to arrive about 15 minutes early, especially when paperwork remains.',actions:[navigate('New-patient guide','/new-patients'),bookingAction]};
  const service=matchService(text,context);
  if(service)return {text:`${service.summary} ${service.expect} A dentist must examine you before confirming suitability, alternatives, timing, and cost.`,actions:[navigate(`Explore ${service.name}`,`/services/${service.slug}`),bookingAction],followups:['What questions should I bring?']};
  if(/service|treatment|offer|help with/.test(text))
    return {text:`The directory contains ${services.length} guides across preventive, restorative, gum, implant, cosmetic, orthodontic, surgical, sedation, emergency, and diagnostic care. Name a treatment or search the Services page.`,actions:[navigate('Explore services','/services')],followups:['Dental cleanings','Invisalign','Dental implants']};
  return {text:'I can help with general information about services, doctors, first visits, insurance, payment options, location, and appointments. Try naming a treatment or choosing a suggestion. For personal medical advice, please contact a dental professional.',actions:[navigate('Explore services','/services'),callAction],followups:['Meet the doctors','Plan a visit']};
}
