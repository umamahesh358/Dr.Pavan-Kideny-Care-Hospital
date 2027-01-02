/**
 * Single source of truth for all Clinical Kidney Care Services,
 * Diagnostic & Imaging Services, and Core Medical Specialties.
 *
 * Clinical sequence follows the exact treatment progression:
 * CKD -> AKI -> NS -> DKD -> HTN -> KI -> KS -> PKD -> Dialysis -> Transplant
 */

export const HOME_HIGHLIGHT_SLUGS = [
  'ckd',
  'aki',
  'nephrotic-syndrome',
  'diabetic-kidney-disease',
  'kidney-infections',
  'kidney-stones',
  'pediatric-kidney-diseases',
  'dialysis',
  'transplant',
  'interventional-nephrology',
]

export const CLINICAL_SLUGS = [
  'ckd',
  'aki',
  'nephrotic-syndrome',
  'diabetic-kidney-disease',
  'hypertension',
  'kidney-infections',
  'kidney-stones',
  'pediatric-kidney-diseases',
  'dialysis',
  'transplant',
  'interventional-nephrology',
]

export const DIAGNOSTIC_SLUGS = [
  'ct-scan',
  'ultrasonography',
  'digital-x-ray',
  'advanced-hormone-assays',
]

export const SPECIALTY_SLUGS = [
  'nephrology',
  'urology',
  'general-medicine',
  'general-surgery',
  'ophthalmology',
  'vascular-surgery',
]

