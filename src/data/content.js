export const brand = {
  name: 'Katy Family Dentists', shortName: 'Katy Family',
  phone: '(281) 398-3432', phoneHref: 'tel:+12813983432',
  address: '21703 Kingsland Blvd, Suite 104, Katy, TX 77450',
  map: 'https://maps.google.com/maps?cid=9237881789402027188',
  officialBooking: 'https://katyfamilydentists.com/make-appointment',
  officialSite: 'https://katyfamilydentists.com/', timezone: 'America/Chicago',
  hoursNote: 'Please contact the clinic to confirm current opening hours.'
};

export const categories = ['All','Preventive','Restorative','Periodontics','Implants','Cosmetic','Orthodontics','Oral Surgery','Sedation','Emergency','Diagnostics'];
const s = (slug,name,category,summary,expect,keywords=[]) => ({slug,name,category,summary,expect,keywords});
export const services = [
  s('dental-cleanings-exams','Dental Cleanings & Exams','Preventive','Routine professional cleaning and a comprehensive oral-health review.','Your visit may include a review of your concerns and history, an examination, appropriate imaging, a professional cleaning, and a discussion of next steps.',['checkup','hygiene']),
  s('custom-mouth-guards','Custom Mouth Guards','Preventive','Custom-fit protection for teeth during sports or nighttime grinding.','The team generally examines your bite and takes a scan or impression before a laboratory-made guard is fitted and checked.',['sports','grinding']),
  s('dental-sealants','Dental Sealants','Preventive','A protective coating for vulnerable grooves on back teeth.','Teeth are cleaned and prepared before a thin sealant is applied and cured. Suitability is confirmed during an examination.',['children','prevention']),
  s('dental-fillings','Tooth-Colored Fillings','Restorative','Natural-looking material used to repair small areas of tooth damage.','After assessment and local anaesthetic when appropriate, damaged material is removed and the tooth is restored, shaped, and polished.',['cavity','composite']),
  s('dental-crowns','Dental Crowns','Restorative','A custom restoration that covers and supports a weakened tooth.','Treatment often includes assessment, tooth preparation, a scan or impression, a temporary restoration, and fitting the final crown.',['cap','broken tooth']),
  s('dental-bridges','Dental Bridges','Restorative','A fixed option for replacing one or more missing teeth.','The dentist assesses supporting teeth and tissues, discusses alternatives, prepares the site, and fits a custom bridge after laboratory fabrication.',['missing teeth']),
  s('dentures','Dentures','Restorative','Removable tooth replacement designed around comfort and function.','The process may include examination, impressions or scans, bite records, trial fittings, delivery, and follow-up adjustments.',['missing teeth','partial','full']),
  s('root-canal-treatment','Root Canal Treatment','Restorative','Treatment intended to save a tooth when its inner tissue is inflamed or infected.','After tests and imaging, the tooth is numbed, the root canals are cleaned and sealed, and a final restoration may be recommended.',['endodontics','toothache']),
  s('gum-disease-treatment','Gum Disease Treatment','Periodontics','Personalized care for inflammation and infection around the teeth.','Assessment may include gum measurements and imaging, followed by cleaning beneath the gumline, home-care guidance, and ongoing reviews.',['periodontal','bleeding gums']),
  s('scaling-root-planing','Scaling & Root Planing','Periodontics','A deeper cleaning approach for gum disease management.','Areas are numbed when needed before deposits are removed above and below the gumline and root surfaces are carefully cleaned.',['deep cleaning']),
  s('dental-bone-grafting','Dental Bone Grafting','Periodontics','A procedure used to rebuild or preserve bone in selected areas.','The surgeon reviews imaging and health history, prepares the site, places graft material, and provides tailored healing instructions.',['bone','graft']),
  s('dental-implants','Dental Implants','Implants','A surgical foundation that can support replacement teeth.','Planning can involve 3D imaging, health assessment, implant placement, healing, and later fitting of the final restoration.',['missing tooth','implant']),
  s('all-on-4-all-on-x','All-on-4 / All-on-X','Implants','A full-arch restoration supported by a planned number of implants.','A detailed consultation, imaging, restorative planning, surgery, provisional teeth when suitable, healing, and final restoration may be involved.',['full arch']),
  s('implant-supported-crowns','Implant-Supported Crowns','Implants','A single-tooth restoration connected to a dental implant.','Once the implant is assessed as ready, a scan or impression is taken and the custom crown is fitted and checked.',['single implant']),
  s('implant-supported-dentures','Implant-Supported Dentures','Implants','A removable or fixed denture supported by dental implants.','The team evaluates bone and oral health, plans implant positions, and coordinates surgical and restorative stages.',['overdenture']),
  s('teeth-whitening','Professional Teeth Whitening','Cosmetic','Supervised whitening options intended to brighten a smile.','The dentist checks teeth and gums first, then explains in-office or take-home options, sensitivity considerations, and realistic expectations.',['bleaching','stains']),
  s('dental-veneers','Dental Veneers','Cosmetic','Thin custom restorations designed to refine selected front teeth.','Consultation covers goals, tooth health, alternatives, preparation, temporary care when needed, and final bonding.',['porcelain','smile']),
  s('tooth-bonding','Tooth Bonding','Cosmetic','Tooth-colored resin used to reshape or repair selected teeth.','After color selection and preparation, resin is sculpted, cured, refined, and polished.',['composite','chip']),
  s('smile-makeovers','Smile Makeovers','Cosmetic','A coordinated plan combining suitable cosmetic and restorative options.','The process begins with photographs, scans, goals, health assessment, and a staged plan with alternatives and costs discussed before treatment.',['cosmetic consultation']),
  s('invisalign','Invisalign Clear Aligners','Orthodontics','A series of removable clear aligners used for selected tooth movements.','Assessment commonly includes photographs, scans, bite review, a digital plan, aligner delivery, progress checks, and retainers.',['clear aligners','straight teeth']),
  s('tooth-extractions','Tooth Extractions','Oral Surgery','Removal of a tooth when preservation is not appropriate or possible.','The dentist reviews symptoms, imaging, medical history, anaesthetic and sedation options, the procedure, and aftercare.',['removal']),
  s('frenectomy','Frenectomy','Oral Surgery','A minor procedure that releases a restrictive oral tissue attachment.','Assessment determines whether treatment is appropriate before the tissue is released and healing guidance is provided.',['tongue tie']),
  s('nitrous-oxide','Nitrous Oxide Sedation','Sedation','Inhaled minimal sedation that may help patients feel more relaxed.','The team reviews health history, explains preparation, monitors you during treatment, and confirms recovery instructions.',['laughing gas','anxiety']),
  s('oral-sedation','Oral Sedation','Sedation','Prescribed medication used for selected patients needing additional relaxation.','A clinician reviews eligibility, medication instructions, escort requirements, monitoring, and recovery precautions.',['anxiety']),
  s('iv-sedation','IV Sedation','Sedation','Intravenous sedation provided with appropriate clinical monitoring.','Eligibility, fasting, transport, monitoring, recovery, and risks are reviewed before an appointment is arranged.',['anxiety','sedation dentistry']),
  s('emergency-dental-care','Emergency Dental Care','Emergency','Prompt assessment for severe pain, swelling, trauma, or dental damage.','The immediate aim is to assess urgency, ease discomfort, stabilize the problem, and explain definitive next steps.',['urgent','pain','swelling']),
  s('cracked-tooth-treatment','Cracked Tooth Treatment','Emergency','Assessment and stabilization for teeth with suspected cracks or fractures.','The dentist evaluates symptoms, bite, vitality, and imaging before discussing options such as bonding, a crown, root canal care, or extraction.',['fracture']),
  s('dental-imaging','Dental Imaging','Diagnostics','Digital images that help clinicians see what an examination alone cannot show.','Only clinically appropriate images are taken. The team explains why they are recommended and how they inform planning.',['xray','x-ray','scan']),
  s('comprehensive-exams','Comprehensive Dental Exams','Diagnostics','A detailed review of teeth, gums, bite, soft tissues, and dental goals.','Your first comprehensive visit may combine a health history, examination, gum measurements, imaging, screening, and an explained treatment plan.',['consultation','checkup']),
  s('dental-consultations','Dental Consultations','Diagnostics','A focused conversation and assessment for a concern or treatment goal.','Bring your questions and relevant records. The clinician listens, examines the area, and explains appropriate options and next steps.',['second opinion']),
  s('dental-sensitivity','Dental Sensitivity Assessment','Diagnostics','A focused review of discomfort from hot, cold, sweet, or pressure.','The dentist reviews patterns and triggers, tests relevant teeth, and discusses possible causes and suitable management.',['sensitive teeth']),
  s('curodont','Curodont Repair Fluoride Plus','Preventive','A non-invasive option that may support selected early enamel lesions.','The dentist first confirms whether the area is suitable, prepares the tooth, applies the product, and explains preventive follow-up.',['early cavity','enamel'])
];

// Search language is kept beside the service catalogue so future content edits do
// not require changing the interface controller. These phrases reflect common
// patient wording and only point to services already present in the catalogue.
export const serviceSearchAliases = {
  'dental-cleanings-exams':['cleaning','cleanings','checkup','checkups','routine cleaning','teeth cleaning','dental hygiene'],
  'custom-mouth-guards':['night guard','sports guard','teeth grinding','bruxism'],
  'dental-sealants':['sealant','sealants','cavity prevention'],
  'dental-fillings':['filling','fillings','cavity','cavities','tooth decay'],
  'dental-crowns':['crown','crowns','cap','broken tooth','damaged tooth'],
  'dental-bridges':['bridge','bridges','missing tooth','missing teeth','replace a tooth'],
  'dentures':['denture','dentures','false teeth','missing teeth','partial denture','full denture'],
  'root-canal-treatment':['root canal','toothache','infected tooth','tooth pain'],
  'gum-disease-treatment':['gum','gums','gum disease','bleeding gums','periodontal disease'],
  'scaling-root-planing':['deep cleaning','gum cleaning','scaling','root planing','bleeding gums'],
  'dental-bone-grafting':['bone graft','bone grafting','jaw bone'],
  'dental-implants':['implant','implants','missing tooth','missing teeth','replace a tooth'],
  'all-on-4-all-on-x':['all on 4','all on x','full arch implants','missing teeth'],
  'implant-supported-crowns':['implant crown','implant crowns','crown on implant','single tooth implant','missing tooth'],
  'implant-supported-dentures':['implant denture','implant dentures','overdenture','missing teeth'],
  'teeth-whitening':['whitening','bleaching','stained teeth','brighten smile','smile'],
  'dental-veneers':['veneer','veneers','porcelain veneers','smile'],
  'tooth-bonding':['bonding','dental bonding','chipped tooth','broken tooth','smile'],
  'smile-makeovers':['smile','smile makeover','cosmetic smile','new smile'],
  'invisalign':['invisalign','aligner','aligners','clear aligner','clear aligners','teeth straightening','straighten teeth','braces'],
  'tooth-extractions':['extraction','extractions','remove tooth','tooth removal'],
  'frenectomy':['tongue tie','lip tie','frenum'],
  'nitrous-oxide':['nitrous','laughing gas','sedation','dental anxiety','nervous dentist'],
  'oral-sedation':['oral sedation','sedation','sedation pill','dental anxiety','nervous dentist'],
  'iv-sedation':['iv sedation','sedation','sleep dentistry','dental anxiety','nervous dentist'],
  'emergency-dental-care':['emergency','urgent dentist','pain','tooth pain','toothache','swelling','dental trauma'],
  'cracked-tooth-treatment':['cracked tooth','broken tooth','fractured tooth','pain'],
  'dental-imaging':['xray','x ray','x-ray','scan','dental scan'],
  'comprehensive-exams':['exam','exams','checkup','checkups','new patient exam'],
  'dental-consultations':['consultation','second opinion','treatment advice'],
  'dental-sensitivity':['sensitivity','sensitive teeth','cold sensitivity','hot sensitivity','pain'],
  'curodont':['curodont','early cavity','enamel repair','non invasive cavity care']
};