export const SERVICES = {
  /* ════════════════════════════════════════════════════════════════════
     1–10. CLINICAL KIDNEY CARE SERVICES (ORDERED SEQUENCE)
     ════════════════════════════════════════════════════════════════════ */
  ckd: {
    slug: 'ckd',
    category: 'clinical',
    badge: 'CKD Management',
    cardTitle: 'Chronic Kidney Disease',
    cardDesc: 'Systematic staging, blood pressure and metabolic control, and long-term care to slow kidney disease progression.',
    title: 'Chronic Kidney Disease Care',
    subtitle: 'Careful, systematic management to detect kidney decline early, slow progression, and protect your quality of life.',
    seoTitle: 'Chronic Kidney Disease (CKD) Treatment in Vijayawada & Poranki',
    metaDescription: 'Comprehensive Chronic Kidney Disease (CKD) staging, medication management, dietary planning, and long-term nephrology care at Dr. Pavan Kidney Care, Vijayawada.',
    intro: `Chronic Kidney Disease (CKD) is a gradual, long-term decline in the kidneys' ability to filter waste products and excess fluid from the blood. Because the kidneys can compensate for early loss of function, CKD often develops silently without noticeable symptoms in its initial stages. By the time fatigue, ankle swelling, changes in urination, or appetite loss appear, kidney function may already have reduced significantly — which is why proactive screening and early specialist care make a decisive difference.

At Dr. Pavan Kidney Care, we focus on early detection, accurate staging (Stages 1 to 5 using eGFR and urine albumin-to-creatinine ratio), and identifying underlying drivers such as diabetes, hypertension, or glomerular inflammation. Patients travelling from Poranki, Vijayawada, Machilipatnam, and surrounding districts across Andhra Pradesh receive clear, unhurried explanations of their reports and stage of kidney health.

Dr. Pavan Kumar's approach to CKD is methodical and deeply personalised. Each consultation considers not only laboratory trends, but also your daily routine, existing medications, and traditional dietary habits — because sustainable kidney protection requires a practical plan that fits the person, not just the diagnosis.

Through targeted blood pressure control, kidney-protective medications, avoidance of nephrotoxic painkillers, and timely nutritional adjustments, many patients can preserve stable kidney function for years. When advanced CKD does require future planning for dialysis or kidney transplantation, we guide patients and families step by step so transitions are calm, informed, and well prepared.`,
    points: [
      { title: 'Early Detection & Staging', detail: 'Accurate staging of CKD (Stages 1–5) using eGFR, urine albumin testing, and renal imaging to guide timely intervention.' },
      { title: 'Kidney-Protective Medications', detail: 'Evidence-based selection and dose adjustment of renoprotective therapies while removing potentially harmful drugs.' },
      { title: 'Personalised Dietary Guidance', detail: 'Culturally practical nutrition advice covering salt, fluid, protein, potassium, and phosphorus balance.' },
      { title: 'Progression Monitoring', detail: 'Structured follow-up schedules tracking creatinine, eGFR, haemoglobin, and mineral trends before decline accelerates.' },
      { title: 'Complication Management', detail: 'Targeted treatment of CKD-related anaemia, bone-mineral disorders, acidosis, and cardiovascular risk.' },
      { title: 'Renal Replacement Planning', detail: 'Timely education and preparation for dialysis access or transplant evaluation when advanced stages require it.' },
    ],
    faqs: [
      { question: 'Can Chronic Kidney Disease be reversed or cured?', answer: 'While existing scarring in chronic kidney disease is usually permanent, early detection and consistent medical management can significantly slow or halt further decline and preserve remaining kidney function.' },
      { question: 'What tests are used to diagnose and monitor CKD?', answer: 'Doctors primarily rely on a blood test for serum creatinine (to calculate eGFR), a urine test for albumin/protein leakage (uACR), blood pressure checks, and a kidney ultrasound.' },
      { question: 'What are the early warning signs of CKD?', answer: 'Early CKD rarely causes symptoms. As it progresses, patients may notice swelling around the eyes or ankles, foamy urine, persistent tiredness, reduced appetite, or waking up frequently at night to urinate.' },
      { question: 'Does every CKD patient eventually need dialysis?', answer: 'No. Many patients with early- to moderate-stage CKD remain stable for years with proper medication, blood pressure and sugar control, and regular nephrology follow-up without needing dialysis.' },
    ],
    accent: '#710908',
    image: '/images/Chronic%20Kidney%20Disease.png',
    alt: 'Illustration of chronic kidney disease showing renal cortex, medulla and fibrosis',
    suggestedFile: '/images/Chronic Kidney Disease.png',
  },

  aki: {
    slug: 'aki',
    category: 'clinical',
    badge: 'AKI Management',
    cardTitle: 'Acute Kidney Injury',
    cardDesc: 'Rapid evaluation and urgent cause-directed care to stabilise kidney function and support full recovery.',
    title: 'Acute Kidney Injury Management',
    subtitle: 'Rapid identification, cause-directed treatment, and careful recovery support during sudden kidney decline.',
    seoTitle: 'Acute Kidney Injury (AKI) Treatment in Vijayawada & Poranki',
    metaDescription: 'Prompt diagnosis and critical care management for Acute Kidney Injury (AKI) at Dr. Pavan Kidney Care, Poranki, Vijayawada.',
    intro: `Acute Kidney Injury (AKI) is a sudden decline in kidney function that develops over hours or days, causing waste products to build up in the blood and disrupting fluid, electrolyte, and acid-base balance. Unlike chronic kidney disease, AKI occurs abruptly — often triggered by severe dehydration, serious infections, sepsis, blood pressure drops, urinary blockages, or exposure to kidney-toxic medications such as frequent NSAID painkillers or certain antibiotics.

Prompt medical attention is essential because early intervention can often reverse AKI and restore normal or near-normal kidney function. Warning signs can include a sudden drop in urine output, swelling in the legs or face, shortness of breath, confusion, nausea, or severe weakness — though in hospitalised patients, AKI may first be detected through rising serum creatinine on blood tests.

At Dr. Pavan Kidney Care, AKI is treated with urgency and clarity. Dr. Pavan Kumar performs a systematic evaluation to distinguish between pre-renal causes (reduced blood flow), intrinsic kidney injury, and post-renal causes (urinary obstruction), using focused blood panels, urine studies, and bedside ultrasonography.

Careful correction of fluid status, dangerous electrolyte imbalances such as high potassium, and immediate medication review form the cornerstone of recovery. Even after creatinine improves, structured post-AKI follow-up is provided so we can confirm full recovery and reduce the long-term risk of developing chronic kidney disease.`,
    points: [
      { title: 'Rapid Cause Identification', detail: 'Systematic assessment of pre-renal, intrinsic renal, and post-renal triggers to direct immediate targeted therapy.' },
      { title: 'Fluid & Electrolyte Stabilisation', detail: 'Careful correction of dehydration, fluid overload, hyperkalaemia, and metabolic acidosis.' },
      { title: 'Medication & Toxin Review', detail: 'Immediate withdrawal or dose adjustment of nephrotoxic painkillers, contrast exposure, or offending drugs.' },
      { title: 'Emergency Dialysis Support', detail: 'Timely initiation of temporary renal replacement therapy when clinically indicated to support recovery.' },
      { title: 'Obstruction Coordination', detail: 'Rapid imaging and coordination with urology when urinary blockages or stones underlie acute renal decline.' },
      { title: 'Post-AKI Recovery Follow-Up', detail: 'Structured post-discharge monitoring to track kidney recovery and prevent progression toward CKD.' },
    ],
    faqs: [
      { question: 'What is the difference between AKI and CKD?', answer: 'AKI develops suddenly over hours or days and can often be reversed if treated promptly, whereas CKD develops gradually over months or years and involves long-term structural changes.' },
      { question: 'Can kidneys recover completely after Acute Kidney Injury?', answer: 'Yes, many patients regain normal or near-normal kidney function once the underlying cause — such as dehydration, infection, obstruction, or a medication reaction — is treated quickly.' },
      { question: 'What commonly triggers AKI?', answer: 'Common triggers include severe dehydration or diarrhoea, serious infections, heart failure or low blood pressure, kidney stones blocking urine flow, and overuse of NSAID painkillers or unprescribed remedies.' },
      { question: 'Why is follow-up needed after recovering from AKI?', answer: 'An episode of AKI leaves the kidneys more vulnerable in the future. Follow-up blood and urine checks ensure full recovery and help catch any lingering kidney stress early.' },
    ],
    accent: '#FB6603',
    image: '/images/aki.jpg',
    alt: 'Acute kidney injury critical evaluation and recovery visual',
    suggestedFile: '/images/aki.jpg',
  },

  'nephrotic-syndrome': {
    slug: 'nephrotic-syndrome',
    category: 'clinical',
    badge: 'Glomerular Care',
    cardTitle: 'Nephrotic Syndrome',
    cardDesc: 'Targeted diagnosis and treatment to control protein leakage, reduce swelling, and protect kidney filters.',
    title: 'Nephrotic Syndrome Care',
    subtitle: 'Precise diagnosis and targeted therapy to stop excessive protein loss, relieve swelling, and protect glomerular health.',
    seoTitle: 'Nephrotic Syndrome Treatment in Vijayawada & Poranki',
    metaDescription: 'Expert diagnosis and management of Nephrotic Syndrome in adults and children — proteinuria control, oedema relief, and biopsy-guided therapy at Dr. Pavan Kidney Care.',
    intro: `Nephrotic syndrome is a collection of clinical signs that occur when the kidneys' tiny filtering units — the glomeruli — become damaged and allow excessive amounts of protein (especially albumin) to leak from the blood into the urine. Instead of staying in the bloodstream to maintain fluid balance, vital protein is lost, leading to a cascade of symptoms including noticeable swelling (oedema), low blood albumin, and elevated cholesterol and triglycerides.

Patients with nephrotic syndrome often notice puffiness around the eyes in the morning, swelling in the feet, ankles, legs, or abdomen, unexplained weight gain from fluid retention, fatigue, and noticeably foamy or bubbly urine. Nephrotic syndrome can affect both children and adults, and its underlying causes range from primary glomerular conditions (such as minimal change disease, focal segmental glomerulosclerosis, or membranous nephropathy) to secondary causes like diabetes or autoimmune conditions.

At Dr. Pavan Kidney Care, evaluation begins with precise quantification of protein loss (urine dipstick, urine protein-to-creatinine ratio, or 24-hour urine collection), blood albumin, lipid profile, kidney function tests, and — where appropriate in adults or complex cases — kidney biopsy coordination to pinpoint the exact diagnosis.

Treatment focuses both on relieving uncomfortable swelling with diuretics and salt moderation, and on protecting the kidney filters through blood-pressure/protein-reducing medicines (ACE inhibitors or ARBs) and, when indicated, carefully monitored corticosteroids or immunosuppressive therapy to achieve lasting remission.`,
    points: [
      { title: 'Proteinuria Quantification', detail: 'Accurate urine protein-to-creatinine ratio and 24-hour urine testing to measure leakage and track response to treatment.' },
      { title: 'Swelling & Fluid Control', detail: 'Judicious diuretic therapy and practical sodium guidance to safely relieve eyelid, ankle, and abdominal oedema.' },
      { title: 'Biopsy-Guided Diagnosis', detail: 'Evaluation for minimal change disease, FSGS, membranous nephropathy, or secondary glomerular disorders.' },
      { title: 'Targeted Immunotherapy', detail: 'Carefully calibrated steroid or steroid-sparing immunosuppressive protocols tailored to achieve remission.' },
      { title: 'Lipid & Clot Risk Management', detail: 'Monitoring and managing high cholesterol and blood-clotting risks associated with severe protein loss.' },
      { title: 'Relapse Prevention & Monitoring', detail: 'Clear home urine-dipstick guidance and structured follow-ups to catch relapses early and protect long-term function.' },
    ],
    faqs: [
      { question: 'Is nephrotic syndrome a single disease?', answer: 'No. Nephrotic syndrome is a group of signs caused by damage to the kidney filters (glomeruli). Several different primary or secondary kidney conditions can cause it, so finding the specific cause guides the right treatment.' },
      { question: 'Why does nephrotic syndrome cause swelling and foamy urine?', answer: 'Damaged filters leak large amounts of protein into the urine, creating foam. Losing albumin from the blood lowers the blood’s ability to hold fluid inside blood vessels, causing fluid to shift into tissues around the eyes, legs, and abdomen.' },
      { question: 'Will a kidney biopsy always be needed?', answer: 'Not always. In children, treatment often begins based on clinical assessment, while in adults or steroid-resistant cases a kidney biopsy helps identify the exact pattern of injury so therapy can be targeted safely.' },
      { question: 'Can nephrotic syndrome go into remission?', answer: 'Yes. With timely diagnosis, adherence to prescribed medications, salt control, and regular follow-up, many patients achieve complete or partial remission and maintain healthy kidney function.' },
    ],
    accent: '#A35E5D',
    image: '/images/nephrotic-syndrome.png',
    alt: 'Nephrotic syndrome glomerular care visual',
    suggestedFile: '/images/nephrotic-syndrome.png',
  },

  'diabetic-kidney-disease': {
    slug: 'diabetic-kidney-disease',
    category: 'clinical',
    badge: 'Diabetic Nephropathy',
    cardTitle: 'Diabetic Kidney Disease',
    cardDesc: 'Early microalbumin screening and modern kidney-protective diabetes care to preserve long-term renal function.',
    title: 'Diabetic Kidney Disease Care',
    subtitle: 'Proactive screening and modern, evidence-based therapies to protect kidneys affected by diabetes.',
    seoTitle: 'Diabetic Kidney Disease (Diabetic Nephropathy) Care in Vijayawada',
    metaDescription: 'Specialized Diabetic Kidney Disease (DKD) screening, uACR & eGFR monitoring, SGLT2/renoprotective therapy, and diet plans at Dr. Pavan Kidney Care.',
    intro: `Diabetic Kidney Disease (DKD), also known as diabetic nephropathy, is one of the most common long-term complications of both Type 1 and Type 2 diabetes. Over time, persistently elevated blood glucose and high blood pressure strain and damage the delicate blood vessels and filtering units inside the kidneys. Because early diabetic kidney changes develop silently without pain or obvious symptoms, routine annual screening is the most effective way to protect your kidneys.

In its earliest stage, DKD shows up only as small amounts of albumin protein leaking into the urine (microalbuminuria) or subtle changes in filtration rate (eGFR). As the condition advances without treatment, patients may notice persistent ankle or facial swelling, foamy urine, worsening blood pressure control, fatigue, or changing insulin and tablet requirements.

At Dr. Pavan Kidney Care, diabetic kidney care combines early detection (annual urine albumin-to-creatinine ratio and eGFR testing) with modern kidney-protective therapy. Beyond steady blood sugar control, current nephrology guidelines highlight specific medications — such as ACE inhibitors or ARBs, SGLT2 inhibitors, and other cardio-renal protective agents — that actively lower pressure inside the kidney filters and slow progression.

Every patient receives coordinated blood-sugar, blood-pressure, and dietary counselling tailored to South Indian meals, along with clear guidance on avoiding over-the-counter NSAID painkillers that can suddenly worsen diabetic kidneys.`,
    points: [
      { title: 'Annual uACR & eGFR Screening', detail: 'Early detection of microalbuminuria and subtle filtration changes before noticeable symptoms develop.' },
      { title: 'Modern Renoprotective Therapy', detail: 'Evidence-based use of ACE inhibitors/ARBs, SGLT2 inhibitors, and kidney-safe diabetes regimens.' },
      { title: 'Blood Pressure & Glycaemic Targets', detail: 'Coordinated control of HbA1c and blood pressure to reduce stress on glomerular blood vessels.' },
      { title: 'Medication Safety Adjustments', detail: 'Regular dose review of oral diabetes tablets and insulin as kidney filtration changes over time.' },
      { title: 'Cardiovascular Risk Protection', detail: 'Managing cholesterol, fluid balance, and heart-kidney risk factors together in every visit.' },
      { title: 'Practical Diabetic-Renal Diet', detail: 'Balanced meal guidance addressing both blood sugar stability and kidney-safe salt, potassium, and protein intake.' },
    ],
    faqs: [
      { question: 'How early should people with diabetes be checked for kidney disease?', answer: 'People with Type 2 diabetes should be screened immediately at diagnosis and at least once every year thereafter. People with Type 1 diabetes should begin annual screening within 5 years of diagnosis.' },
      { question: 'What tests detect Diabetic Kidney Disease early?', answer: 'Two simple tests are recommended: a urine albumin-to-creatinine ratio (uACR) to check for early protein leakage, and a blood creatinine test to calculate your estimated Glomerular Filtration Rate (eGFR).' },
      { question: 'Can Diabetic Kidney Disease progression be slowed down?', answer: 'Yes. Tight blood sugar control, optimal blood pressure management, modern kidney-protective medications (such as ACEi/ARBs and SGLT2 inhibitors), and avoiding smoking and NSAIDs can markedly slow progression.' },
      { question: 'Why do diabetes medicines sometimes need to change if kidney function drops?', answer: 'Certain diabetes tablets are cleared through the kidneys or carry side effects at lower eGFR levels, so doses or drug choices are safely adjusted to protect your kidneys while keeping glucose controlled.' },
    ],
    accent: '#710908',
    image: '/images/diabetic-kidney-disease.png',
    alt: 'Diabetic kidney disease screening and protection visual',
    suggestedFile: '/images/diabetic-kidney-disease.png',
  },

  hypertension: {
    slug: 'hypertension',
    category: 'clinical',
    badge: 'Renal Hypertension',
    cardTitle: 'Hypertension',
    cardDesc: 'Targeted blood pressure management and secondary hypertension evaluation to protect your kidneys and heart.',
    title: 'Hypertension & Renal Blood Pressure Control',
    subtitle: 'Precise blood pressure diagnosis and kidney-safe treatment to break the cycle between hypertension and kidney injury.',
    seoTitle: 'Renal Hypertension & Blood Pressure Care in Vijayawada & Poranki',
    metaDescription: 'Expert evaluation of high blood pressure and renal hypertension, secondary cause work-up, and kidney-safe antihypertensive care at Dr. Pavan Kidney Care.',
    intro: `Hypertension (high blood pressure) and kidney disease are closely intertwined: persistent high blood pressure damages the tiny filtering blood vessels inside the kidneys, while weakened kidneys lose their ability to regulate fluid and salt, driving blood pressure even higher. Treating blood pressure as an integral part of kidney care is essential for protecting both renal function and long-term heart health.

High blood pressure rarely causes obvious symptoms on its own, yet uncontrolled readings silently accelerate kidney scarring. In some patients — particularly younger adults, those with sudden severe hypertension, or individuals whose blood pressure remains high despite taking three or more medications (resistant hypertension) — an underlying kidney or hormonal cause may be responsible.

At Dr. Pavan Kidney Care, Dr. Pavan Kumar evaluates both primary hypertension and secondary causes such as chronic kidney disease, renal artery narrowing (renovascular hypertension), and adrenal hormone imbalances. We review existing prescriptions carefully, simplifying complex regimens where possible and choosing kidney-protective medicines suited to your clinical profile.

Patients also receive clear instructions on accurate home blood pressure tracking, realistic sodium reduction tailored to home cooking, and regular monitoring of kidney, heart, and retinal health.`,
    points: [
      { title: 'Secondary Cause Work-Up', detail: 'Focused evaluation for CKD-driven hypertension, renal artery stenosis, and endocrine causes in resistant or early-onset cases.' },
      { title: 'Kidney-Safe Prescriptions', detail: 'Thoughtful selection of ACE inhibitors, ARBs, calcium channel blockers, and diuretics with lab safety checks.' },
      { title: 'Resistant BP Management', detail: 'Rationalising multi-drug regimens to eliminate duplicate therapies, reduce side effects, and hit target readings.' },
      { title: 'Home BP Monitoring Plans', detail: 'Practical guidance on cuff selection, measurement timing, and maintaining a log for accurate clinical adjustments.' },
      { title: 'Target Organ Protection', detail: 'Periodic assessment of kidney protein leakage, cardiac strain, and vascular health.' },
      { title: 'Salt & Lifestyle Coaching', detail: 'Achievable dietary sodium targets, weight management, and safe activity habits that support lower blood pressure.' },
    ],
    faqs: [
      { question: 'How does high blood pressure damage the kidneys?', answer: 'High blood pressure places excessive force on the delicate blood vessels inside the kidneys, gradually narrowing and scarring the filters so they can no longer clear waste and extra fluid efficiently.' },
      { question: 'When should I see a nephrologist for high blood pressure?', answer: 'Specialist nephrology evaluation is especially helpful if you have known kidney disease or protein in your urine, blood pressure that stays high despite 3+ medicines, or hypertension starting at a young age.' },
      { question: 'Should I stop taking blood pressure medicine once my readings become normal?', answer: 'No. Normal readings usually mean your medicine is working well. Stopping suddenly can cause rebound spikes; any dose change should always be guided by your doctor.' },
      { question: 'How much salt is safe for patients with hypertension and kidney concerns?', answer: 'Most guidelines recommend limiting sodium intake (generally under 2,000–2,300 mg of sodium per day, roughly one teaspoon of salt total), while avoiding hidden salt in pickles, papads, and packaged snacks.' },
    ],
    accent: '#FB6603',
    image: null,
    alt: 'Renal hypertension and blood pressure management visual',
    suggestedFile: '/images/hypertension.png',
  },

  'kidney-infections': {
    slug: 'kidney-infections',
    category: 'clinical',
    badge: 'Infection Care',
    cardTitle: 'Kidney Infections',
    cardDesc: 'Prompt diagnosis, culture-guided antibiotic therapy, and structural screening for pyelonephritis and recurrent UTIs.',
    title: 'Kidney Infections (Pyelonephritis) Care',
    subtitle: 'Rapid diagnosis, culture-targeted treatment, and evaluation of underlying causes to prevent recurrence and kidney scarring.',
    seoTitle: 'Kidney Infection (Pyelonephritis) Treatment in Vijayawada & Poranki',
    metaDescription: 'Prompt evaluation and targeted antibiotic management for kidney infections (pyelonephritis) and recurrent urinary tract infections at Dr. Pavan Kidney Care.',
    intro: `A kidney infection, medically known as pyelonephritis, is a serious type of urinary tract infection (UTI) that usually begins in the bladder and travels upward into one or both kidneys. Unlike a simple lower bladder infection, a kidney infection requires prompt medical evaluation and complete antibiotic treatment to prevent severe illness, bloodstream infection (sepsis), or lasting kidney scarring.

Symptoms often develop quickly over hours or a couple of days and commonly include fever and chills, pain in the back, side (flank), or groin, painful or burning urination, frequent or urgent need to pass urine, cloudy or blood-tinged urine, and nausea or vomiting. In infants, elderly individuals, or people with diabetes, warning signs may be subtler — such as unexplained high fever, sudden weakness, or confusion.

At Dr. Pavan Kidney Care, diagnosis combines clinical examination with urinalysis and urine culture (to pinpoint the exact bacteria and select the most effective antibiotic), blood tests when systemic illness is suspected, and ultrasound or CT imaging when recurrent infections, severe pain, or suspected stones and urinary blockages are present.

Beyond resolving the active infection — whether via targeted oral antibiotics or hospital coordination for intravenous (IV) therapy in severe cases — we investigate why infections keep returning and provide clear hydration and urinary hygiene guidance to protect long-term kidney health.`,
    points: [
      { title: 'Rapid Culture-Guided Diagnosis', detail: 'Urinalysis and urine culture testing to identify the specific organism and match the safest, most effective antibiotic.' },
      { title: 'Targeted Antibiotic Therapy', detail: 'Kidney-safe dosing adjusted to your renal function, with clear emphasis on completing the full treatment course.' },
      { title: 'Imaging for Underlying Causes', detail: 'Bedside ultrasonography or CT evaluation to rule out obstructing stones, incomplete bladder emptying, or structural issues.' },
      { title: 'Severe & High-Risk Care', detail: 'Prompt escalation for IV antibiotics and fluid support in pregnant patients, diabetics, or those unable to keep fluids down.' },
      { title: 'Recurrent UTI Prevention', detail: 'Structured investigation of repeated infections, prostate enlargement, reflux, or stone-related triggers.' },
      { title: 'Hydration & Hygiene Guidance', detail: 'Practical daily preventive measures to keep bacteria from ascending into the urinary tract.' },
    ],
    faqs: [
      { question: 'How is a kidney infection different from a regular bladder UTI?', answer: 'A bladder infection mainly causes burning and frequent urination. When bacteria reach the kidneys (pyelonephritis), it typically adds fever, chills, flank or back pain, and nausea, and needs urgent medical care.' },
      { question: 'Why is finishing the full antibiotic course so important?', answer: 'Stopping antibiotics early once fever settles can leave surviving bacteria behind, allowing the infection to return stronger and become resistant to standard medicines.' },
      { question: 'When is imaging like an ultrasound or CT scan needed for a kidney infection?', answer: 'Imaging is advised if fever does not improve within 48–72 hours of treatment, if infections keep recurring, or if a kidney stone or urinary blockage is suspected.' },
      { question: 'Can untreated kidney infections permanently harm the kidneys?', answer: 'Yes. Delayed treatment or repeated severe kidney infections can lead to kidney scarring, abscess formation, or bloodstream infection, especially in people with diabetes or existing kidney disease.' },
    ],
    accent: '#A35E5D',
    image: '/images/kidney-infections.png',
    alt: 'Kidney infection diagnosis and pyelonephritis care visual',
    suggestedFile: '/images/kidney-infections.png',
  },

  'kidney-stones': {
    slug: 'kidney-stones',
    category: 'clinical',
    badge: 'Kidney Stone Treatment',
    cardTitle: 'Kidney Stones',
    cardDesc: 'Accurate imaging, medical expulsion or procedural referral, metabolic work-up, and long-term stone prevention.',
    title: 'Kidney Stone Treatment',
    subtitle: 'Accurate diagnosis, targeted stone management, and metabolic prevention tailored to stop painful recurrences.',
    seoTitle: 'Kidney Stone Diagnosis & Prevention in Vijayawada & Poranki',
    metaDescription: 'Comprehensive kidney stone evaluation, ultrasound & CT diagnosis, medical therapy, urology coordination, and recurrence prevention at Dr. Pavan Kidney Care.',
    intro: `Kidney stones are hard mineral and salt deposits that form inside the kidneys when urine becomes overly concentrated. While small stones may pass quietly, stones that move into the ureter can cause sudden, intense pain in the back, side, or lower abdomen, often accompanied by nausea, vomiting, burning urination, or blood in the urine.

Without finding out why a stone formed, kidney stones frequently return. At Dr. Pavan Kidney Care, we look beyond immediate pain relief to identify the underlying metabolic, dietary, and structural factors driving stone formation — whether calcium oxalate, uric acid, struvite, or cystine stones.

Diagnosis typically includes urine evaluation, blood tests for calcium, uric acid, and kidney function, and targeted imaging such as kidney ultrasound or CT KUB to determine stone size, location, and whether urine flow is blocked. Small stones are often managed medically with hydration and medical expulsion therapy, while larger or obstructing stones are coordinated promptly with urology for minimally invasive procedures.

Once the acute episode is resolved, we perform a metabolic stone work-up and provide tailored fluid and dietary guidance specific to your stone type so you can significantly reduce the risk of future stones.`,
    points: [
      { title: 'Diagnostic Imaging & Lab Work-Up', detail: 'Urinalysis, blood chemistry, ultrasound, CT KUB, and stone composition analysis to map size and cause.' },
      { title: 'Medical Expulsion & Pain Relief', detail: 'Targeted medications such as alpha-blockers, alkalising citrates, or thiazides matched to stone type.' },
      { title: 'Urology Procedural Coordination', detail: 'Timely referral for ESWL, ureteroscopy (URS/RIRS), or PCNL with complete clinical context when surgery is required.' },
      { title: '24-Hour Metabolic Assessment', detail: 'Detailed urine and serum evaluation for patients with recurrent, multiple, or early-onset kidney stones.' },
      { title: 'Stone-Specific Diet Counselling', detail: 'Practical advice on daily fluid volume, dietary salt, oxalate balance, animal protein, and safe calcium intake.' },
      { title: 'Long-Term Recurrence Prevention', detail: 'Periodic ultrasound checks and preventive medication adjustments to keep your kidneys stone-free.' },
    ],
    faqs: [
      { question: 'Can all kidney stones pass naturally without surgery?', answer: 'No. Many small stones (often under 4–5 mm) pass with hydration and medication, whereas larger stones, stones causing severe blockage or infection, or stones failing to pass usually require a urological procedure.' },
      { question: 'Should I stop eating calcium-rich foods if I have calcium stones?', answer: 'Usually no. Cutting dietary calcium too low can actually increase oxalate absorption and worsen stone risk. Maintaining normal dietary calcium while limiting excess salt and animal protein is generally recommended.' },
      { question: 'How much water should I drink to prevent kidney stones?', answer: 'Aiming for enough fluids to produce 2 to 2.5 litres of pale, clear urine daily is one of the single most effective ways to prevent stone formation — especially in warm climates.' },
      { question: 'Why see a nephrologist for kidney stones?', answer: 'While urologists remove obstructing stones procedurally, a nephrologist investigates the metabolic and chemical causes inside your body and protects your overall kidney function from stone-related damage.' },
    ],
    accent: '#710908',
    image: '/images/Kidney%20Stones.png',
    alt: 'Diagram of kidney stones within the renal pelvis and calyxes',
    suggestedFile: '/images/Kidney Stones.png',
  },

  'pediatric-kidney-diseases': {
    slug: 'pediatric-kidney-diseases',
    category: 'clinical',
    badge: 'Pediatric Nephrology',
    cardTitle: 'Pediatric Kidney Care',
    cardDesc: 'Gentle, family-centred evaluation and long-term care for childhood kidney conditions, UTIs, swelling, and growth.',
    title: 'Pediatric Kidney Diseases Care',
    subtitle: 'Compassionate, child-friendly kidney evaluation and long-term support to protect childhood growth and lifelong renal health.',
    seoTitle: 'Pediatric Kidney Disease Care in Vijayawada & Poranki',
    metaDescription: 'Child-friendly evaluation and management for pediatric nephrotic syndrome, urinary tract infections, congenital kidney anomalies, and childhood hypertension at Dr. Pavan Kidney Care.',
    intro: `Kidney conditions in infants, children, and adolescents differ significantly from adult kidney disease. While adult kidney problems are often linked to diabetes or long-standing hypertension, pediatric kidney diseases frequently stem from congenital differences present at birth, inherited conditions, childhood nephrotic syndrome, recurrent urinary tract infections, or post-infectious kidney inflammation.

Early symptoms in children can be subtle and easily mistaken for routine childhood illnesses. Parents should watch for morning puffiness around the eyes, swelling in the legs or tummy, pink, brown, or foamy urine, painful urination, sudden new bedwetting in an already toilet-trained child, unexplained fevers, poor appetite, persistent tiredness, or slower-than-expected height and weight growth.

At Dr. Pavan Kidney Care, children and their families are cared for in a calm, unhurried setting. Evaluation begins with a careful review of prenatal ultrasound records, growth charts, blood pressure (using child-appropriate cuffs), gentle urine and blood testing, and radiation-free kidney ultrasonography.

Treatment focuses not only on controlling protein leakage, infections, or blood pressure, but also on safeguarding normal growth, nutrition, schooling, and emotional wellbeing — with clear, practical instructions so parents feel confident managing care at home.`,
    points: [
      { title: 'Childhood Nephrotic Syndrome', detail: 'Careful steroid management, home urine-dipstick tracking, and relapse-prevention support for young patients.' },
      { title: 'Recurrent Childhood UTIs & Reflux', detail: 'Prompt diagnosis and imaging evaluation for urinary tract infections and vesicoureteral reflux (VUR).' },
      { title: 'Congenital & Genetic Screening', detail: 'Follow-up for antenatal hydronephrosis, single kidney, structural differences, and inherited kidney disorders.' },
      { title: 'Growth & Nutritional Monitoring', detail: 'Tracking height, weight, anaemia, and bone health to support healthy childhood development alongside renal care.' },
      { title: 'Pediatric Blood Pressure Care', detail: 'Accurate age- and height-adjusted blood pressure screening and gentle, kidney-safe management.' },
      { title: 'Parent Education & Guidance', detail: 'Clear, jargon-free guidance on safe medicines, hydration habits, vaccinations, and school-friendly routines.' },
    ],
    faqs: [
      { question: 'What are the most common signs of kidney trouble in children?', answer: 'Key warning signs include puffy eyelids in the morning, swollen feet or belly, pink/cola-coloured or foamy urine, burning urination, unexplained recurring fevers, high blood pressure, and poor growth or appetite.' },
      { question: 'Are childhood kidney conditions curable?', answer: 'Many childhood conditions — such as acute post-infectious nephritis or uncomplicated urinary infections — resolve completely, while childhood nephrotic syndrome and congenital issues can often be well controlled with timely specialist follow-up.' },
      { question: 'Does a child need painful tests to check kidney health?', answer: 'Initial screening relies mostly on painless urine tests, blood pressure checks, and radiation-free kidney ultrasound scans, with blood tests ordered only when clinically needed.' },
      { question: 'When should antenatal kidney findings seen during pregnancy be checked after birth?', answer: 'If a pregnancy ultrasound noted kidney swelling (hydronephrosis) or structural differences, a postnatal ultrasound and nephrology review should be done as advised soon after delivery to ensure healthy urine flow.' },
    ],
    accent: '#FB6603',
    image: '/images/pediatric-kidney-care.png',
    alt: 'Pediatric kidney care illustration for children and families',
    suggestedFile: '/images/pediatric-kidney-care.png',
  },

  dialysis: {
    slug: 'dialysis',
    category: 'clinical',
    badge: 'Dialysis Care',
    cardTitle: 'Dialysis Care',
    cardDesc: 'In-centre & doorstep home haemodialysis with portable RO machines, peritoneal dialysis, and 24/7/365 emergency support.',
    title: 'Dialysis Care',
    subtitle: 'In-centre haemodialysis, doorstep home haemodialysis, and peritoneal dialysis managed with clinical precision, comfort, and continuity.',
    seoTitle: 'Dialysis Care & Home Haemodialysis in Vijayawada & Poranki',
    metaDescription: 'Safe in-centre haemodialysis, doorstep home haemodialysis in Vijayawada with portable RO machines, peritoneal dialysis, and 24/7 emergency care at Dr. Pavan Kidney Care.',
    intro: `When the kidneys can no longer adequately filter waste products and excess fluid from the blood, dialysis serves as a vital, life-sustaining treatment that restores chemical balance and relieves symptoms such as breathlessness, swelling, nausea, and fatigue. At Dr. Pavan Kidney Care, dialysis is delivered as a carefully planned, dignified programme designed around patient safety and everyday quality of life.

With our dedicated dialysis programme serving patients from Vijayawada, Machilipatnam, and surrounding regions, we have now expanded our haemodialysis support right to your doorstep — introducing Home Dialysis in Vijayawada. With our portable RO (reverse osmosis) water purification systems and portable dialysis machines, eligible patients can undergo haemodialysis in the comfort and privacy of their own home — enjoying flexible scheduling that suits their lifestyle, strict hygienic standards, no hospital rush or waiting, less travel stress, and more quality time with family, all backed by 24/7 / 365 dialysis emergency care (Dialysis Helpline: 7842 930 155; Appointments: 7842 907 155, 7842 908 155).

Alongside doorstep home haemodialysis, we continue to support both in-centre haemodialysis at our Poranki and Machilipatnam centres and peritoneal dialysis (CAPD and APD). Every patient is guided individually to choose the modality that best suits their clinical condition, home environment, and work or travel needs.

Beyond the dialysis chair, Dr. Pavan Kumar oversees timely vascular access planning (such as AV fistula creation), regular dialysis adequacy (Kt/V) checks, anaemia and bone-mineral control, and practical nutrition plans so dialysis patients stay stronger and more active.`,
    points: [
      { title: 'Home Haemodialysis (Portable RO & Machine)', detail: 'Doorstep haemodialysis in Vijayawada with portable RO and dialysis equipment — comfort at home, flexible scheduling, private hygienic care, no hospital rush, and less travel stress.' },
      { title: 'In-Centre Haemodialysis', detail: 'Structured sessions with close monitoring of blood pressure, fluid removal, and comfort throughout treatment.' },
      { title: 'Peritoneal Dialysis (CAPD / APD)', detail: 'Home-based dialysis training, catheter care guidance, and ongoing remote and centre supervision.' },
      { title: '24/7 / 365 Dialysis Emergency Care', detail: 'Round-the-clock emergency dialysis support (Dialysis: 7842 930 155 · Appointments: 7842 907 155, 7842 908 155).' },
      { title: 'Vascular Access & Adequacy (Kt/V)', detail: 'Timely AV fistula evaluation, surveillance, and regular clearance assessments for effective dialysis.' },
      { title: 'Anaemia, Bone & Nutrition Support', detail: 'Targeted haemoglobin and mineral control with clear daily guidance on fluids, protein, potassium, and phosphorus.' },
    ],
    faqs: [
      { question: 'How does Home Haemodialysis in Vijayawada work?', answer: 'Our team brings portable RO (reverse osmosis) water purification and dialysis machines directly to your home, delivering personalised, hygienic haemodialysis without hospital queues, waiting, or travel stress — giving you flexible scheduling and more quality time with family.' },
      { question: 'What is the difference between haemodialysis and peritoneal dialysis?', answer: 'Haemodialysis filters blood through a dialysis machine (either at our centre or via our doorstep home haemodialysis service with portable RO), while peritoneal dialysis uses a soft abdominal catheter and sterile fluid exchanges performed daily at home.' },
      { question: 'Is 24/7 emergency dialysis support available, and how do I book?', answer: 'Yes — 24/7 / 365 dialysis emergency support is available. For dialysis enquiries call 7842 930 155, and for appointments call 7842 907 155 or 7842 908 155 (13-204, Beside SonoVision, Poranki, Vijayawada).' },
      { question: 'Why is early AV fistula creation recommended before starting haemodialysis?', answer: 'An AV fistula takes several weeks to mature so it can safely handle dialysis blood flow and carries far lower infection risk than temporary neck catheters.' },
    ],
    accent: '#A35E5D',
    image: '/images/dialysis-care.jpg',
    alt: 'Modern hemodialysis care with patient and specialist monitoring',
    suggestedFile: '/images/dialysis-care.jpg',
  },

  transplant: {
    slug: 'transplant',
    category: 'clinical',
    badge: 'Kidney Transplantation',
    cardTitle: 'Kidney Transplantation',
    cardDesc: 'Pre-transplant evaluation, donor work-up coordination, immunosuppression monitoring, and lifelong graft care.',
    title: 'Kidney Transplantation & Follow-Up Care',
    subtitle: 'Comprehensive pre-transplant evaluation and vigilant lifelong post-transplant care to protect your new kidney.',
    seoTitle: 'Kidney Transplant Evaluation & Follow-Up Care in Vijayawada & Poranki',
    metaDescription: 'Pre-transplant readiness, living & deceased donor guidance, immunosuppression level monitoring, and post-transplant nephrology care at Dr. Pavan Kidney Care.',
    intro: `For eligible patients with advanced chronic kidney disease or kidney failure, a kidney transplant often offers the best long-term outlook for energy, freedom from routine dialysis, and overall quality of life. Successful transplantation is a long-term partnership — beginning well before surgery with thorough medical evaluation and continuing for life with careful post-transplant follow-up.

Before transplantation, both recipient and potential living donor undergo rigorous blood and tissue typing (HLA matching), antibody screening, cardiac and infection clearance, and holistic fitness assessments. Whether preparing for a living-donor transplant (which can sometimes be scheduled pre-emptively before dialysis starts) or navigating the deceased-donor registry, patients need clear, honest guidance at every step.

After transplant surgery, the body's immune system naturally views the donated kidney as foreign tissue, making daily anti-rejection (immunosuppressive) medications essential for as long as the transplanted kidney functions. Balancing enough immunosuppression to prevent rejection while avoiding infections, high blood pressure, high cholesterol, or post-transplant diabetes requires experienced nephrology oversight.

At Dr. Pavan Kidney Care, Dr. Pavan Kumar provides dedicated pre-transplant work-up and structured post-transplant follow-up right in Poranki and Machilipatnam — so transplant recipients from across Andhra Pradesh do not have to travel long distances for routine drug-level checks, rejection surveillance, and lifelong graft protection.`,
    points: [
      { title: 'Pre-Transplant Recipient Work-Up', detail: 'Comprehensive fitness, cardiac, infection, and immunological readiness evaluation ahead of transplant surgery.' },
      { title: 'Living & Deceased Donor Guidance', detail: 'Clear education on compatible living-donor evaluation, pre-emptive transplant timing, and waiting-list protocols.' },
      { title: 'Immunosuppression Monitoring', detail: 'Regular tracking of tacrolimus, cyclosporine, and mycophenolate levels with precise dose adjustments.' },
      { title: 'Early Rejection Surveillance', detail: 'Close monitoring of serum creatinine, eGFR, and urine protein to spot early acute or chronic rejection.' },
      { title: 'Infection & Metabolic Screening', detail: 'Proactive checks for post-transplant infections (such as CMV or BK virus), blood sugar, and blood pressure.' },
      { title: 'Local Continuity of Care', detail: 'Reliable specialist follow-up close to home in Andhra Pradesh coordinated with your surgical transplant centre.' },
    ],
    faqs: [
      { question: 'How long do I need to take anti-rejection medications after a kidney transplant?', answer: 'Immunosuppressive medications must be taken every single day for as long as the transplanted kidney is working. Missing doses greatly increases the risk of organ rejection.' },
      { question: 'What is the difference between a living donor and a deceased donor kidney transplant?', answer: 'A living donor kidney comes from a healthy, medically cleared relative or compatible donor and often works immediately with longer average graft survival; a deceased donor kidney comes from a registered donor via the transplant waiting list.' },
      { question: 'How often are follow-up visits needed after a kidney transplant?', answer: 'Visits and blood tests are frequent during the first few months after surgery, then gradually space out to regular scheduled check-ups every few months once kidney function and medication levels are stable.' },
      { question: 'What warning signs require urgent contact after a kidney transplant?', answer: 'Contact your nephrologist right away if you develop a fever, pain or tenderness over the transplanted kidney, a sudden drop in urine output, rapid weight gain/swelling, or rising blood pressure.' },
    ],
    accent: '#710908',
    image: '/images/kidney-transplantation.png',
    alt: 'Kidney transplantation diagram showing damaged kidneys, transplanted kidney, and bladder',
    suggestedFile: '/images/kidney-transplantation.png',
  },

  'interventional-nephrology': {
    slug: 'interventional-nephrology',
    category: 'clinical',
    badge: 'Interventional Care',
    cardTitle: 'Interventional Nephrology',
    cardDesc: 'Minimally invasive, ultrasound- and imaging-guided procedures for dialysis access, tunneled catheters, and kidney biopsy.',
    title: 'Interventional Nephrology & Dialysis Access Procedures',
    subtitle: 'Minimally invasive, image-guided procedures to establish, maintain, and rescue dialysis access and diagnose kidney disease safely.',
    seoTitle: 'Interventional Nephrology Procedures in Vijayawada & Poranki',
    metaDescription: 'Minimally invasive Interventional Nephrology in Poranki, Vijayawada — AV fistula angioplasty, thrombectomy, tunneled dialysis catheter (Permacath) insertion, and ultrasound-guided kidney biopsy.',
    intro: `Interventional Nephrology is a specialised branch of kidney medicine focused on performing minimally invasive, real-time image-guided procedures using ultrasound and imaging guidance. Rather than waiting for fragmented surgical referrals or undergoing open surgery, patients receive timely, targeted procedures directly coordinated with their kidney care team.

At Dr. Pavan Kidney Care, Interventional Nephrology supports two essential areas of patient care: maintaining reliable vascular access for haemodialysis patients and obtaining precise diagnostic tissue samples when kidney disease requires microscopic clarity. Whether a patient needs a tunneled dialysis catheter placed promptly, a narrowing AV fistula widened before it fails, or an ultrasound-guided percutaneous kidney biopsy, every procedure is carefully planned around patient safety and comfort.

Before any intervention, our team reviews blood counts, coagulation profiles, and blood-thinner medications to minimise bleeding risk, and explains each step in clear language. During the procedure, continuous vital-sign monitoring and live ultrasound guidance allow pinpoint accuracy with minimal trauma to surrounding tissue.

Afterward, structured post-procedure observation — including bed rest and serial urine and vitals monitoring after kidney biopsy, or thrill and site checks after vascular access procedures — helps catch potential complications early, prevent emergency hospitalisations, and extend the life of your dialysis lifeline.`,
    points: [
      { title: 'AV Fistula & Graft Angioplasty', detail: 'Minimally invasive balloon dilation to widen narrowed vessels (stenosis) and restore adequate dialysis blood flow.' },
      { title: 'Access Thrombectomy (Clot Removal)', detail: 'Prompt clot clearance to rescue blocked AV fistulas or grafts and avoid complete access loss.' },
      { title: 'Tunneled Catheter (Permacath) Insertion', detail: 'Image-guided placement of cuffed central venous catheters for immediate or bridge haemodialysis.' },
      { title: 'Ultrasound-Guided Kidney Biopsy', detail: 'Safe, real-time ultrasound-guided needle sampling to diagnose nephrotic syndrome, glomerulonephritis, AKI, or graft rejection.' },
      { title: 'Vessel Mapping & Fistula Maturation', detail: 'Pre-procedural ultrasound vein mapping and balloon-assisted maturation when fistulas need support to develop.' },
      { title: 'Pre/Post-Procedure Safety & Surveillance', detail: 'Coagulation and medication review beforehand, followed by vitals monitoring and routine thrill/bruit access surveillance.' },
    ],
    faqs: [
      { question: 'What is Interventional Nephrology?', answer: 'Interventional Nephrology uses minimally invasive, ultrasound- and imaging-guided techniques to place and maintain dialysis access (such as tunneled catheters and AV fistula angioplasty) and perform percutaneous kidney biopsies without major open surgery.' },
      { question: 'Why is angioplasty needed for an AV fistula or graft?', answer: 'Over time, high blood flow and repeated dialysis needles can cause scar-tissue narrowing (stenosis) inside the vessel. Balloon angioplasty gently widens the narrowed segment so dialysis remains effective and the access does not clot.' },
      { question: 'Is an ultrasound-guided kidney biopsy painful or risky?', answer: 'The biopsy is performed under local anaesthesia using real-time ultrasound guidance to avoid major blood vessels. You may feel brief pressure, followed by 2 to 4 hours of monitored bed rest to ensure there is no bleeding.' },
      { question: 'When is a tunneled dialysis catheter (Permacath) used?', answer: 'A tunneled cuffed catheter is placed in a central vein (usually in the neck) when haemodialysis is needed right away, while waiting for a new AV fistula to mature, or when a fistula or graft is not feasible.' },
    ],
    accent: '#FB6603',
    image: '/images/interventional-nephrology.png',
    alt: 'Ultrasound-guided percutaneous kidney biopsy and interventional nephrology procedure diagram',
    suggestedFile: '/images/interventional-nephrology.png',
  },

  /* ════════════════════════════════════════════════════════════════════
     11–14. DIAGNOSTIC & IMAGING SERVICES
     ════════════════════════════════════════════════════════════════════ */
  'ct-scan': {
    slug: 'ct-scan',
    category: 'diagnostic',
    badge: 'CT Scan',
    cardTitle: 'CT (Computed Tomography) Scan',
    cardDesc: 'High-resolution cross-sectional imaging for detailed assessment of kidneys, urinary tract, and abdomen.',
    title: 'CT Scan: Detailed Cross-Sectional Imaging for Informed Clinical Decisions',
    subtitle: 'CT imaging provides detailed cross-sectional views of internal organs and structures, supporting accurate assessment of kidney-related and abdominal conditions. At Dr. Pavan Kidney Care, CT scans are recommended only when clinically appropriate and interpreted in the context of your complete medical history.',
    seoTitle: 'CT Scan Services in Vijayawada & Poranki',
    metaDescription: 'CT imaging at Dr. Pavan Kidney Care supports detailed evaluation of kidneys, abdomen, and related structures through cross-sectional imaging guided by clinical need.',
    intro: `A CT, or Computed Tomography, scan is an advanced imaging examination that uses X-ray technology and computer processing to create detailed cross-sectional images of the body. Unlike a standard X-ray, which produces a single flat image, a CT scan captures multiple image "slices" that allow doctors to examine organs, blood vessels, bones, and soft tissues from different angles.

In kidney care, CT imaging may be used to assess structural abnormalities, kidney stones, blockages, cysts, masses, infections, trauma-related concerns, and certain vascular conditions. It can also support the evaluation of abdominal organs and urinary-tract structures when clinical symptoms or initial investigations require a more detailed view. CT is particularly useful because it can identify disease or injury across multiple regions of the body with greater anatomical detail than conventional X-ray imaging.

A CT scan may be advised when a patient presents with persistent or unexplained abdominal or flank pain, suspected kidney stones, urinary obstruction, recurrent infections, unexplained blood in urine, suspected masses or cysts, or when an initial ultrasound or X-ray does not provide sufficient diagnostic clarity. The decision to perform a CT scan is always based on the patient's symptoms, medical history, prior reports, and the specific clinical question that needs to be answered.

One of the key advantages of CT imaging is speed and diagnostic detail. The examination is non-invasive and painless, and the resulting images can help doctors identify the location, size, and nature of an abnormality more precisely. This supports treatment planning, follow-up assessment, and timely clinical decision-making.

Because CT uses ionising radiation, it is recommended only when the expected clinical benefit outweighs the exposure. At Dr. Pavan Kidney Care, imaging decisions are made responsibly, with attention to appropriate indications, patient safety, and the need to avoid unnecessary repeat scans. Depending on the examination, contrast may be used to improve visibility of certain structures; this will be explained before the scan, along with any preparation requirements and safety considerations.`,
    points: [
      { title: 'Kidney & Urinary Tract Assessment', detail: 'Detailed evaluation of kidney stones, blockages, cysts, masses, and structural abnormalities across the urinary system.' },
      { title: 'Abdominal Cross-Sectional Imaging', detail: 'Multi-slice imaging of abdominal organs with greater anatomical detail than conventional X-ray.' },
      { title: 'Contrast-Enhanced Imaging', detail: 'When clinically indicated, contrast may be used to improve visibility — with kidney function and suitability assessed beforehand.' },
      { title: 'Rapid & Non-Invasive', detail: 'Quick, painless examination that supports timely clinical decisions without surgical intervention.' },
      { title: 'Responsible Radiation Use', detail: 'CT is recommended only when the diagnostic benefit outweighs the exposure, with attention to patient safety.' },
      { title: 'Integrated Clinical Interpretation', detail: 'All CT findings are interpreted alongside your symptoms, medical history, and prior reports for a complete clinical picture.' },
    ],
    faqs: [
      { question: 'Is a CT scan painful?', answer: 'No. A CT scan is non-invasive and painless. Some patients may need to remain still for a short period, and contrast-based scans may involve an injection.' },
      { question: 'Does a CT scan use radiation?', answer: 'Yes. CT uses X-ray radiation, which is why it is recommended only when clinically justified and when the diagnostic benefit outweighs the exposure.' },
      { question: 'Can CT detect kidney stones?', answer: 'CT imaging can help assess kidney stones, urinary obstruction, and related structural concerns, depending on the clinical situation.' },
      { question: 'Do I need preparation before a CT scan?', answer: 'Preparation depends on the type of scan and whether contrast is required. Our team will provide clear instructions before your appointment.' },
    ],
    accent: '#710908',
    image: '/images/a_clean_high_resolution_product_style_rendering_o.png',
    alt: 'CT scan machine in a modern clinical setting',
    suggestedFile: '/images/a_clean_high_resolution_product_style_rendering_o.png',
  },

  ultrasonography: {
    slug: 'ultrasonography',
    category: 'diagnostic',
    badge: 'USG',
    cardTitle: 'USG (Ultrasonography)',
    cardDesc: 'Radiation-free ultrasound imaging for kidney, urinary-tract, abdominal, and soft-tissue evaluation.',
    title: 'Ultrasound Imaging: Clear Answers Without Radiation',
    subtitle: 'Ultrasonography uses sound waves to create real-time images of internal organs and tissues. It is a safe, non-invasive imaging method commonly used to assess the kidneys, urinary tract, abdomen, and related structures.',
    seoTitle: 'USG / Ultrasound Scan Services in Vijayawada & Poranki',
    metaDescription: 'Ultrasound imaging for kidney, urinary tract, abdominal, and soft-tissue evaluation at Dr. Pavan Kidney Care, Vijayawada.',
    intro: `Ultrasonography, commonly known as USG or ultrasound scanning, is a non-invasive imaging technique that uses high-frequency sound waves to produce real-time images of organs, tissues, and fluid-filled structures. A small handheld device called a transducer sends sound waves into the body; the returning echoes are processed to create images on a monitor. Because it does not use ionising radiation, ultrasound is widely used for repeated assessments and for patients who require a radiation-free imaging option.

In nephrology and kidney care, ultrasound is frequently used to evaluate kidney size, shape, and position; identify cysts, stones, swelling, or structural abnormalities; assess urinary-tract obstruction; and monitor known kidney conditions over time. It can also support evaluation of the bladder, prostate-related concerns in appropriate cases, abdominal organs, and fluid collections when clinically relevant.

An ultrasound scan may be recommended for symptoms such as flank or abdominal pain, recurrent urinary infections, blood in urine, reduced urine output, swelling, suspected kidney stones, abnormal kidney-function reports, or known kidney disease requiring periodic monitoring. It is also useful as a first-line imaging test because it provides immediate visual information without exposing the patient to radiation.

The main advantages of ultrasound are safety, accessibility, real-time imaging, and patient comfort. The procedure is generally painless, does not require ionising radiation, and can often be completed quickly. For many kidney and abdominal concerns, ultrasound provides valuable initial information that helps the nephrologist decide whether further imaging, laboratory testing, or specialist intervention is required.

At Dr. Pavan Kidney Care, ultrasound findings are interpreted alongside your symptoms, medical history, blood tests, urine reports, and prior imaging. This integrated approach helps ensure that imaging is not viewed in isolation, but becomes part of a clear, clinically meaningful diagnosis and treatment plan. Depending on the area being examined, you may be asked to follow simple preparation instructions, such as maintaining a full bladder for certain urinary-tract assessments.`,
    points: [
      { title: 'Kidney Assessment', detail: 'Evaluate kidney size, shape, position, cysts, stones, swelling, and structural abnormalities in real time.' },
      { title: 'Urinary Tract Evaluation', detail: 'Assess obstruction, bladder concerns, and prostate-related issues where clinically relevant.' },
      { title: 'Radiation-Free Imaging', detail: 'Safe, non-invasive imaging that uses sound waves — suitable for repeated assessments without radiation exposure.' },
      { title: 'Abdominal & Soft-Tissue Imaging', detail: 'Evaluate abdominal organs, fluid collections, and soft-tissue structures when symptoms require investigation.' },
      { title: 'Real-Time Visualisation', detail: 'Immediate visual information that supports first-line clinical decisions and monitoring.' },
      { title: 'Integrated Clinical Interpretation', detail: 'All findings interpreted alongside symptoms, lab results, and prior imaging for a complete diagnostic picture.' },
    ],
    faqs: [
      { question: 'Is ultrasound safe?', answer: 'Yes. Ultrasound uses sound waves rather than ionising radiation and is considered a safe, non-invasive imaging method.' },
      { question: 'How long does an ultrasound take?', answer: 'Most ultrasound examinations are completed within a short time, although the duration depends on the area being scanned and the clinical requirement.' },
      { question: 'Do I need to prepare for a kidney ultrasound?', answer: 'Preparation may vary. For some urinary-tract or pelvic assessments, a full bladder may be required. Our team will guide you before the scan.' },
      { question: 'Can ultrasound detect kidney stones?', answer: 'Ultrasound can identify many kidney stones and signs of urinary obstruction, though CT may be advised in certain situations when more detailed imaging is required.' },
    ],
    accent: '#FB6603',
    image: '/images/a_clean_studio_style_product_medical_equipment_re.png',
    alt: 'Ultrasound probe being used for diagnostic imaging',
    suggestedFile: '/images/a_clean_studio_style_product_medical_equipment_re.png',
  },

  'digital-x-ray': {
    slug: 'digital-x-ray',
    category: 'diagnostic',
    badge: 'Digital X-ray',
    cardTitle: 'Digital X-ray',
    cardDesc: 'Quick digital radiographic imaging for initial assessment of bones, chest, abdomen, and selected urinary concerns.',
    title: 'Digital X-ray: Fast, Reliable Imaging for Essential Diagnosis',
    subtitle: 'Digital X-ray imaging provides quick visual assessment of bones, chest structures, and selected abdominal or urinary-tract concerns. It remains an essential first-line diagnostic tool when a rapid, accessible evaluation is required.',
    seoTitle: 'Digital X-ray Services in Vijayawada & Poranki',
    metaDescription: 'Digital X-ray imaging for quick assessment of bones, chest, abdomen, and urinary-tract-related concerns at Dr. Pavan Kidney Care.',
    intro: `Digital X-ray, or digital radiography, is an imaging technique that uses a controlled amount of X-ray radiation to create images of the internal structures of the body. It is commonly used to assess bones, joints, the chest, and selected abdominal or urinary-tract-related concerns. Unlike conventional film-based radiography, digital systems capture images electronically, allowing efficient review, storage, and sharing of reports.

In a kidney-care setting, an X-ray may be used as part of the initial assessment for certain urinary-tract concerns, abdominal symptoms, or musculoskeletal complaints. It can help identify structural abnormalities, foreign objects, and certain forms of damage or anatomical variation. However, X-ray findings are always interpreted alongside clinical symptoms and, where necessary, followed by ultrasound, CT, or laboratory investigations for a more complete assessment.

A digital X-ray may be advised for persistent back or flank pain, suspected bone or joint injury, chest-related symptoms, certain abdominal concerns, or as part of a broader diagnostic work-up. Because it is quick, widely available, and non-invasive, it is often used when a fast initial image is needed to guide the next step in care.

The primary advantages of digital X-ray are speed, convenience, and diagnostic usefulness. The examination is painless, typically completed quickly, and produces digital images that can be reviewed by the treating doctor and retained for future comparison.

At Dr. Pavan Kidney Care, X-ray imaging is recommended judiciously, with attention to clinical indication and radiation safety. Our team explains the purpose of the scan, any preparation required, and how the findings will contribute to your overall diagnosis and treatment plan. Digital imaging also makes it easier to maintain a record of your reports for continuity of care.`,
    points: [
      { title: 'Quick Initial Assessment', detail: 'Fast, non-invasive imaging when a rapid first-line evaluation is needed for bones, chest, or abdominal concerns.' },
      { title: 'Digital Image Capture', detail: 'Electronic capture allows efficient review, storage, and sharing — replacing conventional film-based systems.' },
      { title: 'Bone & Joint Evaluation', detail: 'Assessment of suspected fractures, joint injuries, and musculoskeletal complaints with clear imaging.' },
      { title: 'Chest & Abdominal Imaging', detail: 'Support for chest-related symptoms, certain abdominal concerns, and selected urinary-tract evaluations.' },
      { title: 'Judicious Radiation Use', detail: 'Recommended only when clinically appropriate, with modern digital systems designed for reasonable radiation doses.' },
      { title: 'Continuity of Records', detail: 'Digital reports retained for future comparison, supporting long-term monitoring and follow-up care.' },
    ],
    faqs: [
      { question: 'Is a digital X-ray safe?', answer: 'Digital X-ray uses a controlled amount of ionising radiation. It is recommended when clinically appropriate, and modern digital systems are designed to produce diagnostic-quality images at reasonable radiation doses.' },
      { question: 'Is an X-ray painful?', answer: 'No. The procedure is painless and non-invasive. You may be asked to hold a specific position briefly while the image is captured.' },
      { question: 'Can an X-ray detect kidney stones?', answer: 'Some kidney stones are visible on X-ray, but many are not. Ultrasound or CT may be recommended depending on the clinical situation.' },
      { question: 'How soon will I receive my report?', answer: 'Digital images are available quickly for review. Report timing depends on the examination and the treating doctor\'s assessment requirements.' },
    ],
    accent: '#A35E5D',
    image: '/images/a_clean_isolated_product_medical_equipment_render.png',
    alt: 'Digital X-ray imaging display in a medical facility',
    suggestedFile: '/images/a_clean_isolated_product_medical_equipment_render.png',
  },

  'advanced-hormone-assays': {
    slug: 'advanced-hormone-assays',
    category: 'diagnostic',
    badge: 'Hormone Assays',
    cardTitle: 'Advanced Hormone Assays',
    cardDesc: 'Precision laboratory testing for thyroid, adrenal, metabolic, and kidney-related hormonal evaluation.',
    title: 'Advanced Hormone Assays for Clearer Clinical Answers',
    subtitle: 'Hormones influence metabolism, blood pressure, fluid balance, energy levels, and kidney health. Advanced hormone assays provide precise laboratory insights that support accurate diagnosis, monitoring, and personalised treatment planning.',
    seoTitle: 'Advanced Hormone Assays in Vijayawada & Poranki',
    metaDescription: 'Advanced hormone testing for thyroid, metabolic, adrenal, and kidney-related endocrine evaluation at Dr. Pavan Kidney Care, Vijayawada.',
    intro: `Hormones are chemical messengers produced by glands such as the thyroid, adrenal glands, pancreas, and kidneys. They regulate essential functions including metabolism, blood pressure, fluid and electrolyte balance, growth, energy levels, and the body's response to stress. When hormone levels become too high or too low, symptoms may be subtle at first but can significantly affect overall health and disease progression.

Advanced hormone assays are specialised laboratory tests that measure the levels of specific hormones or related markers in blood, urine, or other samples. In kidney and metabolic care, hormone testing may be used to evaluate thyroid function, adrenal disorders, electrolyte and blood-pressure abnormalities, diabetes-related metabolic concerns, and certain kidney-related endocrine imbalances. Accurate hormone assessment helps clinicians understand not only whether a hormone is abnormal, but also how it may be contributing to a patient's broader clinical picture.

These tests may be recommended for symptoms such as unexplained fatigue, weight changes, palpitations, heat or cold intolerance, abnormal blood pressure, electrolyte disturbances, recurrent weakness, menstrual or fertility-related concerns, or abnormal kidney-function findings. They are also valuable for monitoring known thyroid, adrenal, metabolic, or kidney-related endocrine conditions over time.

The advantage of advanced hormone assays lies in their ability to provide objective, measurable information. Rather than relying only on symptoms, clinicians can use laboratory values to confirm or rule out suspected conditions, assess severity, guide medication decisions, and monitor treatment response. When interpreted alongside kidney-function tests, imaging, and clinical examination, hormone assays help create a more complete and personalised care plan.

At Dr. Pavan Kidney Care, hormone testing is recommended based on individual clinical need — not as a routine, one-size-fits-all panel. Your doctor will explain which tests are relevant, why they are being advised, and how the results will influence your treatment or follow-up plan. Because hormone levels can vary with time of day, medication use, stress, illness, and other factors, appropriate test timing and clinical interpretation are essential for reliable results.`,
    points: [
      { title: 'Thyroid Function Testing', detail: 'Evaluation of thyroid hormones to assess hypo- or hyperthyroidism and their impact on metabolism and kidney health.' },
      { title: 'Adrenal & Cortisol Assessment', detail: 'Testing for adrenal disorders that can affect blood pressure, electrolyte balance, and overall kidney function.' },
      { title: 'Metabolic & Diabetes Evaluation', detail: 'Hormone assays supporting the assessment of diabetes-related metabolic concerns and insulin-related markers.' },
      { title: 'Kidney-Related Endocrine Testing', detail: 'Evaluation of hormones directly linked to kidney function — including parathyroid hormone and erythropoietin-related markers.' },
      { title: 'Individualised Test Selection', detail: 'Tests recommended based on your specific clinical picture — not routine panels — ensuring relevance and accuracy.' },
      { title: 'Clinical Interpretation', detail: 'Results interpreted alongside kidney-function tests, imaging, and examination for a complete, personalised care plan.' },
    ],
    faqs: [
      { question: 'What are hormone assays?', answer: 'Hormone assays are laboratory tests that measure specific hormones or related markers to help diagnose, monitor, and manage endocrine or metabolic conditions.' },
      { question: 'Why would a kidney patient need hormone testing?', answer: 'Hormones can affect blood pressure, fluid balance, metabolism, and kidney function. Testing may be advised when symptoms or reports suggest a thyroid, adrenal, metabolic, or kidney-related endocrine concern.' },
      { question: 'Do hormone tests require fasting?', answer: 'It depends on the specific test. Some hormone assays require fasting or timing at a particular point in the day, while others do not. Our team will provide clear instructions before sample collection.' },
      { question: 'How are abnormal hormone results treated?', answer: 'Treatment depends on the underlying cause, the specific hormone involved, symptom severity, and overall health status. Results are interpreted clinically and may lead to medication, lifestyle guidance, further testing, or specialist follow-up.' },
    ],
    accent: '#710908',
    image: '/images/Mindray%20BS-3000%20Analyzer%20Workstation.png',
    alt: 'Medical laboratory analyzer workstation for hormone testing',
    suggestedFile: '/images/Mindray BS-3000 Analyzer Workstation.png',
  },

  /* ════════════════════════════════════════════════════════════════════
     15–18. CORE MEDICAL SPECIALTIES
     ════════════════════════════════════════════════════════════════════ */
  nephrology: {
    slug: 'nephrology',
    category: 'specialty',
    iconKey: 'Activity',
    badge: 'Core Specialty',
    cardTitle: 'Nephrology',
    cardDesc: 'Super-speciality medical care for kidney function, hypertension, glomerular disease, dialysis, and transplant follow-up.',
    title: 'Nephrology: Super-Speciality Medical Kidney Care',
    subtitle: 'Expert medical diagnosis and long-term management of kidney function, fluid and electrolyte balance, dialysis, and transplantation.',
    seoTitle: 'Nephrology Department in Vijayawada & Poranki | Dr. Pavan Kidney Care',
    metaDescription: 'DM-qualified Nephrology care in Poranki, Vijayawada for CKD, AKI, nephrotic syndrome, diabetic kidney disease, dialysis, and kidney transplant follow-up.',
    intro: `Nephrology is the medical super-speciality dedicated to understanding how the kidneys filter blood, regulate electrolytes and acid-base balance, control blood pressure, and support red blood cell and bone health. Unlike surgical specialties, nephrology focuses on non-surgical, medication- and lifestyle-based preservation of kidney function as well as renal replacement therapies when kidneys fail.

Led by Dr. Pavan Kumar (MBBS, MD, DM — Nephrology), our Nephrology department provides focused evaluation for both sudden and chronic kidney conditions — spanning Chronic Kidney Disease (CKD), Acute Kidney Injury (AKI), Nephrotic Syndrome, Diabetic Kidney Disease, resistant hypertension, kidney infections, and pediatric kidney disorders.

When advanced kidney disease requires dialysis or kidney transplantation, our nephrologists manage haemodialysis and peritoneal dialysis programmes, coordinate timely vascular access, and oversee lifelong post-transplant immunosuppression and graft monitoring.

Every patient receives unhurried explanations of lab trends, safe medication reviews, and tailored nutritional planning so families across Andhra Pradesh can make confident, informed decisions.`,
    points: [
      { title: 'Chronic & Acute Kidney Care', detail: 'Comprehensive medical management for CKD Stages 1–5 and urgent recovery protocols for Acute Kidney Injury.' },
      { title: 'Glomerular & Proteinuric Disease', detail: 'Diagnosis and targeted immunotherapy for nephrotic syndrome, glomerulonephritis, and autoimmune kidney disorders.' },
      { title: 'Diabetic & Hypertensive Kidney Care', detail: 'Renoprotective treatment plans combining modern diabetic therapies with kidney-safe blood pressure control.' },
      { title: 'Dialysis Programme Leadership', detail: 'Precision oversight of in-centre haemodialysis, home peritoneal dialysis, and AV fistula planning.' },
      { title: 'Transplant Evaluation & Follow-Up', detail: 'Pre-transplant readiness and lifelong anti-rejection monitoring close to home.' },
      { title: 'Electrolyte & Acid-Base Medicine', detail: 'Targeted correction of sodium, potassium, calcium, phosphate, and metabolic imbalances.' },
    ],
    faqs: [
      { question: 'What is the difference between a nephrologist and a urologist?', answer: 'A nephrologist is a medical kidney specialist who treats kidney function, high blood pressure, glomerular diseases, dialysis, and transplant follow-up with medicines and therapy. A urologist is a surgical specialist who treats mechanical urinary-tract problems such as stones, blockages, and prostate conditions.' },
      { question: 'When should I consult a nephrologist?', answer: 'You should consult a nephrologist if you have rising creatinine or low eGFR, protein or blood in your urine, uncontrolled blood pressure, diabetes with kidney changes, recurring kidney stones, or significant swelling.' },
      { question: 'Do nephrologists perform surgery?', answer: 'No. Nephrologists manage kidney diseases medically and oversee dialysis and transplant care, working closely with urology and surgical teams whenever an operation is required.' },
      { question: 'What qualifications does Dr. Pavan Kumar hold in Nephrology?', answer: 'Dr. Pavan Kumar holds MBBS, MD in General Medicine, and DM in Nephrology — the highest super-speciality qualification in kidney medicine — with over 11 years of clinical experience.' },
    ],
    accent: '#710908',
    image: '/images/specialty-nephrology.png',
    alt: 'Nephrology super-speciality department visual',
    suggestedFile: '/images/specialty-nephrology.png',
  },

  urology: {
    slug: 'urology',
    category: 'specialty',
    iconKey: 'Stethoscope',
    badge: 'Core Specialty',
    cardTitle: 'Urology',
    cardDesc: 'Diagnostic and surgical care for urinary tract blockages, kidney stones, prostate health, and structural conditions.',
    title: 'Urology: Structural & Surgical Urinary Tract Care',
    subtitle: 'Focused evaluation and procedural coordination for kidney stones, urinary obstructions, bladder health, and urological conditions.',
    seoTitle: 'Urology & Urinary Tract Care in Vijayawada & Poranki',
    metaDescription: 'Coordinated urology evaluation for kidney stones, urinary tract obstruction, prostate enlargement, and structural urinary conditions at Dr. Pavan Kidney Care.',
    intro: `Urology focuses on the structural, mechanical, and surgical health of the urinary tract — encompassing the kidneys, ureters, bladder, and urethra — as well as male reproductive health. Whenever urine flow is physically obstructed by a stone, stricture, enlarged prostate, or anatomical condition, timely urological care helps relieve pain, restore drainage, and protect the kidneys from back-pressure damage.

At Dr. Pavan Kidney Care, nephrology and urology work hand in hand. When diagnostic ultrasound, CT KUB, or X-ray reveals an obstructing kidney stone, hydronephrosis (kidney swelling from blocked urine flow), urinary retention, or structural urinary abnormalities, patients receive coordinated urological assessment without fragmented care.

Our integrated workflow bridges procedural resolution with long-term medical kidney protection: after urological stone removal or obstruction relief, nephrology evaluation helps uncover metabolic triggers and prevents future stones or infection-related kidney injury.`,
    points: [
      { title: 'Kidney & Ureteric Stones', detail: 'Imaging evaluation and coordinated minimally invasive removal options such as URS, RIRS, PCNL, or lithotripsy.' },
      { title: 'Urinary Obstruction Relief', detail: 'Prompt assessment of hydronephrosis, ureteric strictures, and blocked urine flow to safeguard kidney function.' },
      { title: 'Prostate & Bladder Health', detail: 'Evaluation of enlarged prostate (BPH), incomplete bladder emptying, and urinary retention affecting kidney health.' },
      { title: 'Blood in Urine (Haematuria)', detail: 'Structured diagnostic work-up using ultrasound, CT, and specialist review to identify underlying urinary causes.' },
      { title: 'Congenital & Structural Issues', detail: 'Collaborative assessment of anatomical urinary-tract variations in children and adults.' },
      { title: 'Post-Procedure Kidney Protection', detail: 'Seamless transition back to metabolic prevention and renal function monitoring after surgical care.' },
    ],
    faqs: [
      { question: 'How do I know if I need a urologist or a nephrologist?', answer: 'Problems involving physical blockages — such as large kidney stones, trouble passing urine, prostate enlargement, or urinary tract surgery — are handled by a urologist, while declining kidney function, protein leakage, dialysis, and medical kidney disease are managed by a nephrologist. Both specialties frequently collaborate.' },
      { question: 'Can a blocked ureter from a kidney stone damage my kidney?', answer: 'Yes. If a stone blocks urine flow for too long or causes an infection behind the blockage, pressure builds up inside the kidney and can cause acute kidney injury, requiring prompt urological relief.' },
      { question: 'What tests are commonly done before seeing a urologist?', answer: 'Doctors typically review urinalysis, urine culture, serum creatinine, and imaging such as a kidney-bladder ultrasound (USG KUB) or CT KUB.' },
      { question: 'Do all kidney stones need urological surgery?', answer: 'No. Smaller stones often pass naturally with medical therapy, whereas larger, impacted, or infection-associated stones generally benefit from minimally invasive urological procedures.' },
    ],
    accent: '#FB6603',
    image: '/images/specialty-urology.png',
    alt: 'Urology department urinary tract care visual',
    suggestedFile: '/images/specialty-urology.png',
  },

  'general-medicine': {
    slug: 'general-medicine',
    category: 'specialty',
    iconKey: 'HeartPulse',
    badge: 'Core Specialty',
    cardTitle: 'General Medicine',
    cardDesc: 'Comprehensive adult healthcare for diabetes, hypertension, infections, and early multi-system screening.',
    title: 'General Medicine: Whole-Body Internal Medicine & Preventive Care',
    subtitle: 'Comprehensive non-surgical adult medical care addressing diabetes, blood pressure, infections, and systemic conditions linked to kidney health.',
    seoTitle: 'General Medicine & Internal Medicine in Vijayawada & Poranki',
    metaDescription: 'Comprehensive General Medicine care for diabetes, hypertension, fever, metabolic disorders, and preventive health screening at Dr. Pavan Kidney Care.',
    intro: `General Medicine (Internal Medicine) forms the foundation of adult healthcare, taking a whole-body view of how cardiovascular, metabolic, endocrine, infectious, and renal systems interact. Because chronic conditions such as diabetes, hypertension, thyroid disorders, and systemic infections are major drivers of kidney stress, strong internal medicine care is often the first line of defence for lifelong kidney protection.

With Dr. Pavan Kumar's MD in General Medicine alongside his DM in Nephrology, patients benefit from integrated medical evaluation that looks at the complete health picture rather than treating isolated lab numbers. Whether managing newly diagnosed diabetes, controlling stubborn blood pressure, investigating prolonged fever or fatigue, or evaluating electrolyte disturbances, every consultation connects general medical health with organ protection.

General Medicine also plays a central role in preventive screening and medication safety — reviewing multi-drug prescriptions across heart, sugar, thyroid, and pain conditions to prevent unwanted drug interactions and protect kidney longevity.`,
    points: [
      { title: 'Diabetes & Metabolic Care', detail: 'Holistic management of Type 1 and Type 2 diabetes, lipid disorders, and metabolic syndrome.' },
      { title: 'Hypertension & Heart Risk', detail: 'Evidence-based blood pressure evaluation and cardiovascular risk reduction integrated with renal protection.' },
      { title: 'Acute Infections & Fevers', detail: 'Prompt clinical assessment of respiratory, urinary, and systemic infections with safe prescribing.' },
      { title: 'Thyroid & Endocrine Screening', detail: 'Evaluation of fatigue, weight shifts, and hormonal concerns supported by in-house hormone assays.' },
      { title: 'Preventive Health Check-Ups', detail: 'Routine screening of blood pressure, glucose, kidney markers, and liver profile for early disease detection.' },
      { title: 'Safe Multi-Drug Management', detail: 'Careful rationalisation of daily prescriptions to avoid kidney-harming combinations and side effects.' },
    ],
    faqs: [
      { question: 'What conditions does General Medicine treat?', answer: 'General Medicine covers a wide range of adult non-surgical health concerns including diabetes, high blood pressure, cholesterol issues, thyroid disorders, fevers, respiratory or urinary infections, and general fatigue.' },
      { question: 'How does General Medicine support kidney health?', answer: 'Early control of diabetes, blood pressure, infections, and medication safety in General Medicine prevents or delays the onset of chronic kidney disease.' },
      { question: 'When does a General Medicine patient get referred to Nephrology?', answer: 'If routine tests show elevated creatinine, declining eGFR, persistent protein in the urine, or difficult-to-control hypertension, specialised nephrology care is integrated immediately.' },
      { question: 'Can I visit for routine annual blood and health check-ups?', answer: 'Yes. Routine preventive checks help detect silent conditions like diabetes, hypertension, and early kidney changes before symptoms start.' },
    ],
    accent: '#A35E5D',
    image: '/images/specialty-general-medicine.png',
    alt: 'General medicine internal health care visual',
    suggestedFile: '/images/specialty-general-medicine.png',
  },

  'general-surgery': {
    slug: 'general-surgery',
    category: 'specialty',
    iconKey: 'ShieldCheck',
    badge: 'Core Specialty',
    cardTitle: 'General Surgery',
    cardDesc: 'Multidisciplinary surgical support for dialysis access, abdominal procedures, and kidney transplant coordination.',
    title: 'General Surgery: Coordinated Surgical & Dialysis Access Support',
    subtitle: 'Safe, multidisciplinary surgical evaluation and coordination for vascular access, abdominal concerns, and transplant readiness.',
    seoTitle: 'General Surgery Support & Surgical Care in Vijayawada & Poranki',
    metaDescription: 'Coordinated General Surgery support for dialysis access, abdominal conditions, and peri-operative kidney-safe surgical planning at Dr. Pavan Kidney Care.',
    intro: `General Surgery provides essential operative care across abdominal, soft-tissue, and vascular access needs, and plays a vital supporting role within a comprehensive kidney care hospital. Patients living with kidney disease, diabetes, or dialysis requirements often need thoughtful surgical planning that protects remaining renal function, manages fluid balance carefully, and avoids kidney-toxic medications during recovery.

In kidney care, surgical coordination is particularly important for creating and maintaining dialysis access — such as arteriovenous (AV) fistulas, AV grafts, and peritoneal dialysis (CAPD) catheters — as well as evaluating abdominal complaints, hernias, gallbladder or soft-tissue issues, and collaborating within multidisciplinary kidney transplant teams.

At Dr. Pavan Kidney Care, General Surgery works closely with Nephrology to ensure peri-operative safety: optimising blood pressure, electrolytes, anaemia, and medication timing before any procedure, and providing attentive post-operative medical follow-up afterward.`,
    points: [
      { title: 'Dialysis Access Coordination', detail: 'Timely surgical planning for AV fistulas, grafts, and peritoneal dialysis catheter placement.' },
      { title: 'Kidney-Safe Surgical Clearance', detail: 'Pre-operative optimisation of fluid status, potassium, haemoglobin, and blood pressure for CKD and dialysis patients.' },
      { title: 'Abdominal & Soft-Tissue Care', detail: 'Evaluation of hernias, gallbladder concerns, abscesses, and general abdominal surgical needs.' },
      { title: 'Transplant Team Collaboration', detail: 'Multidisciplinary surgical coordination supporting living and deceased-donor kidney transplant pathways.' },
      { title: 'Wound & Access Surveillance', detail: 'Careful post-operative monitoring of surgical sites, healing, and infection prevention.' },
      { title: 'Post-Op Renal Follow-Up', detail: 'Safe pain management without nephrotoxic NSAIDs and close tracking of kidney function after surgery.' },
    ],
    faqs: [
      { question: 'Why is General Surgery important in a kidney care centre?', answer: 'Kidney and dialysis patients frequently need surgical support for dialysis access (like peritoneal catheters or AV fistulas), abdominal conditions, or transplant-related coordination, all requiring careful renal-safe peri-operative planning.' },
      { question: 'Do patients with CKD need special preparation before surgery?', answer: 'Yes. Checking kidney function, potassium levels, blood pressure, and haemoglobin — and adjusting fluids and pain medicines — keeps surgery much safer for patients with reduced kidney function.' },
      { question: 'Are standard painkillers safe after surgery for kidney patients?', answer: 'Many common over-the-counter painkillers (NSAIDs) can worsen kidney function. Our team selects kidney-safe pain relief regimens tailored to each patient.' },
      { question: 'How do General Surgery and Urology differ?', answer: 'General Surgery covers broad abdominal, soft-tissue, and general operative procedures, whereas Urology focuses specifically on structural and surgical issues of the urinary tract and male reproductive system.' },
    ],
    accent: '#710908',
    image: '/images/specialty-general-surgery.png',
    alt: 'General surgery multidisciplinary support visual',
    suggestedFile: '/images/specialty-general-surgery.png',
  },

  ophthalmology: {
    slug: 'ophthalmology',
    category: 'specialty',
    iconKey: 'Eye',
    badge: 'Core Specialty',
    cardTitle: 'Ophthalmology',
    cardDesc: 'Retinal screening and microvascular eye care protecting vision alongside diabetic and hypertensive kidney health.',
    title: 'Ophthalmology: Retinal & Microvascular Eye Care',
    subtitle: 'Integrated diabetic and hypertensive eye screening to protect vision along the shared renal–retinal microvascular pathway.',
    seoTitle: 'Ophthalmology & Diabetic/Hypertensive Eye Care in Vijayawada & Poranki',
    metaDescription: 'Coordinated ophthalmology evaluation for diabetic retinopathy, hypertensive retinopathy, and kidney-linked eye health at Dr. Pavan Kidney Care, Poranki, Vijayawada.',
    intro: `The eyes and the kidneys share a uniquely sensitive network of microscopic blood vessels. Because the tiny capillaries of the retina and the kidney's filtering units (glomeruli) respond similarly to high blood sugar and elevated blood pressure, retinal examination often acts as a direct window into systemic vascular and kidney health — a connection known medically as the renal–retinal axis.

Patients living with diabetes, chronic hypertension, or Chronic Kidney Disease (CKD) face an elevated risk of silent retinal changes such as diabetic retinopathy, diabetic macular oedema, and hypertensive retinopathy. Even when day-to-day vision feels completely clear, subtle microaneurysms, fluid leakage, or arteriolar narrowing can already be developing in the back of the eye.

Through coordinated Ophthalmology care at Dr. Pavan Kidney Care, patients receive timely dilated fundus examinations, retinal imaging referrals (including Optical Coherence Tomography when indicated), and seamless communication between eye specialists and nephrologists. Treating blood sugar, blood pressure, and retinal findings together helps preserve both sight and long-term kidney function.`,
    points: [
      { title: 'Diabetic Retinopathy Screening', detail: 'Routine dilated eye exams and retinal monitoring to detect early microvascular leakage before vision blurs.' },
      { title: 'Hypertensive Retinopathy Care', detail: 'Assessing retinal blood-vessel narrowing and pressure-related eye changes linked to renal hypertension.' },
      { title: 'Macular Oedema Coordination', detail: 'Timely specialist referral for OCT imaging, anti-VEGF therapy, or laser treatment when fluid threatens central vision.' },
      { title: 'Renal–Retinal Risk Assessment', detail: 'Linking retinal findings with eGFR and urine albumin trends to guide tighter kidney and metabolic protection.' },
      { title: 'Cataract & Steroid Monitoring', detail: 'Regular eye pressure and lens checks for transplant recipients or nephrotic syndrome patients on long-term steroids.' },
      { title: 'Preventive Annual Eye Reviews', detail: 'Structured yearly screening schedules tailored for patients with diabetes, hypertension, and CKD.' },
    ],
    faqs: [
      { question: 'Why are eye exams important for patients with kidney disease?', answer: 'Diabetes and high blood pressure damage small blood vessels in both the kidneys and the eyes at the same time. A dilated eye exam helps detect retinal changes early and reflects how well systemic blood vessels are protected.' },
      { question: 'Should I get an eye check even if my vision feels normal?', answer: 'Yes. Early diabetic and hypertensive retinopathy rarely affect central vision at first. Routine dilated exams catch treatable changes well before permanent vision loss occurs.' },
      { question: 'Can kidney medications or steroids affect eye health?', answer: 'Long-term corticosteroids used in nephrotic syndrome or after kidney transplantation can raise the risk of cataracts or elevated eye pressure, making periodic ophthalmic checks especially valuable.' },
      { question: 'How often should people with diabetes or CKD have a retinal exam?', answer: 'Most guidelines recommend a comprehensive dilated eye examination at least once a year, or more frequently if retinopathy or macular changes are already present.' },
    ],
    accent: '#FB6603',
    image: '/images/specialty-ophthalmology.png',
    alt: 'Ophthalmology retinal and microvascular kidney-eye care visual',
    suggestedFile: '/images/specialty-ophthalmology.png',
  },

  'vascular-surgery': {
    slug: 'vascular-surgery',
    category: 'specialty',
    iconKey: 'Workflow',
    badge: 'Core Specialty',
    cardTitle: 'Vascular Surgery',
    cardDesc: 'Specialist AV fistula creation, vein mapping, and dialysis vascular access preservation for long-term care.',
    title: 'Vascular Surgery: Dialysis Access & Vascular Care',
    subtitle: 'Precision vascular access creation, vein mapping, and ongoing access preservation supporting reliable haemodialysis.',
    seoTitle: 'Vascular Surgery & AV Fistula Access Care in Vijayawada & Poranki',
    metaDescription: 'Coordinated Vascular Surgery for AV fistula creation, AV grafts, ultrasound vein mapping, and dialysis access salvage at Dr. Pavan Kidney Care, Vijayawada.',
    intro: `For patients approaching or receiving haemodialysis, a dependable vascular access is quite literally a lifeline — providing safe, high-flow access so blood can be filtered smoothly during every dialysis session. Establishing and preserving that access requires close teamwork between nephrology and vascular surgery well before dialysis begins.

An arteriovenous (AV) fistula — created surgically by connecting a native artery directly to a nearby vein, usually in the non-dominant forearm — is the gold standard for long-term haemodialysis because it offers the lowest risk of infection, lowest clotting rate, and longest durability. Because a new AV fistula typically requires 4 to 6 weeks (or slightly longer) to mature and strengthen, early referral during CKD Stages 4–5 helps patients avoid temporary neck catheters.

When native veins are too small or fragile, vascular surgery can evaluate for an AV graft or place a tunneled central venous catheter as a temporary bridge. Beyond creation, coordinated vascular surveillance using physical exam and Doppler ultrasound catches narrowing (stenosis) or low flow early so minimally invasive procedures such as balloon angioplasty can keep the access working reliably.`,
    points: [
      { title: 'AV Fistula Creation', detail: 'Gold-standard native artery-to-vein surgical connection designed for durable, low-infection haemodialysis access.' },
      { title: 'Pre-Surgical Vein Mapping', detail: 'Targeted Doppler ultrasound assessment to select the healthiest arm vessels before surgery.' },
      { title: 'AV Graft & Bridge Catheters', detail: 'Alternative prosthetic grafts and tunneled venous catheters when native veins cannot support a fistula.' },
      { title: 'Access Surveillance & Salvage', detail: 'Early detection of narrowing, weak thrill, or clotting with timely intervention to preserve fistula longevity.' },
      { title: 'Arm & Vein Preservation', detail: 'Clear clinical protocols protecting arm veins from unnecessary IV lines and blood draws before access surgery.' },
      { title: 'Daily Fistula Care Education', detail: 'Practical patient training on checking the daily thrill, protecting the access arm, and spotting infection warning signs.' },
    ],
    faqs: [
      { question: 'Why is an AV fistula preferred over a dialysis catheter?', answer: 'An AV fistula uses your own blood vessels, heals cleanly, provides strong blood flow, lasts longer, and carries a far lower risk of serious bloodstream infections or clotting than temporary neck or chest catheters.' },
      { question: 'When should an AV fistula be planned?', answer: 'Ideally during advanced CKD (Stages 4–5) several weeks or months before dialysis is expected to start, giving the fistula 4 to 6 weeks or more to mature properly.' },
      { question: 'How do I check and protect my AV fistula at home?', answer: 'Feel gently over the fistula each day for its steady vibration ("thrill"), keep the skin clean, avoid tight watches or heavy lifting on that arm, and never allow blood pressure cuffs, blood draws, or IV lines on the access arm.' },
      { question: 'When should I contact my doctor urgently about my vascular access?', answer: 'Seek immediate review if the vibration (thrill) stops or weakens noticeably, if you see redness, warmth, swelling, or pus, if you develop fever, or if your hand feels unusually cold or numb.' },
    ],
    accent: '#A35E5D',
    image: '/images/specialty-vascular-surgery.jpg',
    alt: 'Vascular surgery artery and vascular graft restoration diagram',
    suggestedFile: '/images/specialty-vascular-surgery.jpg',
  },
}

export const HOME_HIGHLIGHT_SERVICES = HOME_HIGHLIGHT_SLUGS.map((slug) => SERVICES[slug])
export const CLINICAL_SERVICES = CLINICAL_SLUGS.map((slug) => SERVICES[slug])
export const DIAGNOSTIC_SERVICES = DIAGNOSTIC_SLUGS.map((slug) => SERVICES[slug])
export const SPECIALTY_SERVICES = SPECIALTY_SLUGS.map((slug) => SERVICES[slug])