export const concernFilters = [
  {id:'all',label:'All concerns',slugs:[]},
  {id:'smile',label:'Smile',slugs:['smile-makeovers','tooth-bonding','dental-veneers','teeth-whitening','invisalign']},
  {id:'pain',label:'Pain',slugs:['emergency-dental-care','cracked-tooth-treatment','dental-sensitivity','root-canal-treatment']},
  {id:'invisalign',label:'Invisalign',slugs:['invisalign']},
  {id:'missing-teeth',label:'Missing teeth',slugs:['dental-implants','implant-supported-crowns','implant-supported-dentures','all-on-4-all-on-x','dentures','dental-bridges']},
  {id:'gum-health',label:'Gum health',slugs:['gum-disease-treatment','scaling-root-planing','dental-bone-grafting']},
  {id:'anxiety',label:'Dental anxiety',slugs:['nitrous-oxide','oral-sedation','iv-sedation']}
];

export const doctors = [
  {name:'Dr. Kara Nguyen',credentials:'DDS',image:'/images/doctor-kara.jpg',education:'Doctor of Dental Surgery, UTHealth Houston School of Dentistry; B.S. in Biology, University of Houston.',philosophy:'Dr. Nguyen focuses on creating a safe space where patients feel informed, empowered, and supported in lifelong oral health.'},
  {name:'Dr. Byron J. Hall Jr.',credentials:'DDS',image:'/images/doctor-byron.jpg',education:'Doctor of Dental Surgery, UT Dental School Houston; undergraduate studies at Texas A&M University.',philosophy:'Dr. Hall is passionate about helping every patient work toward a confident, healthy smile through attentive dental care.'}
];

export const insurancePlans = ['Aetna Life Insurance Company','Ameritas Life Insurance Corp.','Blue Cross Blue Shield','Careington International Corporation','Central States Southeast and Southwest Areas Health and Welfare Fund','Cigna Health and Life Insurance Company','Delta Dental Insurance Company','DentaQuest, LLC','Educators Mutual Insurance Association (EMI Health)','Government Employees Health Association (GEHA) – Connection Dental','HealthPartners','Humana Insurance Company','Liberty Dental Plan','Metropolitan Life Insurance Company','Mutual of Omaha Insurance Company','Physicians Mutual Insurance Company','Principal Life Insurance Company','Renaissance Life & Health Insurance Company of America','Standard Insurance Company','Sun Life Assurance Company of Canada','The Guardian Life Insurance Company of America','The Lincoln National Life Insurance Company','TruAssure Insurance Company','U.S. Health Group','United Concordia Companies, Inc.','UnitedHealthcare Insurance Company','Unum Life Insurance Company of America','UPMC Health Plan'];

export const galleryItems = [
  {src:'/images/scene-1.jpg',title:'Clear aligner possibilities',copy:'A visual introduction to discreet orthodontic options. Clinic-supplied illustrative image.'},
  {src:'/images/scene-2.jpg',title:'Conversation before care',copy:'Comfort starts with time to listen, explain, and answer questions. Clinic-supplied illustrative image.'},
  {src:'/images/scene-3.jpg',title:'A confident welcome',copy:'A patient-centered experience built around clear next steps. Clinic-supplied illustrative image.'},
  {src:'/images/scene-4.jpg',title:'Understanding your smile',copy:'Models and digital planning can make treatment conversations easier to follow. Clinic-supplied illustrative image.'},
  {src:'/images/scene-5.jpg',title:'Care across generations',copy:'Preventive and restorative dentistry for different stages of family life. Clinic-supplied illustrative image.'},
  {src:'/images/scene-6.jpg',title:'Confidence beyond the clinic',copy:'Oral health supports the everyday moments that matter. Clinic-supplied illustrative image.'},
  {src:'/images/hero.jpg',title:'Katy family care',copy:'A welcoming visual for comprehensive dental care in Katy. Clinic-supplied illustrative image.'},
  {src:'/images/doctor-kara.jpg',title:'Dr. Kara Nguyen',copy:'Official clinician portrait supplied by the clinic website.'},
  {src:'/images/doctor-byron.jpg',title:'Dr. Byron J. Hall Jr.',copy:'Official clinician portrait supplied by the clinic website.'}
];

export const faqs = [
  ['Do you accept dental insurance?','The clinic publishes a broad list of accepted plans. Coverage and network participation can change, so contact the team to verify your specific plan before treatment.','Insurance'],
  ['What if I do not see my plan?','Call the clinic. The team states that it can help verify coverage and discuss options for out-of-network plans.','Insurance'],
  ['How do I schedule?','Use the clinic’s official online scheduler or call (281) 398-3432. This redesign never claims a time is confirmed until the clinic confirms it.','Appointments'],
  ['What should I bring to my first visit?','Bring a photo ID, insurance card if applicable, completed paperwork when available, a current medication list, and questions you would like to discuss.','New patients'],
  ['When should I arrive?','The clinic asks new patients to arrive about 15 minutes early, especially when paperwork still needs to be completed.','New patients'],
  ['What payment options are mentioned?','The official site mentions cash, checks, major credit cards, CareCredit subject to approval, and the VantageOne dental savings plan. Confirm current terms directly.','Payment'],
  ['Can the website diagnose my problem?','No. The AI guide and website provide general education only. A dental professional needs to examine you before providing diagnosis or personalized treatment advice.','Safety'],
  ['What should I do for severe swelling or trauma?','Call the clinic promptly. If you have trouble breathing, uncontrolled bleeding, or a life-threatening emergency, call emergency services.','Emergency']
];
