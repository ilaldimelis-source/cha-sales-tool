// plans-benefits.js — Plans & Benefits tab + Network Guide

const BENEFITS = [
  {
    icon: 'hospital',
    name: 'Hospitalization (Indemnity Benefit)',
    hint: 'Varies by plan type',
    howItWorks:
      'How hospital benefits pay out depends entirely on the plan type. Some pay cash directly to you, others cover through insurance mechanics.',
    byPlan: [
      {
        type: 'MEC',
        desc: '$500-$1,500/day indemnity paid to you, not the hospital'
      },
      {
        type: 'BWA',
        desc: 'Fixed daily benefit + MBR repricing on remaining bills'
      },
      { type: 'STM', desc: 'Deductible + coinsurance (80/20 or 50/50)' },
      {
        type: 'Limited',
        desc: 'Fixed daily cash benefit ($100-$1,000/day)'
      }
    ],
    sayThis:
      '"If you are admitted to the hospital, your plan provides financial support to help cover costs. The exact benefit depends on your specific plan."',
    neverSay:
      "Don't say the plan \"covers\" hospitalization fully. MEC and Limited plans pay a set amount — they don't cover the entire bill. Don't compare to major medical.",
    ifTheyAsk:
      '"What if my hospital bill is more than what the plan pays?" → "The plan pays its stated benefit. For remaining balances, advocacy services like MyHealthcare Ninja can help negotiate and reduce bills."',
    official:
      'A fixed daily hospital benefit paid directly to the insured when admitted to the hospital. Example: $1,000/day up to $10,000 annual max depending on tier.',
    simple:
      'Hospital benefits work differently by plan — MEC pays a daily cash amount to you, STM covers through deductible and coinsurance, and limited plans pay a fixed daily benefit.',
    frame:
      "Hospital stays average $20,000–$40,000+ in the U.S. This benefit is designed to offset that financial hit directly in your pocket. It's not full coverage — it's a cash buffer that gives you control.",
    misunderstand:
      'Prospects assume this means the plan pays the full hospital bill. It does not. It pays a fixed daily benefit toward the bill. The difference matters — always clarify.',
    notsay:
      " Never say: 'This covers the hospital bill.' ✔ Say: 'This pays a fixed daily benefit toward the bill.'",
    followup:
      "Client asks: 'Who gets the money?' → 'It pays directly to you, so you control how it's used — not the hospital.'",
    bridge:
      '"So the big hospital protection is in place. Let\'s make sure your everyday doctor visits are covered too."'
  },
  {
    icon: 'users',
    name: 'Doctor Visits (PCP)',
    hint: 'Copay, pre-pay, or fixed benefit',
    howItWorks:
      'How you pay for doctor visits depends on the plan. All plans have visit limits per year and require in-network providers for best rates.',
    byPlan: [
      { type: 'MEC', desc: '$25-$75 copay per visit, 3-5 visits/year' },
      {
        type: 'BWA',
        desc: '$25 pre-pay PCP, $50 specialist — MBR reprices the rest'
      },
      {
        type: 'STM',
        desc: '$25-$50 copay for limited visits, then deductible'
      },
      {
        type: 'Limited',
        desc: 'Fixed dollar amount per visit (e.g. $50/visit)'
      }
    ],
    sayThis:
      '"You see a doctor for a low, predictable cost — always less than paying out of pocket. The exact amount depends on your plan."',
    neverSay:
      'Don\'t say "copay" for BWA plans — they use pre-pays with MBR repricing, not traditional copays. Don\'t promise unlimited visits — all plans have annual limits.',
    ifTheyAsk:
      '"How many visits do I get?" → "Your plan includes a set number of visits per year at the reduced rate. I can look up the exact number for your specific plan."',
    official:
      'Covered primary care physician visits with a flat copay and annual visit limit. Example (GoodHealth 2): PCP $25 copay, Specialist $50 copay, limited visits per year.',
    simple:
      'How you pay for doctor visits depends on your plan — some use copays, others use pre-pays with bill repricing, and some pay a fixed benefit amount per visit.',
    frame:
      'Without coverage: doctor visit = $150–$250. With this plan: $25–$50. Every visit saves you $100–$200. For someone who goes even twice a year, the plan pays for itself.',
    misunderstand:
      'People assume visits are unlimited. Most MEC plans have annual visit limits. Always know the limit for the specific plan before the call.',
    notsay:
      " Never say 'unlimited doctor visits' unless the plan explicitly allows it. Know the visit cap.",
    followup:
      "Client asks: 'Can I see my doctor?' → 'Just make sure they're in the First Health network before your first visit — I'll walk you through how to check.'",
    bridge:
      '"So everyday doctor visits are handled. Let\'s talk about urgent care and telemedicine, which most people use even more often."'
  },
  {
    icon: 'warning',
    name: 'Urgent Care',
    hint: 'Not the ER — visit limits apply',
    howItWorks:
      'Same-day care for non-emergency situations. Faster and cheaper than the ER. All plans have visit limits.',
    byPlan: [
      { type: 'MEC', desc: '$75 copay (same tier as specialist)' },
      { type: 'BWA', desc: '$25 pre-pay, remaining bills repriced by MBR' },
      { type: 'STM', desc: '$25-$60 copay with visit limits' },
      { type: 'Limited', desc: 'Fixed benefit amount per visit' }
    ],
    sayThis:
      '"For non-emergency situations, urgent care gets you seen the same day at a fraction of the ER cost."',
    neverSay:
      "Don't say urgent care and the ER are the same benefit. Don't say urgent care is for emergencies — it's for non-life-threatening situations only.",
    ifTheyAsk:
      '"What\'s the difference between urgent care and the ER?" → "Urgent care handles same-day non-emergencies like infections, sprains, or flu. The ER is for life-threatening situations like chest pain or severe injury."',
    official:
      'Covered urgent care visits with a flat copay and visit limit. Example structure: $40–$75 copay, visit limit depending on plan tier.',
    simple:
      'Same-day care for non-emergencies. Costs vary by plan type — copay, pre-pay, or fixed benefit depending on the plan.',
    frame:
      'Urgent care without coverage: $150–$350 out of pocket. With this plan: $40–$75 copay. You save $100–$275 every single visit. For most people this is the most used benefit after telemedicine.',
    misunderstand:
      'Prospects confuse urgent care with the ER. They are very different — urgent care is for non-emergencies, costs far less, and is faster. ER is for life-threatening situations.',
    notsay:
      " Don't say urgent care and the ER are the same benefit or have the same cost.",
    followup:
      "Client asks: 'What's the difference between urgent care and the ER?' → 'Urgent care is for same-day non-emergencies. ER is for life-threatening situations. Using urgent care when appropriate saves you hundreds.'",
    bridge:
      '"Urgent care handles most everyday emergencies. But if something bigger happens, let me explain how hospital coverage works."'
  },
  {
    icon: 'mobile',
    name: 'Telemedicine',
    hint: '$0 consult, unlimited, 24/7',
    howItWorks:
      '$0 virtual doctor consultations available 24/7 on most plans. No visit limits. Available by phone or video.',
    byPlan: [
      { type: 'MEC', desc: '$0 via Opyn — unlimited visits' },
      { type: 'BWA', desc: '$0 telemedicine included' },
      { type: 'STM', desc: 'Varies — check plan details' },
      { type: 'Limited', desc: 'May include telemedicine benefit' }
    ],
    sayThis:
      '"You can talk to a doctor 24/7 from your phone for $0. No appointment needed, no visit limits."',
    neverSay:
      "Don't say telemedicine replaces in-person care. Don't say it handles emergencies — it's for consultations only.",
    ifTheyAsk:
      '"Can I get prescriptions through telemedicine?" → "Yes, the doctor can prescribe medications during a virtual visit when appropriate."',
    official:
      '24/7 virtual doctor access with $0 consultation fee. Many plans use services like MyLiveDoc or similar telehealth providers.',
    simple:
      'Talk to a doctor by phone or video for $0. Available 24/7 on most plans with no visit limits.',
    frame:
      "Telemedicine resolves 60–70% of common medical needs: cold, flu, rash, allergies, UTIs, prescription refills. It's the most-used benefit on most plans and the one members thank you for first.",
    misunderstand:
      'People think telemedicine cannot prescribe medication. It can for most common conditions. This is a major selling point — always mention it.',
    notsay:
      " Don't say telemedicine replaces in-person care for serious conditions or injuries.",
    followup:
      "Client asks: 'Can they actually give me a prescription?' → 'Yes — for most common conditions like infections, cold, flu, allergies, they can call it in to your pharmacy directly.'",
    bridge:
      '"So you\'ve got a doctor available anytime from your phone. Now let me walk you through how prescriptions work."'
  },
  {
    icon: 'pill',
    name: 'Prescriptions (Rx)',
    hint: 'Varies — some plans exclude Rx',
    howItWorks:
      'Rx benefits vary significantly between plan types. MEC plans have the most comprehensive coverage. Most STM plans do not include Rx.',
    byPlan: [
      {
        type: 'MEC',
        desc: 'Preventive generic $0, preferred $5, $150/mo limit on non-preventive'
      },
      { type: 'BWA', desc: 'Rx discount program included' },
      {
        type: 'STM',
        desc: 'Usually NOT covered — except Galena (ReviveHealth)'
      },
      { type: 'Limited', desc: 'Rx discount program or not covered' }
    ],
    sayThis:
      '"Your plan includes prescription benefits to help reduce medication costs. The specifics depend on your plan tier."',
    neverSay:
      "Don't say all plans cover prescriptions — most STM plans do NOT include Rx. Don't say medications are free — even MEC plans have a $150/month limit on non-preventive drugs.",
    ifTheyAsk:
      '"Are my medications covered?" → "That depends on the specific medication and your plan. Preventive generics are typically $0 on MEC plans. I can help you check the formulary for your specific medication."',
    official:
      'Coverage for generic medications through formulary pricing or discount programs. Example: Generic $0–$5 copay. Specialty drugs typically not covered, but assistance programs may exist.',
    simple:
      'Prescription benefits vary significantly. MEC plans cover preventive generics at $0 with a $150/month limit on non-preventive drugs. Most STM plans do not include Rx coverage.',
    frame:
      'Many clients take 1–3 maintenance medications. Even saving $20–$50 per month on Rx helps offset the premium. Frame it as built-in savings, not just a feature.',
    misunderstand:
      'Prospects assume all drugs are covered at low cost. Specialty medications are typically NOT covered. Know the formulary and any monthly cap (e.g., $150/month) before the call.',
    notsay:
      " Never say 'all prescriptions are covered.' Know whether the plan covers specialty drugs before making any Rx claims.",
    followup:
      "Client asks: 'What about my [specialty medication]?' → 'Specialty drugs may not be on the formulary — let me check what's covered for your specific medication so there are no surprises.'",
    bridge:
      '"So everyday Rx is handled. Now let me explain something important about pre-existing conditions — I always cover this upfront so everything is clear."'
  },
  {
    icon: 'clock',
    name: 'Pre-Existing Conditions',
    hint: 'Varies by plan - must disclose',
    howItWorks:
      'Most plans have a 12/12 pre-existing condition clause. Anything diagnosed or treated in the last 12 months has a 12-month waiting period before benefits apply.',
    byPlan: [
      { type: 'MEC', desc: '12/12 month pre-ex on hospital benefits' },
      { type: 'BWA', desc: '12/12 month pre-ex clause' },
      { type: 'STM', desc: 'Pre-ex excluded entirely or 12/12 rule' },
      { type: 'Limited', desc: '12/12 month pre-ex typical' }
    ],
    sayThis:
      '"Pre-existing conditions are handled differently on every plan. Let me read you exactly how it works on this one."',
    neverSay:
      'Never skip the pre-ex disclosure. Never quote a blanket 12-month rule. Read the pre-existing rule from the plan card in Plan Vault. This is a compliance requirement.',
    ifTheyAsk:
      '"So my diabetes won\'t be covered?" → "Let me check this plan\'s pre-existing rule so I give you the exact answer." Then read it from the plan card in Plan Vault.',
    official:
      'Conditions diagnosed or treated in the 12 months before the policy effective date are excluded for the first 12 months of the plan.',
    simple:
      'Anything diagnosed in the last 12 months typically has a 12-month waiting period before benefits apply. This must always be disclosed.',
    frame:
      "Being transparent here builds trust and prevents chargebacks. A client who clearly understands pre-ex and still enrolls is a qualified, informed buyer. One who didn't understand it becomes a cancellation.",
    misunderstand:
      'Prospects compare this to ACA plans where pre-existing conditions are covered immediately. These are different plan types with different structures — and different price points. That trade-off is why the premium is affordable.',
    notsay:
      ' NEVER imply or suggest pre-existing conditions are covered from day one on a MEC, STM, or limited benefit plan. This is your most important compliance disclosure.',
    followup:
      "Client asks: 'What counts as pre-existing?' → 'Any condition you've been diagnosed with, treated for, or had symptoms of in the 12 months before your coverage starts.'",
    bridge:
      '"So new conditions are covered from day one. Pre-existing conditions have a 12-month window. Does that make sense before we move forward?"'
  },
  {
    icon: 'hourglass',
    name: 'Waiting Periods',
    hint: 'Varies by plan - check Plan Vault',
    howItWorks:
      'Standard 30-day waiting period for sickness benefits and scheduled doctor visits. Injuries are typically covered immediately from day one.',
    byPlan: [
      {
        type: 'All plans',
        desc: '30-day wait for sickness and scheduled visits'
      },
      { type: 'All plans', desc: 'Injuries covered immediately' }
    ],
    sayThis:
      '"Waiting periods are different on every plan. Let me read you exactly what applies on this one."',
    neverSay:
      "Don't say there are no waiting periods. Don't quote a standard 30-day wait. Read the waiting periods from the plan card in Plan Vault.",
    ifTheyAsk:
      '"Why is there a waiting period?" → "It stops people from signing up only once they are already sick, which keeps the price lower for everyone. Here is exactly what applies on this plan." Then read it from the plan card in Plan Vault.',
    official:
      'A defined period before certain benefits activate. STM example: Accidents → day one. Sickness → 5-day wait. Cancer → 30-day wait. MEC example: Sickness → 30-day wait.',
    simple:
      'Most plans have a 30-day waiting period for sickness benefits. Injuries are typically covered immediately. Scheduled doctor visits also have a 30-day wait.',
    frame:
      "Waiting periods exist so people can't enroll while already sick and immediately claim benefits. It's the mechanism that keeps premiums affordable. Frame it as a feature of affordability, not a flaw.",
    misunderstand:
      'Prospects assume all benefits start day one. The accident vs. sickness distinction is important. Always clarify which benefits are immediate vs. which have a waiting period.',
    notsay:
      " Don't gloss over the waiting period or bury it. Disclose it clearly and matter-of-factly — it's required and it's honest.",
    followup:
      "Client asks: 'What if I get sick during the waiting period?' → 'During the waiting period that specific sickness wouldn't be covered under the plan. After the waiting period passes, sickness benefits are fully active.'",
    bridge:
      '"So from day one you\'re protected from accidents. Sickness coverage kicks in shortly after. You\'re covered either way — just on a short timeline."'
  },
  {
    icon: 'globe',
    name: 'Networks',
    hint: 'PPO — verify before visiting',
    howItWorks:
      'All plans use PPO networks for doctor visits and outpatient services. Using in-network providers means lower costs. Always verify before visiting.',
    byPlan: [
      { type: 'MEC', desc: 'First Health PPO network' },
      { type: 'BWA', desc: 'PHCS PPO network + MBR repricing' },
      { type: 'STM', desc: 'PHCS or plan-specific PPO network' },
      { type: 'Limited', desc: 'Varies — check plan documents' }
    ],
    sayThis:
      '"Your plan uses a PPO network, which means you have a large selection of doctors to choose from. Always verify your doctor is in-network before your visit."',
    neverSay:
      "Don't say members can see any doctor they want without consequences. Out-of-network visits may not be covered or may cost significantly more.",
    ifTheyAsk:
      '"How do I find a doctor?" → "You can search for in-network providers on the network website, or call the number on your insurance card for help finding a provider near you."',
    official:
      'Healthcare providers contracted at pre-negotiated rates. Networks used in this portfolio: First Health, PHCS (MultiPlan), MultiPlan, and Managed Care.',
    simple:
      'All plans use PPO networks. Staying in-network means lower costs. Members should always verify their provider is in-network before visiting.',
    frame:
      'Network access is what separates a plan that works from one that creates billing surprises. In-network = negotiated rates. Out-of-network = balance billing risk. Always encourage them to verify before using.',
    misunderstand:
      'Prospects assume their current doctor is automatically in-network. They need to verify. Always tell them how to check before their first appointment.',
    notsay:
      " Don't say 'you can see any doctor' if the plan has network restrictions. SmartChoice is an EPO — no out-of-network coverage at all.",
    followup:
      "Client asks: 'How do I find in-network doctors?' → 'Go to the network site on your member card — First Health, PHCS, or Multiplan depending on your plan. Search by zip code and specialty.'",
    bridge:
      '"So your network access is confirmed. Let\'s make sure the rest of your benefits are clear before we finalize."'
  },
  {
    icon: 'plus',
    name: 'Add-Ons & Supplements',
    hint: 'Optional extras on base plan',
    howItWorks:
      'Optional supplemental products that stack on top of the base plan. Each add-on has its own premium, terms, and claims process.',
    byPlan: [
      { type: 'Dental/Vision', desc: 'Ameritas plans — separate premium' },
      { type: 'Accident', desc: 'Compass VAB — 70% commission' },
      { type: 'Rx Discount', desc: 'RxSavers or Recuro — flat $10 commission' },
      { type: 'GAP/Critical', desc: 'Additional financial protection layers' }
    ],
    sayThis:
      '"These optional add-ons give you extra layers of protection. Each one is separate from your base plan and has its own benefits."',
    neverSay:
      "Don't present add-ons before the base plan is confirmed. Don't say add-ons are required — they are always optional.",
    ifTheyAsk:
      '"Do I need the add-ons?" → "They are completely optional. I recommend them because they fill gaps that the base plan doesn\'t cover, but the choice is always yours."',
    official:
      'Optional supplemental benefits added to the base plan for additional premium. Options: Critical illness, Accident coverage, Dental, Vision, Hospital gap.',
    simple:
      'Optional extras stack on the base plan — each add-on has its own premium, terms, and claims path. Present only after the base plan is confirmed.',
    frame:
      'Add-ons are where plans become personal. The right add-on for the right prospect turns a good plan into complete protection. Always present after the base plan is confirmed.',
    misunderstand:
      'Prospects think add-ons are part of the base coverage. Each one is a separate benefit with its own terms, its own claims process, and its own premium.',
    notsay:
      " Don't present add-ons as required or bundled with the base plan. Don't push them before the base plan is confirmed.",
    followup:
      "Client asks: 'Can I add these later?' → 'Typically yes, but adding later may require going through underwriting again. It's usually easier and cleaner to add them now.'",
    bridge:
      '"The base plan is solid on its own. Want to see what we can add on to give you even more complete protection?"'
  }
];

const PLANS = [
  // ══════════════════════════════
  // GROUP 1: MEC PLANS
  // ══════════════════════════════

  {
    group: 'MEC',
    name: 'GoodHealth 1–5',
    type: 'MEC — Minimum Essential Coverage',
    tagline: 'MEC base plan via Good Health Distribution Partners',
    network: 'First Health',
    admin: 'Merchants Benefit Administrators (MBA)',
    assoc: 'Good Health Distribution Partners',
    bestFor:
      'Self-employed, gig workers, individuals needing affordable preventive-focused coverage',
    notGood:
      'Not for active health conditions, specialty medications, or anyone expecting significant medical utilization',
    idealClient:
      'Healthy adult, self-employed or freelance, needs affordable base coverage with doctor visit and hospital benefit access',
    topPoints: [
      'Preventive health services covered',
      'Annual physical exam covered',
      'GoodHealth 1-3: $25 PCP copay / $50 specialist & urgent care',
      'GoodHealth 4-5: $50 PCP copay / $75 specialist & urgent care',
      'Unlimited telemedicine from day one',
      'Rx discount tiers',
      'Hospital indemnity schedule'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'NO mental health coverage',
      '12-month pre-existing condition exclusion',
      '30-day sickness waiting period',
      'NOT major medical insurance'
    ],
    framing:
      '"GoodHealth gives you the same preventive-first coverage structure — doctor visits, telemedicine, hospital protection — through the Good Health association. Same solid foundation."',
    objections: [
      'Pre-ex exclusion applies 12 months',
      'Not comprehensive insurance',
      'Waiting period for sickness'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant major medical insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health is NOT covered. (5) Pre-existing conditions are excluded for 12 months. (6) There is a 30-day sickness waiting period. (7) Benefits are fixed amounts toward services, not full bill coverage.',
    fitYes: [
      'Healthy, infrequent healthcare user',
      'Budget is primary driver',
      'Needs preventive care access',
      'No employer plan available'
    ],
    fitNo: [
      'Active health conditions',
      'Specialty medications',
      'Expecting hospitalization',
      'Wants ACA-level coverage'
    ]
  },

  {
    group: 'MEC',
    name: 'TDK 1–5',
    type: 'MEC — Limited Health & Wellness',
    tagline: 'Detego Health MEC with concierge and pharmacy services',
    network: 'First Health',
    admin: 'Detego Health',
    assoc: 'Health Care Data Analytics',
    bestFor:
      'Budget-conscious individuals who want MEC base coverage with added concierge and pharmacy assistance',
    notGood:
      'Not for complex health needs; designed as affordable preventive and wellness plan',
    idealClient:
      'Cost-sensitive buyer who values telemedicine, pharmacy discounts, and preventive care in one affordable package',
    topPoints: [
      'Preventive health services covered',
      'Annual physical exam covered',
      'Telemedicine access',
      'Concierge services',
      'Pharmacy assistance program',
      'First Health network',
      'Affordable premium tiers'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'NO mental health coverage',
      '12-month pre-existing condition exclusion',
      '30-day sickness waiting period',
      'NOT major medical insurance'
    ],
    framing:
      '"TDK is a limited health and wellness plan through Detego Health — designed for affordable preventive coverage with First Health access, telemedicine, and pharmacy help built in. It\'s not major medical, but it keeps your everyday needs covered affordably."',
    objections: [
      "Is this insurance? → It's a limited health and wellness benefit plan, not major medical insurance",
      'Pre-ex applies for 12 months'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant major medical insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health is NOT covered. (5) Pre-existing conditions are excluded for 12 months. (6) There is a 30-day sickness waiting period. (7) Benefits are fixed amounts toward services, not full bill coverage.',
    fitYes: [
      'Very budget-conscious',
      'Needs preventive care and pharmacy help',
      'Healthy, low utilization expected',
      'Wants telemedicine access'
    ],
    fitNo: [
      'Has active medical conditions',
      'Needs real medical coverage',
      'Expecting any significant healthcare use'
    ]
  },

  {
    group: 'MEC',
    name: 'SmartChoice',
    type: 'MEC — Structured EPO Plan',
    tagline: 'Detego Health EPO with structured office visit benefits',
    network: 'First Health EPO',
    admin: 'Detego Health',
    assoc: 'Population Science Management',
    bestFor:
      'Individuals who want structured MEC coverage with defined office visit benefits and EPO network access',
    notGood:
      'Not for complex health conditions; EPO means no out-of-network coverage',
    idealClient:
      'Budget-conscious adult, comfortable with EPO network structure, needs office visits, telemedicine, and preventive care',
    topPoints: [
      'Preventive health services covered',
      'Annual physical exam covered',
      'Structured MEC plan',
      'Office visit benefits',
      'Telemedicine included',
      'First Health EPO network access'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'NO mental health coverage',
      '12-month pre-existing condition exclusion',
      '30-day sickness waiting period',
      'NOT major medical insurance',
      'EPO — NO out-of-network coverage'
    ],
    framing:
      '"SmartChoice is a structured MEC plan through Detego Health with an EPO network — meaning you stay in-network, get your preventive care, office visits, and telemedicine covered at an affordable price. The trade-off for the lower cost is no out-of-network coverage."',
    objections: [
      'EPO means in-network only — always confirm their doctor is in First Health EPO before enrolling',
      'Pre-ex 12 months',
      'Not major medical'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant major medical insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health is NOT covered. (5) Pre-existing conditions are excluded for 12 months. (6) There is a 30-day sickness waiting period. (7) Benefits are fixed amounts toward services, not full bill coverage. (8) EPO plan — NO out-of-network coverage. Confirm provider is in-network before enrolling.',
    fitYes: [
      'Comfortable staying in-network',
      'Budget is primary concern',
      'Healthy, preventive care focus',
      'Has confirmed in-network providers'
    ],
    fitNo: [
      'Wants out-of-network flexibility',
      'Has active conditions',
      'Needs specialist access regularly'
    ]
  },

  // ══════════════════════════════
  // GROUP 2: STM PLANS
  // ══════════════════════════════
  {
    group: 'STM',
    name: 'Pinnacle STM / Pinnacle Protect',
    type: 'Short-Term Medical',
    tagline: 'Fast-start bridge coverage — next-day activation',
    network: 'PHCS',
    admin: 'Everest Reinsurance Company',
    assoc: 'American Workers Association (AWA)',
    bestFor:
      'Between jobs, missed open enrollment, waiting for employer benefits, post-military transition',
    notGood:
      'Active pre-existing conditions, planning pregnancy, wanting ACA-compliant permanent coverage',
    idealClient:
      "Transitioning professional, recently separated from military, new grad off parents' plan, generally healthy",
    topPoints: [
      'Coverage starts next day',
      'No enrollment windows',
      'PHCS network access (900K+ providers)',
      'Deductible + coinsurance structure',
      'Accident coverage from day one',
      'Sickness covered after 5 days'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'Pre-existing conditions excluded (12-month lookback)',
      'NOT renewable as permanent coverage',
      'NOT major medical insurance',
      'Sickness: 5-day wait',
      'Cancer: 30-day wait'
    ],
    framing:
      '"This is your bridge plan. It covers you right now, tomorrow, while your situation is in transition. You\'re not locked in — when your permanent coverage starts, you stop this. But right now, you\'re protected."',
    objections: [
      "Not ACA → correct, that's why it's affordable and starts immediately",
      'Pre-ex → disclose clearly: prior 12 months excluded',
      'Wait for open enrollment → gap is months away, Pinnacle fills it now'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health coverage is limited or not covered depending on plan. (5) Pre-existing conditions from the prior 12 months are excluded. (6) This is a temporary plan — NOT renewable as permanent coverage. (7) This is NOT major medical insurance.',
    fitYes: [
      'Between jobs or transitioning',
      'Generally healthy',
      'Needs immediate coverage',
      'Understands this is temporary',
      'Budget-conscious'
    ],
    fitNo: [
      'Active pre-existing conditions needing treatment',
      'Wants ACA-equivalent coverage',
      'Planning pregnancy',
      'Wants long-term permanent coverage'
    ]
  },

  {
    group: 'STM',
    name: 'Access Health Traditional STM',
    type: 'Short-Term Medical',
    tagline: 'PHCS-network STM through National Congress of Employers',
    network: 'PHCS',
    admin:
      'American Financial Security Life Insurance Company or Standard Life and Casualty Insurance Company (by state)',
    assoc: 'National Congress of Employers',
    bestFor:
      'Individuals needing short-term bridge coverage with PHCS network access',
    notGood: 'Pre-existing conditions, ACA seekers, maternity needs',
    idealClient:
      'Gap coverage seeker, healthy, transitioning between coverage periods',
    topPoints: [
      'PHCS network access',
      'Short-term bridge coverage',
      'Deductible-based structure',
      'Next-day or fast-start coverage'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'Pre-existing conditions excluded (12-month lookback)',
      'NOT renewable as permanent coverage',
      'NOT major medical insurance'
    ],
    framing:
      '"Access Health gives you bridge coverage through PHCS while your situation sorts out. Same core STM structure — deductible, coinsurance, real network access — at an affordable short-term price."',
    objections: [
      'Not ACA → correct, temporary bridge plan',
      'Pre-ex applies',
      'Waiting periods apply for sickness'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health coverage is limited or not covered depending on plan. (5) Pre-existing conditions from the prior 12 months are excluded. (6) This is a temporary plan — NOT renewable as permanent coverage. (7) This is NOT major medical insurance.',
    fitYes: [
      'Healthy, transitioning',
      'Needs PHCS network access',
      'Short-term coverage need',
      'Gap between employer plans'
    ],
    fitNo: [
      'Active conditions',
      'Permanent coverage need',
      'Planning pregnancy'
    ]
  },

  {
    group: 'STM',
    name: 'Harbor STM Essential',
    type: 'Short-Term Medical',
    tagline: 'Cigna PPO short-term medical through AWA. Not MEC. Not ACA.',
    network: 'Cigna Healthcare PPO for Shared Administration',
    admin:
      'Everest Reinsurance Company, or Everest Denali Insurance Company depending on state. Everest is also plan administrator.',
    assoc: 'AWA, American Workers Association',
    bestFor: 'Short-term medical on the Cigna PPO network',
    notGood: 'Needs MEC or ACA coverage, or out-of-network office visits',
    idealClient: 'Someone who can use Cigna PPO providers',
    topPoints: [
      'Deductible options: 2500 / 5000 / 7500 / 10000',
      'Member coinsurance: 30%, 20% or 0%',
      'Coinsurance out-of-pocket max: $5,000',
      '3 primary / 3 specialist / 3 urgent care at $50 copay',
      'Coverage period max: $750,000',
      '$500 access fee per admission on emergency treatment, outpatient surgery and anesthesia, and advanced diagnostics',
      'Billing: Neo Insurance Solutions. Claims: Administrative Concepts, Inc.'
    ],
    limitations: [
      'NOT MEC',
      'NOT ACA',
      'Office visits have no out-of-network benefit',
      'Coverage ends at the end of the month the member turns 65',
      'Pre-existing conditions are not covered'
    ],
    framing:
      '"Harbor STM Essential is short-term medical on the Cigna PPO network. It is not MEC and it is not ACA. Office visits are in network only."',
    objections: ['Not ACA. It is short-term medical.', 'Not MEC.'],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is short-term medical, not MEC and not ACA. (2) Office visits have no out-of-network benefit. (3) Pre-existing conditions are not covered. A pre-existing condition is one for which the person received or was advised to receive medical care, consultation, testing, diagnosis or treatment, took a prescription medication, or had symptoms significant enough that a provider could have diagnosed it. These limitations are applied separately to each new coverage period. (4) Deductible options are 2500 / 5000 / 7500 / 10000. Member coinsurance is 30%, 20% or 0%, with a $5,000 coinsurance out-of-pocket max. (5) Essential is 3 primary / 3 specialist / 3 urgent care at $50 copay, coverage period max $750,000, and a $500 access fee per admission on emergency treatment, outpatient surgery and anesthesia, and advanced diagnostics. (6) Coverage ends at the end of the month the member turns 65. (7) Underwritten by Everest Reinsurance Company, or Everest Denali Insurance Company depending on state. Everest is also plan administrator. Billing is Neo Insurance Solutions. Claims are Administrative Concepts, Inc. Association is AWA, American Workers Association.',
    fitYes: ['Can use Cigna PPO providers', 'Wants short-term medical'],
    fitNo: ['Needs MEC or ACA coverage', 'Needs out-of-network office visits']
  },
  {
    group: 'STM',
    name: 'Harbor STM Access',
    type: 'Short-Term Medical',
    tagline: 'Cigna PPO short-term medical through AWA. Not MEC. Not ACA.',
    network: 'Cigna Healthcare PPO for Shared Administration',
    admin:
      'Everest Reinsurance Company, or Everest Denali Insurance Company depending on state. Everest is also plan administrator.',
    assoc: 'AWA, American Workers Association',
    bestFor: 'Short-term medical on the Cigna PPO network',
    notGood: 'Needs MEC or ACA coverage, or out-of-network office visits',
    idealClient: 'Someone who can use Cigna PPO providers',
    topPoints: [
      'Deductible options: 2500 / 5000 / 7500 / 10000',
      'Member coinsurance: 30%, 20% or 0%',
      'Coinsurance out-of-pocket max: $5,000',
      '3 primary / 3 specialist / 3 urgent care at $40 copay',
      'Coverage period max: $1,000,000',
      'No access fee',
      'Billing: Neo Insurance Solutions. Claims: Administrative Concepts, Inc.'
    ],
    limitations: [
      'NOT MEC',
      'NOT ACA',
      'Office visits have no out-of-network benefit',
      'Coverage ends at the end of the month the member turns 65',
      'Pre-existing conditions are not covered'
    ],
    framing:
      '"Harbor STM Access is short-term medical on the Cigna PPO network. It is not MEC and it is not ACA. Office visits are in network only."',
    objections: ['Not ACA. It is short-term medical.', 'Not MEC.'],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is short-term medical, not MEC and not ACA. (2) Office visits have no out-of-network benefit. (3) Pre-existing conditions are not covered. A pre-existing condition is one for which the person received or was advised to receive medical care, consultation, testing, diagnosis or treatment, took a prescription medication, or had symptoms significant enough that a provider could have diagnosed it. These limitations are applied separately to each new coverage period. (4) Deductible options are 2500 / 5000 / 7500 / 10000. Member coinsurance is 30%, 20% or 0%, with a $5,000 coinsurance out-of-pocket max. (5) Access is 3 primary / 3 specialist / 3 urgent care at $40 copay, coverage period max $1,000,000, and no access fee. (6) Coverage ends at the end of the month the member turns 65. (7) Underwritten by Everest Reinsurance Company, or Everest Denali Insurance Company depending on state. Everest is also plan administrator. Billing is Neo Insurance Solutions. Claims are Administrative Concepts, Inc. Association is AWA, American Workers Association.',
    fitYes: ['Can use Cigna PPO providers', 'Wants short-term medical'],
    fitNo: ['Needs MEC or ACA coverage', 'Needs out-of-network office visits']
  },
  {
    group: 'STM',
    name: 'Harbor STM Secure',
    type: 'Short-Term Medical',
    tagline: 'Cigna PPO short-term medical through AWA. Not MEC. Not ACA.',
    network: 'Cigna Healthcare PPO for Shared Administration',
    admin:
      'Everest Reinsurance Company, or Everest Denali Insurance Company depending on state. Everest is also plan administrator.',
    assoc: 'AWA, American Workers Association',
    bestFor: 'Short-term medical on the Cigna PPO network',
    notGood: 'Needs MEC or ACA coverage, or out-of-network office visits',
    idealClient: 'Someone who can use Cigna PPO providers',
    topPoints: [
      'Deductible options: 2500 / 5000 / 7500 / 10000',
      'Member coinsurance: 30%, 20% or 0%',
      'Coinsurance out-of-pocket max: $5,000',
      'Unlimited primary, specialist and urgent care at $40 copay',
      'Coverage period max: $1,500,000',
      'No access fee',
      'Billing: Neo Insurance Solutions. Claims: Administrative Concepts, Inc.'
    ],
    limitations: [
      'NOT MEC',
      'NOT ACA',
      'Office visits have no out-of-network benefit',
      'Coverage ends at the end of the month the member turns 65',
      'Pre-existing conditions are not covered'
    ],
    framing:
      '"Harbor STM Secure is short-term medical on the Cigna PPO network. It is not MEC and it is not ACA. Office visits are in network only."',
    objections: ['Not ACA. It is short-term medical.', 'Not MEC.'],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is short-term medical, not MEC and not ACA. (2) Office visits have no out-of-network benefit. (3) Pre-existing conditions are not covered. A pre-existing condition is one for which the person received or was advised to receive medical care, consultation, testing, diagnosis or treatment, took a prescription medication, or had symptoms significant enough that a provider could have diagnosed it. These limitations are applied separately to each new coverage period. (4) Deductible options are 2500 / 5000 / 7500 / 10000. Member coinsurance is 30%, 20% or 0%, with a $5,000 coinsurance out-of-pocket max. (5) Secure is unlimited primary, specialist and urgent care at $40 copay, coverage period max $1,500,000, and no access fee. (6) Coverage ends at the end of the month the member turns 65. (7) Underwritten by Everest Reinsurance Company, or Everest Denali Insurance Company depending on state. Everest is also plan administrator. Billing is Neo Insurance Solutions. Claims are Administrative Concepts, Inc. Association is AWA, American Workers Association.',
    fitYes: ['Can use Cigna PPO providers', 'Wants short-term medical'],
    fitNo: ['Needs MEC or ACA coverage', 'Needs out-of-network office visits']
  },

  {
    group: 'STM',
    name: 'Smart Health STM Traditional',
    type: 'Short-Term Medical',
    tagline: 'PHCS-network STM through Standard Life and Casualty',
    network: 'PHCS',
    admin: 'Standard Life and Casualty Insurance Company',
    assoc: 'National Congress of Employers',
    bestFor:
      'Healthy individuals needing short-term bridge coverage with PHCS network',
    notGood: 'Pre-existing conditions, ACA compliance requirement, maternity',
    idealClient:
      'Transitioning adult needing temporary coverage, comfortable with STM structure',
    topPoints: [
      'PHCS network access',
      'Bridge coverage structure',
      'Deductible + coinsurance',
      'Fast enrollment'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'Pre-existing conditions excluded (12-month lookback)',
      'NOT renewable as permanent coverage',
      'NOT major medical insurance'
    ],
    framing:
      "\"Smart Health is a straightforward STM option — PHCS network, deductible structure, covers you while you're between plans. It's temporary by design, and that's exactly what makes it affordable.\"",
    objections: [
      'Same STM objections: not ACA, pre-ex, waiting periods',
      'Not permanent coverage'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health coverage is limited or not covered depending on plan. (5) Pre-existing conditions from the prior 12 months are excluded. (6) This is a temporary plan — NOT renewable as permanent coverage. (7) This is NOT major medical insurance.',
    fitYes: [
      'Healthy, short-term need',
      'PHCS network preferred',
      'Gap coverage situation'
    ],
    fitNo: [
      'Active health conditions',
      'Long-term permanent need',
      'ACA compliance required'
    ]
  },

  {
    group: 'STM',
    name: 'Galena STM Elite',
    type: 'Short-Term Medical — Premium',
    tagline: 'Closest-to-major-medical STM with $2M policy max',
    network: 'MultiPlan',
    admin: 'Southern Guaranty Insurance Company',
    assoc: 'Association for Responsible Planners',
    bestFor:
      'Higher income professionals who want comprehensive-feel coverage temporarily',
    notGood:
      'Budget-conscious buyers; pre-existing conditions; maternity; ACA compliance need',
    idealClient:
      'Earns above median income, familiar with deductibles, wants real coverage feel temporarily, understands coinsurance',
    topPoints: [
      '$2M policy maximum',
      '$30 PCP / $45 specialist copays',
      '8 PCP + specialist visits',
      'Deductibles $2,500–$10,000',
      'Coinsurance: 50/50, 70/30, 80/20',
      'Mental health included',
      'Ambulance + advanced radiology',
      'MultiPlan network'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'Mental health: inpatient $100/day 30 days, outpatient 10 days only',
      'Pre-existing conditions excluded (12-month lookback)',
      'Out-of-network: 200% deductible applies',
      'Joint/tendon surgery capped at $10,000',
      'NOT renewable as permanent coverage'
    ],
    framing:
      '"Galena is the most comprehensive STM I have. It works like major medical — you pick your deductible, coinsurance kicks in after, and you have a $2 million ceiling. It\'s not ACA, but at $192/month versus BCBS at $348 with a $7,500 deductible, the math is hard to argue with."',
    objections: [
      'High deductible → you choose it, $2,500 option available',
      "Not ACA → correct, that's the trade-off for the price",
      'vs BCBS → $192 vs $348, similar deductible structure, Galena wins on price'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health coverage is limited or not covered depending on plan. (5) Pre-existing conditions from the prior 12 months are excluded. (6) This is a temporary plan — NOT renewable as permanent coverage. (7) This is NOT major medical insurance. Note: Galena has limited mental health — inpatient $100/day up to 30 days, outpatient up to 10 days. Must still disclose this is NOT full mental health coverage.',
    fitYes: [
      'Higher income, budget is secondary',
      'Understands deductibles/coinsurance',
      'Transitioning between coverage',
      'Healthy, no active pre-ex',
      'Wants $2M ceiling protection'
    ],
    fitNo: [
      'Budget is primary concern (use MEC instead)',
      'Active pre-existing conditions',
      'Wants ACA-compliant plan',
      'Planning pregnancy'
    ]
  },

  // ══════════════════════════════
  // GROUP 3: LIMITED BENEFIT PLANS
  // ══════════════════════════════
  {
    group: 'Limited',
    name: 'Goodlife Partners WB Choice',
    type: 'Limited Benefit / Fixed Indemnity',
    tagline: 'Scheduled fixed indemnity on First Health LBP. Not MEC. Not STM.',
    network: 'First Health Network, a CVS Health company',
    admin: 'Merchants Benefit Administration (MBA)',
    assoc: 'Good Life Partners',
    bestFor: 'Someone who can use First Health LBP providers for office visits',
    notGood:
      'Anyone expecting prescription, telemedicine, or out-of-network office visits',
    idealClient:
      'A member or Working Owner who wants set cash amounts and a flat rate',
    topPoints: [
      'No deductible and no coinsurance',
      'Rates are the same at every age',
      'Enrollment fee: $49.99 one-time',
      'Member: $274.99 / month',
      'Member + Spouse: $379.99 / month',
      'Member + Child(ren): $329.99 / month',
      'Family: $469.99 / month',
      'Primary care: member pays $60, plan pays up to $100, 5 visits per year, in-network only',
      'Inpatient hospital: $1,500 per day, 10 days per year, any hospital'
    ],
    limitations: [
      'NOT MEC',
      'NOT STM',
      'Office visits and preventive care pay nothing out of network',
      'All prescription drugs are not covered',
      'Pre-existing limitation applies to hospital and surgery benefits only'
    ],
    framing:
      '"Goodlife Partners WB Choice is scheduled fixed indemnity. It pays set cash amounts. It is not MEC and it is not short-term medical. Office visits must be in the First Health LBP network."',
    objections: [
      'Set amounts, not the full bill',
      'Office visits are in-network only'
    ],
    compliance:
      'Limited benefit fixed indemnity, not MEC and not STM. 30-day sickness wait. Accident coverage starts on the effective date. 12-month / 12-month pre-existing limitation on hospital and surgery benefits only. 30-day free look. Provider search is firsthealthlbp.com.',
    fitYes: [
      'Can use First Health LBP providers',
      'Wants a flat rate at every age'
    ],
    fitNo: ['Needs prescription coverage', 'Needs out-of-network office visits']
  },
  {
    group: 'Limited',
    name: 'Goodlife Partners WB Select',
    type: 'Limited Benefit / Fixed Indemnity',
    tagline: 'Scheduled fixed indemnity on First Health LBP. Not MEC. Not STM.',
    network: 'First Health Network, a CVS Health company',
    admin: 'Merchants Benefit Administration (MBA)',
    assoc: 'Good Life Partners',
    bestFor: 'Someone who can use First Health LBP providers for office visits',
    notGood:
      'Anyone expecting prescription, telemedicine, or out-of-network office visits',
    idealClient:
      'A member or Working Owner who wants higher visit counts and a flat rate',
    topPoints: [
      'No deductible and no coinsurance',
      'Rates are the same at every age',
      'Enrollment fee: $49.99 one-time',
      'Member: $335.00 / month',
      'Member + Spouse: $500.00 / month',
      'Member + Child(ren): $425.00 / month',
      'Family: $700.00 / month',
      'Primary care: member pays $50, plan pays up to $150, 8 visits per year, in-network only',
      'Inpatient hospital: $2,500 per day, 10 days per year, any hospital'
    ],
    limitations: [
      'NOT MEC',
      'NOT STM',
      'Office visits and preventive care pay nothing out of network',
      'All prescription drugs are not covered',
      'Pre-existing limitation applies to hospital and surgery benefits only'
    ],
    framing:
      '"Goodlife Partners WB Select is scheduled fixed indemnity. It pays set cash amounts. It is not MEC and it is not short-term medical. Office visits must be in the First Health LBP network."',
    objections: [
      'Set amounts, not the full bill',
      'Office visits are in-network only'
    ],
    compliance:
      'Limited benefit fixed indemnity, not MEC and not STM. 30-day sickness wait. Accident coverage starts on the effective date. 12-month / 12-month pre-existing limitation on hospital and surgery benefits only. 30-day free look. Provider search is firsthealthlbp.com.',
    fitYes: [
      'Can use First Health LBP providers',
      'Wants a flat rate at every age'
    ],
    fitNo: ['Needs prescription coverage', 'Needs out-of-network office visits']
  },
  {
    group: 'Limited',
    name: 'HarmonyCare / SigmaCare',
    type: 'Limited Benefit / Fixed Indemnity',
    tagline: 'First Health network fixed indemnity plans',
    network: 'First Health',
    admin: 'American Financial Security Life Insurance Company',
    assoc: 'National Congress of Employers',
    bestFor:
      'Individuals who need fixed indemnity coverage with First Health network access at an affordable price',
    notGood:
      'Anyone expecting full bill coverage; pre-existing conditions; ACA compliance requirement',
    idealClient:
      'Budget-conscious adult needing structured indemnity benefits with First Health network access',
    topPoints: [
      'First Health network access',
      'Fixed indemnity benefits for covered services',
      'PCP visit benefits',
      'Hospital indemnity',
      'Telemedicine access'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'NO mental health coverage',
      'Pre-existing conditions excluded',
      'Fixed indemnity — pays SET AMOUNTS, not actual charges',
      'NOT major medical insurance',
      'Balance billing risk if out-of-network'
    ],
    framing:
      '"HarmonyCare and SigmaCare are fixed indemnity plans — that means the plan pays a set dollar amount toward covered services, not the full bill. You use First Health providers to minimize the gap. The value is the affordable premium for structured benefits."',
    objections: [
      "It only pays a set amount → correct, that's the indemnity structure, which is why the premium is affordable",
      'Not full coverage → disclose clearly: fixed amounts toward services'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health is NOT covered. (5) Pre-existing conditions are excluded. (6) This plan pays FIXED SET AMOUNTS toward services — NOT the full bill. (7) This is a fixed indemnity plan, NOT major medical insurance.',
    fitYes: [
      'Needs affordable structured benefits',
      'Comfortable with fixed indemnity model',
      'Has First Health in-network providers nearby',
      'Budget is primary concern'
    ],
    fitNo: [
      'Expects full bill coverage',
      'Has significant health needs',
      'Needs comprehensive protection',
      'Does not understand indemnity model'
    ]
  },

  {
    group: 'Limited',
    name: 'BWA Paramount',
    type: 'Limited Benefit / Fixed Indemnity',
    tagline: 'Business Workers of America plan via Managed Care network',
    network: 'Managed Care',
    admin: 'BCS Insurance Company',
    assoc: 'Business Workers of America',
    bestFor:
      'Workers needing affordable fixed indemnity coverage through Managed Care network',
    notGood:
      'Pre-existing conditions, full coverage expectation, ACA compliance need',
    idealClient:
      'Working adult affiliated with BWA, needs affordable indemnity structure, Managed Care network access',
    topPoints: [
      'Managed Care network access',
      'Fixed indemnity benefit schedule',
      'Affordable premium structure',
      'Basic hospital and medical benefits'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'NO mental health coverage',
      'Pre-existing conditions excluded',
      'Fixed indemnity — pays SET AMOUNTS, not actual charges',
      'NOT major medical insurance',
      'Balance billing risk if out-of-network'
    ],
    framing:
      '"BWA Paramount is a fixed indemnity benefit plan through the Business Workers of America association. The plan pays set dollar amounts toward covered services — it\'s not full coverage, but it\'s affordable structured protection."',
    objections: [
      'Set amounts only, not full bill coverage',
      'Managed Care network — verify providers',
      'Pre-ex exclusion applies'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health is NOT covered. (5) Pre-existing conditions are excluded. (6) This plan pays FIXED SET AMOUNTS toward services — NOT the full bill. (7) This is a fixed indemnity plan, NOT major medical insurance.',
    fitYes: [
      'BWA association member',
      'Budget-conscious',
      'Understands indemnity model',
      'Managed Care network available in area'
    ],
    fitNo: [
      'Expects comprehensive coverage',
      'Has active conditions',
      'Needs broad network access'
    ]
  },

  {
    group: 'Limited',
    name: 'BWA Americare 2–4',
    type: 'Limited Benefit / Fixed Indemnity',
    tagline: 'PHCS-network indemnity plan through BWA',
    network: 'PHCS',
    admin: 'American Public Life',
    assoc: 'Business Workers of America',
    bestFor:
      'BWA members needing affordable fixed indemnity coverage with PHCS network access',
    notGood:
      'Full coverage expectation, pre-existing conditions, ACA compliance need',
    idealClient:
      'Budget-conscious working adult, BWA affiliated, comfortable with indemnity benefit structure and PHCS network',
    topPoints: [
      'PHCS network access',
      'Fixed indemnity benefit schedule',
      'Tiered plan options (2, 3, 4)',
      'American Public Life backed',
      'Hospital + medical indemnity benefits'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'NO mental health coverage',
      'Pre-existing conditions excluded',
      'Fixed indemnity — pays SET AMOUNTS, not actual charges',
      'NOT major medical insurance',
      'Balance billing risk if out-of-network'
    ],
    framing:
      '"BWA Americare gives you structured indemnity benefits with PHCS network access — one of the largest networks available. It pays set dollar amounts toward covered services. The broad PHCS network helps minimize out-of-pocket gaps."',
    objections: [
      'Set amounts not full coverage → confirm they understand indemnity model',
      'Pre-ex exclusion applies',
      'Not major medical'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health is NOT covered. (5) Pre-existing conditions are excluded. (6) This plan pays FIXED SET AMOUNTS toward services — NOT the full bill. (7) This is a fixed indemnity plan, NOT major medical insurance.',
    fitYes: [
      'Understands indemnity model',
      'PHCS network available in area',
      'Budget is primary concern',
      'BWA association member'
    ],
    fitNo: [
      'Expects full bill coverage',
      'Active health conditions',
      'Needs ACA-equivalent coverage'
    ]
  },

  {
    group: 'Limited',
    name: 'HealthChoice Silver',
    type: 'Limited Benefit / Fixed Indemnity',
    tagline: 'MultiPlan-network indemnity plan',
    network: 'MultiPlan',
    admin: 'American Financial Security Life Insurance Company',
    assoc: 'National Congress of Employers',
    bestFor:
      'Individuals needing affordable fixed indemnity benefits with broad MultiPlan network access',
    notGood:
      'Full coverage expectation, pre-existing conditions, ACA compliance need',
    idealClient:
      'Budget-conscious adult, needs some structured coverage, comfortable with indemnity model, MultiPlan network available',
    topPoints: [
      'MultiPlan network access (broad coverage)',
      'Fixed indemnity benefit schedule',
      'American Financial Security backed',
      'National Congress of Employers association',
      'Hospital + medical indemnity benefits'
    ],
    limitations: [
      'NOT ACA compliant',
      'NO maternity or pregnancy coverage',
      'NO drug or alcohol rehabilitation coverage',
      'NO mental health coverage',
      'Pre-existing conditions excluded',
      'Fixed indemnity — pays SET AMOUNTS, not actual charges',
      'NOT major medical insurance',
      'Balance billing risk if out-of-network'
    ],
    framing:
      '"HealthChoice Silver is a fixed indemnity plan with MultiPlan network access — broad provider coverage. It pays structured dollar amounts toward services. For someone who needs affordable protection and understands the indemnity model, it\'s solid coverage."',
    objections: [
      'Set amounts not full bill → indemnity model, disclosed upfront',
      'Pre-ex excluded',
      'Not ACA or major medical'
    ],
    compliance:
      'REQUIRED DISCLOSURES — say every enrollment: (1) This is NOT ACA-compliant insurance. (2) Maternity and pregnancy are NOT covered. (3) Drug and alcohol rehabilitation is NOT covered. (4) Mental health is NOT covered. (5) Pre-existing conditions are excluded. (6) This plan pays FIXED SET AMOUNTS toward services — NOT the full bill. (7) This is a fixed indemnity plan, NOT major medical insurance.',
    fitYes: [
      'Understands fixed indemnity model',
      'MultiPlan network available',
      'Budget-conscious',
      'Needs structured affordable coverage'
    ],
    fitNo: [
      'Expects comprehensive coverage',
      'Has active health needs',
      'ACA compliance required'
    ]
  }
];

window._toggleBenefitCard = function (id) {
  var card = document.getElementById(id);
  if (!card) return;
  card.classList.toggle('expanded');
  var tog = card.querySelector('.bc-toggle');
  if (tog)
    tog.textContent = card.classList.contains('expanded')
      ? String.fromCharCode(8722)
      : '+';
};

function renderBenefits() {
  // Categorize benefits by index into the BENEFITS array
  var categories = [
    {
      label: 'Core Benefits',
      desc: 'The main coverage features agents explain on every call',
      color: 'var(--accent)',
      indices: [0, 1, 2, 3, 8]
    },
    {
      label: 'Rx & Pharmacy',
      desc: 'Prescription drug coverage and discount programs',
      color: '#7C3AED',
      indices: [4]
    },
    {
      label: 'Rules & Limitations',
      desc: 'Pre-existing conditions, waiting periods, and network rules every agent must disclose',
      color: '#d97706',
      indices: [5, 6, 7]
    }
  ];

  var html =
    '<div class="ph"><div class="pt">Benefit <span>Explainer</span></div><div class="pd">Plain English + sales framing for every benefit. Search or browse by category to learn what each benefit means, how to explain it, and what never to say.</div></div>';

  // Search bar
  html += '<div style="position:relative;margin-bottom:22px;">';
  html +=
    '<svg style="position:absolute;left:16px;top:50%;transform:translateY(-50%);pointer-events:none;" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  html +=
    '<input type="text" id="benefitSearchInput" placeholder="Search benefits — e.g. copay, pre-existing, telemedicine..." oninput="_filterBenefitCards(this.value)" style="width:100%;height:44px;border-radius:999px;border:1.5px solid var(--cha-border-default);padding:0 40px 0 44px;font-size:14px;font-family:var(--font-body);background:var(--cha-bg-muted);color:var(--cha-text-primary);outline:none;transition:border-color 0.15s;" onfocus="this.style.borderColor=\'#5B8DEF\'" onblur="this.style.borderColor=\'var(--cha-border-default)\'" />';
  html +=
    '<button id="benefitSearchClear" type="button" aria-label="Clear benefit search" onclick="_clearBenefitSearch()" style="display:none;position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:#9CA3AF;font-size:18px;line-height:1;padding:4px;">&times;</button>';
  html += '</div>';
  html +=
    '<div id="benefitNoResults" style="display:none;text-align:center;padding:24px 0;color:var(--text-secondary);font-size:14px;">No benefits match your search.</div>';

  // Render each category
  categories.forEach(function (cat) {
    html += '<div class="benefit-cat-section" style="margin-bottom:28px;">';
    // Section header
    html +=
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">';
    html +=
      '<div style="width:4px;height:22px;border-radius:2px;background:' +
      cat.color +
      ';flex-shrink:0;"></div>';
    html +=
      '<div><div style="font-family:var(--font-ui);font-size:16px;font-weight:700;color:var(--text-primary);">' +
      cat.label +
      '</div>';
    html +=
      '<div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">' +
      cat.desc +
      '</div></div>';
    html += '</div>';

    html += '<div class="benefit-cards-wrap">';
    cat.indices.forEach(function (i) {
      var b = BENEFITS[i];
      var cardId = 'bx' + i;
      var searchBits = [
        b.name,
        b.hint || '',
        b.simple || '',
        b.official || '',
        b.frame || '',
        b.misunderstand || '',
        b.notsay || '',
        b.followup || '',
        b.bridge || '',
        b.howItWorks || '',
        b.sayThis || '',
        b.neverSay || '',
        b.ifTheyAsk || ''
      ];
      if (b.byPlan) {
        for (var si = 0; si < b.byPlan.length; si++) {
          searchBits.push(b.byPlan[si].type + ' ' + b.byPlan[si].desc);
        }
      }
      var searchData = escHTML(searchBits.join(' ').toLowerCase());
      html +=
        '<div class="benefit-card benefit-card-item" id="' +
        cardId +
        '" data-benefit-search="' +
        searchData +
        '" onclick="_toggleBenefitCard(\'' +
        cardId +
        '\')">';
      html += '<div class="bc-row">';
      html += '<div class="bc-row-left">';
      html += '<div class="bc-dot" style="background:' + cat.color + '"></div>';
      html += '<div>';
      html += '<div class="bc-name">' + b.name + '</div>';
      html += '<div class="bc-hint">' + (b.hint || '') + '</div>';
      html += '</div></div>';
      html += '<span class="bc-toggle">+</span>';
      html += '</div>';
      html += '<div class="bc-detail">';
      html += '<div class="bc-grid">';
      html += '<div class="bc-box bc-box-blue">';
      html += '<div class="bc-box-lbl bc-lbl-blue">How it works</div>';
      html += '<div class="bc-box-txt">' + b.howItWorks + '</div>';
      html += '</div>';
      html += '<div class="bc-box bc-box-amber">';
      html += '<div class="bc-box-lbl bc-lbl-amber">By plan type</div>';
      if (b.byPlan) {
        for (var pi = 0; pi < b.byPlan.length; pi++) {
          html += '<div class="bc-plan-row">';
          html += '<span class="bc-plan-type">' + b.byPlan[pi].type + '</span>';
          html += '<span class="bc-plan-desc">' + b.byPlan[pi].desc + '</span>';
          html += '</div>';
        }
      }
      html += '</div>';
      html += '<div class="bc-box bc-box-green bc-full">';
      html += '<div class="bc-box-lbl bc-lbl-green">Say this</div>';
      html += '<div class="bc-box-txt">' + b.sayThis + '</div>';
      html += '</div>';
      html += '<div class="bc-box bc-box-red bc-full">';
      html += '<div class="bc-box-lbl bc-lbl-red">Never say</div>';
      html += '<div class="bc-box-txt">' + b.neverSay + '</div>';
      html += '</div>';
      if (b.ifTheyAsk) {
        html += '<div class="bc-box bc-box-blue-light bc-full">';
        html += '<div class="bc-box-lbl bc-lbl-blue">If they ask</div>';
        html += '<div class="bc-box-txt">' + b.ifTheyAsk + '</div>';
        html += '</div>';
      }
      html += '</div>';
      html += '</div>';
      html += '</div>';
    });
    html += '</div>';
    html += '</div>'; // close category section
  });

  var _page_benefits = document.getElementById('page-benefits');
  if (_page_benefits) _page_benefits.innerHTML = html;
}

function _filterBenefitCards(query) {
  var q = (query || '').toLowerCase().trim();
  var clearBtn = document.getElementById('benefitSearchClear');
  var noResults = document.getElementById('benefitNoResults');
  if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';
  var cards = document.querySelectorAll('.benefit-card-item');
  var visibleCount = 0;
  cards.forEach(function (card) {
    if (!q) {
      card.style.display = '';
      visibleCount++;
      return;
    }
    var searchStr =
      (card.getAttribute('data-benefit-search') || '') +
      ' ' +
      card.textContent.toLowerCase();
    var match = searchStr.indexOf(q) !== -1;
    card.style.display = match ? '' : 'none';
    if (match) visibleCount++;
  });
  // Show/hide category sections that have no visible cards
  document.querySelectorAll('.benefit-cat-section').forEach(function (sec) {
    var vis = 0;
    sec.querySelectorAll('.benefit-card-item').forEach(function (c) {
      if (c.style.display !== 'none') vis++;
    });
    sec.style.display = q && vis === 0 ? 'none' : '';
  });
  if (noResults)
    noResults.style.display = q && visibleCount === 0 ? 'block' : 'none';
}

function _clearBenefitSearch() {
  var input = document.getElementById('benefitSearchInput');
  if (input) {
    input.value = '';
    _filterBenefitCards('');
    input.focus();
  }
}

// ══════════════════════════════════════════════════════
// RENDER: PLANS
// ══════════════════════════════════════════════════════
var activePlanGroup = 'All';

function isDisplayablePlanDoc(plan) {
  if (!plan) return false;
  var id = String(plan.id || '').toLowerCase();
  var type = String(plan.type || '').toLowerCase();
  var carrier = String(plan.carrier || '').trim();
  var network = String(plan.network || '').trim();
  if (!String(plan.name || '').trim()) return false;
  if (id.indexOf('kb-') === 0) return false;
  if (type === 'knowledge base pdf') return false;
  if (carrier === '—' && network === '—') return false;
  return true;
}

function renderPlans() {
  var html =
    '<div class="ph">' +
    '<div class="pt">Plan <span>Vault</span></div>' +
    '<div class="pd">Find the right plan for every client.</div>' +
    '</div>';

  // P3 Task 10: Sticky filter bar — wraps the tab pills and search
  // input so they stay visible while scrolling through plan cards.
  html += '<div class="plans-filter-bar">';

  // ── Pill Tabs ──
  var tabDefs = [
    { key: 'All', label: 'All', color: 'var(--text-primary)' },
    { key: 'MEC', label: 'MEC', color: '#22c55e' },
    { key: 'STM', label: 'STM', color: '#5B8DEF' },
    { key: 'Limited', label: 'Limited', color: '#7C3AED' }
  ];
  html += '<div style="display:flex;gap:8px;margin-bottom:16px;">';
  tabDefs.forEach(function (t) {
    var isActive = t.key === activePlanGroup;
    html +=
      '<button onclick="setPlanGroup(\'' +
      t.key +
      '\')" style="padding:9px 22px;border-radius:999px;font-family:var(--font-ui);font-size:14px;font-weight:600;cursor:pointer;transition:all 0.15s;border:2px solid ' +
      (isActive ? t.color : 'var(--cha-border-default)') +
      ';background:' +
      (isActive ? t.color : 'var(--cha-bg-card)') +
      ';color:' +
      (isActive ? '#fff' : 'var(--cha-text-secondary)') +
      ';">' +
      t.label +
      '</button>';
  });
  html += '</div>';

  // ── Search Bar ──
  html +=
    '<div id="planSearchWrap" style="position:relative;margin-bottom:16px;">';
  html +=
    '<svg style="position:absolute;left:16px;top:50%;transform:translateY(-50%);pointer-events:none;" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  html +=
    '<input type="text" id="planSearchInput" placeholder="Search by plan name, benefit, or coverage type..." oninput="filterPlanSearch(this.value)" style="width:100%;height:44px;border-radius:999px;border:1.5px solid var(--cha-border-default);padding:0 40px 0 44px;font-size:14px;font-family:var(--font-body);background:var(--cha-bg-muted);color:var(--cha-text-primary);outline:none;transition:border-color 0.15s;" onfocus="this.style.borderColor=\'#5B8DEF\'" onblur="this.style.borderColor=\'var(--cha-border-default)\'" />';
  html +=
    '<button id="planSearchClear" type="button" aria-label="Clear plan search" onclick="clearPlanSearch()" style="display:none;position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:#9CA3AF;font-size:18px;line-height:1;padding:4px;">&times;</button>';
  html += '</div>';
  html += '</div>'; // close .plans-filter-bar
  html +=
    '<div id="planNoResults" style="display:none;text-align:center;padding:24px 0;color:var(--text-secondary);font-size:14px;">No plans match your search.</div>';
  html += '<div id="planGroupsWrap"></div>';

  // P3 Task 11: Plan detail drawer — slide-in panel replacing the
  // old inline expand pattern. Skeleton is injected once per render;
  // openPlanDrawer() populates it from the (hidden) inline pv-detail.
  html +=
    '<div id="plan-drawer-overlay" class="plan-drawer-overlay" onclick="closePlanDrawer()"></div>';
  html +=
    '<div id="plan-drawer" class="plan-drawer" role="dialog" aria-modal="true" aria-labelledby="plan-drawer-title" aria-hidden="true">' +
    '<div class="plan-drawer-header">' +
    '<div id="plan-drawer-title" class="plan-drawer-title"></div>' +
    '<button type="button" class="plan-drawer-close" aria-label="Close plan details" onclick="closePlanDrawer()">&times;</button>' +
    '</div>' +
    '<div id="plan-drawer-body" class="plan-drawer-body"></div>' +
    '</div>';
  var _page_plans =
    document.getElementById('allplans-vault') ||
    document.getElementById('page-plans');
  if (_page_plans) _page_plans.innerHTML = html;
  renderPlanGroups();
}

// ── Plan Search ──
function filterPlanSearch(query) {
  var q = (query || '').toLowerCase().trim();
  var clearBtn = document.getElementById('planSearchClear');
  var noResults = document.getElementById('planNoResults');
  if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';
  var wrap = document.getElementById('planGroupsWrap');
  if (!wrap) return;
  var cards = wrap.querySelectorAll('.plan-card');
  var visibleCount = 0;
  cards.forEach(function (card) {
    if (!q) {
      card.style.display = '';
      visibleCount++;
      return;
    }
    // Search data-plan-search attribute first (name, type, network, carrier, assoc), fallback to textContent
    var searchStr =
      (card.getAttribute('data-plan-search') || '') +
      ' ' +
      card.textContent.toLowerCase();
    var match = searchStr.indexOf(q) !== -1;
    card.style.display = match ? '' : 'none';
    if (match) visibleCount++;
  });
  // Also show/hide group headers
  var groups = wrap.querySelectorAll('[data-plan-group]');
  groups.forEach(function (grp) {
    var vis = 0;
    grp.querySelectorAll('.plan-card').forEach(function (c) {
      if (c.style.display !== 'none') vis++;
    });
    grp.style.display = q && vis === 0 ? 'none' : '';
  });
  if (noResults)
    noResults.style.display = q && visibleCount === 0 ? 'block' : 'none';
}

function clearPlanSearch() {
  var input = document.getElementById('planSearchInput');
  if (input) {
    input.value = '';
    filterPlanSearch('');
    input.focus();
  }
}

function setPlanGroup(g) {
  activePlanGroup = g;
  renderPlans();
}

function _toggleVaultPlanGroup(ev) {
  var row = ev && ev.currentTarget;
  if (!row || !row.classList || !row.classList.contains('plan-group-row'))
    return;
  var t = ev.target;
  if (
    t &&
    t.closest &&
    (t.closest('button') || t.closest('a') || t.closest('.plan-card'))
  )
    return;
  row.classList.toggle('expanded');
  var ind = row.querySelector('.plan-group-expand-ind');
  if (ind)
    ind.textContent = row.classList.contains('expanded') ? '\u2212' : '+';
}

function renderPlanGroups() {
  var wrap = document.getElementById('planGroupsWrap');
  if (!wrap) return;

  var groupDefs = [
    {
      key: 'MEC',
      label: 'MEC Plans',
      desc: 'Minimum Essential Coverage',
      borderColor: '#22c55e'
    },
    {
      key: 'STM',
      label: 'Short-Term Medical',
      desc: 'Temporary bridge coverage',
      borderColor: '#5B8DEF'
    },
    {
      key: 'Limited',
      label: 'Limited Benefit Plans',
      desc: 'Fixed indemnity',
      borderColor: '#7C3AED'
    }
  ];
  var showGroups =
    activePlanGroup === 'All'
      ? groupDefs
      : groupDefs.filter(function (g) {
          return g.key === activePlanGroup;
        });

  // Simple divider
  var _divider = function (label) {
    return (
      '<div style="font-family:var(--font-ui);font-size:11px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.08em;margin:14px 0 8px;padding-top:12px;border-top:1px solid #E5E7EB;">' +
      label +
      '</div>'
    );
  };

  var html = '';
  showGroups.forEach(function (grp) {
    var docs = POLICY_DOCS.filter(function (p) {
      return p.group === grp.key && isDisplayablePlanDoc(p);
    });
    if (!docs.length) return;

    html +=
      '<div class="plan-group-row" data-plan-group="' +
      grp.key +
      '" onclick="_toggleVaultPlanGroup(event)">';
    html +=
      '<div class="plan-group-header">' +
      '<div style="flex:1;min-width:0;">' +
      '<div class="plan-group-name">' +
      grp.label +
      '</div>' +
      '<div class="plan-group-oneliner">' +
      grp.desc +
      '</div>' +
      '</div>' +
      '<span class="plan-type-badge">' +
      grp.key +
      '</span>' +
      '<span class="plan-group-expand-ind benefit-expand-indicator" aria-hidden="true">+</span>' +
      '</div>';
    html +=
      '<div class="plan-group-detail" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;padding:10px 0;">';

    docs.forEach(function (doc) {
      var badgeBg =
        grp.key === 'MEC'
          ? 'rgba(34,197,94,0.10)'
          : grp.key === 'STM'
            ? 'rgba(91,141,239,0.10)'
            : 'rgba(124,58,237,0.10)';
      var badgeColor =
        grp.key === 'MEC'
          ? '#22c55e'
          : grp.key === 'STM'
            ? '#5B8DEF'
            : '#7C3AED';

      var planSearchStr = (
        doc.name +
        ' ' +
        doc.type +
        ' ' +
        doc.network +
        ' ' +
        doc.carrier +
        ' ' +
        (doc.assoc || '') +
        ' ' +
        doc.group
      ).toLowerCase();

      var networkPill = doc.network
        ? '<span style="font-size:9px;padding:2px 7px;border-radius:999px;background:#f1f3f9;color:#64748b;font-weight:500;border:1px solid #e2e8f0;">' +
          escHTML(doc.network) +
          '</span>'
        : '';
      var carrierPill = doc.carrier
        ? '<span style="font-size:9px;padding:2px 7px;border-radius:999px;background:#f1f3f9;color:#64748b;font-weight:500;border:1px solid #e2e8f0;">' +
          escHTML(doc.carrier) +
          '</span>'
        : '';

      html +=
        '<div class="plan-card" data-plan-search="' +
        escHTML(planSearchStr) +
        '" id="pv-' +
        doc.id +
        '" onclick="openPlanDrawer(\'' +
        doc.id +
        "')\" style=\"background:var(--cha-bg-card,#fff);border:1px solid var(--border-default,#e5e7eb);border-radius:16px;padding:16px 18px;cursor:pointer;transition:all 0.15s ease;display:flex;flex-direction:column;justify-content:space-between;min-height:120px;align-self:stretch;\" onmouseover=\"this.style.borderColor='#5175f1';this.style.boxShadow='0 0 0 2px rgba(81,117,241,0.15)';this.style.transform='translateY(-1px)'\" onmouseout=\"this.style.borderColor='var(--border-default,#e5e7eb)';this.style.boxShadow='none';this.style.transform='none'\">" +
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">' +
        '<span style="font-family:var(--font-ui);font-size:14px;font-weight:700;color:var(--text-primary);line-height:1.3;">' +
        escHTML(doc.name) +
        '</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:4px;margin-bottom:6px;">' +
        '<span style="font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:2px 8px;border-radius:999px;background:' +
        badgeBg +
        ';color:' +
        badgeColor +
        ';">' +
        grp.key +
        '</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:3px;">' +
        networkPill +
        carrierPill +
        '</div>' +
        '</div>';

      // ── EXPANDED: flat sections ──
      html +=
        '<div class="pv-detail" id="pv-detail-' +
        doc.id +
        '" style="display:none;border-top:1px solid #E5E7EB;padding:14px 18px;">';

      // Meta badges
      html +=
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">';
      html +=
        '<span style="font-family:var(--font-ui);font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;border-radius:999px;background:rgba(46,125,82,0.08);color:#2E7D52;border:1px solid rgba(46,125,82,0.15);">' +
        doc.network +
        '</span>';
      html +=
        '<span style="font-family:var(--font-ui);font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;border-radius:999px;background:rgba(92,104,120,0.07);color:#5C6878;border:1px solid rgba(92,104,120,0.14);">' +
        doc.carrier +
        '</span>';
      if (doc.assoc)
        html +=
          '<span style="font-family:var(--font-ui);font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:3px 8px;border-radius:999px;background:rgba(196,150,10,0.08);color:#A07A06;border:1px solid rgba(196,150,10,0.15);">' +
          doc.assoc +
          '</span>';
      html += '</div>';

      // Coverage highlights (max 5)
      var topBullets = [];
      doc.benefits.forEach(function (bcat) {
        bcat.items.forEach(function (item) {
          if (
            topBullets.length < 5 &&
            item.indexOf('NOT covered') === -1 &&
            item.indexOf('not covered') === -1
          )
            topBullets.push(item);
        });
      });
      if (topBullets.length) {
        html += _divider('Coverage Highlights');
        topBullets.forEach(function (b) {
          html +=
            '<div style="font-size:13px;color:var(--text-secondary);padding-left:8px;margin-bottom:2px;line-height:1.5;">&#8226; ' +
            b +
            '</div>';
        });
      }

      // Rx Coverage
      var rxItems = [];
      doc.benefits.forEach(function (bcat) {
        if (bcat.category.toLowerCase().indexOf('prescription') !== -1) {
          bcat.items.forEach(function (item) {
            rxItems.push(item);
          });
        }
      });
      if (rxItems.length) {
        html += _divider('Rx Coverage');
        rxItems.forEach(function (item) {
          html +=
            '<div style="font-size:13px;color:var(--text-secondary);line-height:1.5;">' +
            item +
            '</div>';
        });
      }

      // Waiting Periods
      html += _divider('Waiting Periods');
      doc.waitingPeriods.forEach(function (w) {
        html +=
          '<div style="font-size:13px;color:var(--text-secondary);line-height:1.5;">' +
          w +
          '</div>';
      });

      // Pre-Ex Rules
      html += _divider('Pre-Ex Rules');
      html +=
        '<div style="font-size:13px;color:var(--text-secondary);line-height:1.5;">' +
        doc.preEx +
        '</div>';

      // Exclusions — flat list, no collapsible
      if (doc.limitations.length) {
        html += _divider('Exclusions');
        doc.limitations.forEach(function (lim) {
          html +=
            '<div style="font-size:13px;color:var(--text-secondary);padding-left:8px;margin-bottom:2px;line-height:1.5;"><span style="color:#DC2626;">&#10005;</span> ' +
            lim +
            '</div>';
        });
      }

      // Sales framing / fit / script compliance → Live Call → Rebuttals
      // (Plan Vault cards stay data-only: benefits, limits, carrier facts.)
      html += _divider('Agent scripts');
      html +=
        '<div style="font-size:13px;color:var(--text-secondary);line-height:1.55;padding:10px 12px;background:var(--cha-bg-muted);border-radius:12px;border:1px solid #e2e8f0;">' +
        'Framing, best-fit / not-a-fit, and delivery notes for this plan family live under ' +
        '<strong>Live Call → Rebuttals</strong> (Plan fit &amp; framing section).</div>';

      // Source (canonical file lives under /knowledge_base only)
      html +=
        '<div style="font-size:11px;color:var(--text-muted);margin-top:12px;padding-top:8px;border-top:1px solid #E5E7EB;">Source: <a href="' +
        escHTML(chaKnowledgeBaseUrl(doc.source)) +
        '" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">' +
        escHTML(doc.source) +
        '</a></div>';
      html += '</div>'; // close pv-detail
    });
    html += '</div></div>';
  });
  wrap.innerHTML = html;
}

// P3 Task 11: Plan detail drawer — slide-in panel.
// Pulls the plan's name + already-generated pv-detail HTML into the
// drawer so we don't duplicate render logic. The inline pv-detail
// stays hidden (CSS) and acts purely as a data source.
function openPlanDrawer(id) {
  var drawer = document.getElementById('plan-drawer');
  var overlay = document.getElementById('plan-drawer-overlay');
  var title = document.getElementById('plan-drawer-title');
  var body = document.getElementById('plan-drawer-body');
  var detail = document.getElementById('pv-detail-' + id);
  if (!drawer || !overlay || !title || !body || !detail) return;

  // Resolve the plan name from POLICY_DOCS (fallback: first h-line text).
  var name = id;
  try {
    if (typeof POLICY_DOCS !== 'undefined') {
      var doc = POLICY_DOCS.find(function (p) {
        return p.id === id;
      });
      if (doc) name = doc.name;
    }
  } catch (_e) {
    /* ignore */
  }
  title.textContent = name;
  body.innerHTML = detail.innerHTML;
  drawer.classList.add('open');
  overlay.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('plan-drawer-lock');

  // Set sticky plan context (matches old togglePlanVault behavior)
  if (typeof setActivePlan === 'function') {
    try {
      var d2 =
        typeof POLICY_DOCS !== 'undefined'
          ? POLICY_DOCS.find(function (p) {
              return p.id === id;
            })
          : null;
      if (d2) setActivePlan(d2.id, d2.name, d2.group || d2.type || '');
    } catch (_e) {
      /* ignore */
    }
  }

  // Scroll the drawer body to top so every open starts at the top.
  try {
    body.scrollTop = 0;
  } catch (_e) {
    /* ignore */
  }
}

function closePlanDrawer() {
  var drawer = document.getElementById('plan-drawer');
  var overlay = document.getElementById('plan-drawer-overlay');
  if (!drawer || !overlay) return;
  drawer.classList.remove('open');
  overlay.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('plan-drawer-lock');
}

// Global Escape key handler for the drawer (registered once).
if (typeof window !== 'undefined' && !window._planDrawerKeyBound) {
  window._planDrawerKeyBound = true;
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var drawer = document.getElementById('plan-drawer');
    if (drawer && drawer.classList.contains('open')) {
      closePlanDrawer();
    }
  });
}

var _openPlanVault = null;
function _updateToggleBtn(id, open) {
  var btn = document.getElementById('pv-toggle-' + id);
  if (!btn) return;
  var textEl = btn.querySelector('.pv-toggle-text');
  if (textEl) textEl.textContent = open ? 'Hide Details' : 'View Details';
}
function togglePlanVault(id) {
  var detail = document.getElementById('pv-detail-' + id);
  var chev = document.getElementById('pv-chev-' + id);
  var card = document.getElementById('pv-' + id);
  if (!detail) return;
  var isOpen = detail.style.display !== 'none';
  // Close any other open card
  if (_openPlanVault && _openPlanVault !== id) {
    var prev = document.getElementById('pv-detail-' + _openPlanVault);
    var prevChev = document.getElementById('pv-chev-' + _openPlanVault);
    if (prev) prev.style.display = 'none';
    if (prevChev) {
      prevChev.style.transform = '';
    }
    _updateToggleBtn(_openPlanVault, false);
  }
  if (isOpen) {
    detail.style.display = 'none';
    if (chev) {
      chev.style.transform = '';
    }
    _updateToggleBtn(id, false);
    _openPlanVault = null;
  } else {
    detail.style.display = 'block';
    if (chev) {
      chev.style.transform = 'rotate(180deg)';
    }
    _updateToggleBtn(id, true);
    _openPlanVault = id;
    // Set sticky plan context
    if (
      typeof POLICY_DOCS !== 'undefined' &&
      typeof setActivePlan === 'function'
    ) {
      var doc = POLICY_DOCS.find(function (p) {
        return p.id === id;
      });
      if (doc) setActivePlan(doc.id, doc.name, doc.group || doc.type || '');
    }
    setTimeout(function () {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }
}

// ══════════════════════════════════════════════════════
// RENDER: NETWORK GUIDE
// ══════════════════════════════════════════════════════
// Network Guide (Oct 2026 lineup). One card per network with the
// current plans on it, how to search, and a Find a provider button.
// A plan search filters the cards and highlights the matching plan.
var CHA_NETWORK_GUIDE = [
  {
    name: 'First Health',
    how: 'providerlocator.firsthealth.com: enter zip code, search by doctor name or specialty.',
    notes: [
      'Pax Health members can also search firsthealthlbp.com or call (800) 226-5116. NJ and NY members use the MagnaCare network.',
      'WB Select and WB Choice members can also search firsthealthlbp.com or call (800) 226-5116.'
    ],
    links: [
      {
        label: 'Find a provider',
        url: 'https://providerlocator.firsthealth.com'
      }
    ],
    plans: [
      ['Allstate Health Access', 'NEO'],
      ['WB Select', 'NEO'],
      ['WB Choice', 'NEO'],
      ['Harmony Care PLUS', 'FE'],
      ['Harmony Care', 'FE'],
      ['Advanced Wellness PLUS', 'FE'],
      ['Sigma Care PLUS', 'FE'],
      ['GoodHealth (GHDP)', 'FE'],
      ['Pax Health', 'FE'],
      ['HD HealthAscent', 'PR'],
      ['RiseHealth STM', 'PR'],
      ['TVP Health', 'PR'],
      ['PrimeProtect', 'PR']
    ]
  },
  {
    name: 'PHCS / MultiPlan',
    how: 'providersearch.multiplan.com: PHCS plans select PHCS Practitioner & Ancillary; MultiPlan plans select MultiPlan. Then enter zip code.',
    notes: [],
    links: [
      { label: 'Find a provider', url: 'https://providersearch.multiplan.com' }
    ],
    plans: [
      ['Pinnacle STM', 'NEO'],
      ['SmartHealth STM', 'NEO'],
      ['Access Health STM', 'FE'],
      ['BWA Americare', 'FE'],
      ['Pinnacle Protect 2-4', 'NEO'],
      ['Health Choice Silver', 'FE'],
      ['CrownPoint STM', 'PR'],
      ['AWA TrueHealth', 'PR'],
      ['AdvantCare', 'PR']
    ]
  },
  {
    name: 'First Health + MultiPlan',
    how: 'Check both: providerlocator.firsthealth.com and providersearch.multiplan.com.',
    notes: [],
    links: [
      { label: 'First Health', url: 'https://providerlocator.firsthealth.com' },
      { label: 'MultiPlan', url: 'https://providersearch.multiplan.com' }
    ],
    plans: [['AFRP Galena STM', 'NEO']]
  },
  {
    name: 'Cigna PPO',
    how: 'hcpdirectory.cigna.com: enter address or zip, then search by doctor type or name.',
    notes: [],
    links: [
      {
        label: 'Find a provider',
        url: 'https://hcpdirectory.cigna.com/web/public/consumer/directory/search'
      }
    ],
    plans: [
      ['Harbor STM', 'NEO'],
      ['NexusCare PPO STM', 'PR']
    ]
  },
  {
    name: 'Aetna Open Choice PPO',
    how: 'myallstatehealthsolutions.com/aetnaopenchoiceppo: search by name, specialty or zip.',
    notes: [],
    links: [
      {
        label: 'Find a provider',
        url: 'https://myallstatehealthsolutions.com/aetnaopenchoiceppo'
      }
    ],
    plans: [['Allstate STM PPO', 'NEO']]
  },
  {
    name: 'No network required',
    how: 'No provider search. BWA Paramount: bills are repriced by Medical Bill Repricer (MBR). NexusCare Base STM: the plan pays its own eligible amounts (reference-based pricing).',
    notes: [],
    links: [],
    plans: [
      ['BWA Paramount', 'FE'],
      ['NexusCare Base STM', 'PR']
    ]
  }
];

var ngQuery = '';
var ngPlatform = 'All';

function _ngSegHtml() {
  var counts = { All: 0, NEO: 0, FE: 0, PR: 0 };
  CHA_NETWORK_GUIDE.forEach(function (n) {
    n.plans.forEach(function (p) {
      counts.All++;
      counts[p[1]] = (counts[p[1]] || 0) + 1;
    });
  });
  var segs = [
    ['All', 'All plans', counts.All, 'all'],
    ['NEO', 'NEO', counts.NEO, 'neo'],
    ['FE', 'FirstEnroll', counts.FE, 'fe'],
    ['PR', 'Premier', counts.PR, 'pr']
  ];
  var notes = {
    All: 'NEO bills through Neo Health Solutions. FirstEnroll bills through FirstEnroll. Premier bills through Premier Health Solutions.',
    NEO: 'Billing: Neo Health Solutions',
    FE: 'Billing: FirstEnroll',
    PR: 'Billing: Premier Health Solutions'
  };
  return (
    '<div class="qr-seg" role="group" aria-label="Platform">' +
    segs
      .map(function (h) {
        var on = ngPlatform === h[0];
        return (
          '<button type="button" class="qr-seg-btn qr-seg-' +
          h[3] +
          (on ? ' is-on' : '') +
          '" aria-pressed="' +
          (on ? 'true' : 'false') +
          '" onclick="ngSetPlatform(\'' +
          h[0] +
          '\')">' +
          h[1] +
          ' <span class="qr-seg-count">' +
          h[2] +
          '</span></button>'
        );
      })
      .join('') +
    '</div><p class="qr-seg-note">' +
    notes[ngPlatform] +
    '</p>'
  );
}

function ngSetPlatform(v) {
  ngPlatform = v;
  var seg = document.getElementById('ng-seg');
  if (seg) seg.innerHTML = _ngSegHtml();
  var grid = document.getElementById('ng-grid');
  if (grid) grid.innerHTML = _ngCardsHtml();
}

function _ngEsc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function _ngPillsHtml(plans, q) {
  var out = '';
  plans.forEach(function (p) {
    var match = q && p[0].toLowerCase().indexOf(q) !== -1;
    var label = p[0];
    var tip = '';
    if (label === 'WB Select' || label === 'WB Choice') {
      tip =
        ' title="Members can also use firsthealthlbp.com or call (800) 226-5116"';
    }
    out +=
      '<span class="ng7-pill' +
      (match ? ' ng7-pill-hit' : '') +
      '"' +
      tip +
      '>' +
      _ngEsc(label) +
      '</span>';
  });
  return out;
}

function _ngCardsHtml() {
  var q = ngQuery.toLowerCase().replace(/^\s+|\s+$/g, '');
  var html = '';
  var shown = 0;
  CHA_NETWORK_GUIDE.forEach(function (n0) {
    var plans = n0.plans.filter(function (p) {
      return ngPlatform === 'All' || p[1] === ngPlatform;
    });
    if (!plans.length) return;
    var n = {
      name: n0.name,
      how: n0.how,
      links: n0.links,
      plans: plans
    };
    var hit =
      !q ||
      n.name.toLowerCase().indexOf(q) !== -1 ||
      n.plans.some(function (p) {
        return p[0].toLowerCase().indexOf(q) !== -1;
      });
    if (!hit) return;
    shown++;
    html +=
      '<div class="ng7-card"><div class="ng7-top"><h3 class="ng7-name">' +
      _ngEsc(n.name) +
      '</h3><span class="ng7-count">' +
      n.plans.length +
      (n.plans.length === 1 ? ' plan' : ' plans') +
      '</span></div>';
    html += '<div class="ng7-pills">' + _ngPillsHtml(n.plans, q) + '</div>';
    html += '<div class="ng7-foot">';
    if (n.links.length) {
      n.links.forEach(function (l) {
        html +=
          '<a class="ng7-btn" href="' +
          _ngEsc(l.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          _ngEsc(n.links.length > 1 ? l.label : 'Find a provider') +
          '</a>';
      });
    } else {
      html += '<p class="ng7-note">' + _ngEsc(n.how) + '</p>';
    }
    html += '</div></div>';
  });
  if (!shown) {
    html = '<p class="ng-empty">No plan matches that name.</p>';
  }
  return html;
}

function ngSearch(value) {
  ngQuery = String(value || '');
  var grid = document.getElementById('ng-grid');
  if (grid) grid.innerHTML = _ngCardsHtml();
}

function renderNetworkexplainer() {
  var page = document.getElementById('page-networkexplainer');
  if (!page) return;
  page.innerHTML =
    '<div class="ng7-page">' +
    '<p class="ng7-confirm">Always confirm the doctor is in network before quoting.</p>' +
    '<div id="ng-seg">' +
    _ngSegHtml() +
    '</div>' +
    '<input id="ng-search" class="ng7-search" type="search" placeholder="Search a plan" aria-label="Search a plan" oninput="ngSearch(this.value)" value="' +
    _ngEsc(ngQuery) +
    '">' +
    '<div id="ng-grid" class="ng7-grid">' +
    _ngCardsHtml() +
    '</div></div>';
}

// ══════════════════════════════════════════════════════
// AUTO-CLEAR SEARCH INPUTS WHEN AGENT SELECTS A PLAN
// When the agent clicks a plan button in the Benefits Reference
// panel's .br-plan-bar, clear every search/input box so the next
// action starts fresh. Uses event delegation on document so it
// works for dynamically-created plan buttons (chat.js creates them)
// without ever modifying chat.js itself. Runs after chat.js's own
// onclick handler (bubbling phase), so it cannot interfere with
// plan selection logic.
// ══════════════════════════════════════════════════════
document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || typeof t.closest !== 'function') return;
  var btn = t.closest('.br-plan-btn');
  if (!btn) return;
  // Benefits Reference chat textarea
  var chatInput = document.getElementById('br-input');
  if (chatInput) chatInput.value = '';
  // Benefits Reference in-panel plan search
  var brPlanSearch = document.getElementById('br-plan-search');
  if (brPlanSearch) brPlanSearch.value = '';
  // Plans tab search (if that page is also open)
  var planSearch = document.getElementById('planSearchInput');
  if (planSearch) {
    planSearch.value = '';
    if (typeof filterPlanSearch === 'function') filterPlanSearch('');
  }
});

// Dashboard: similar plans (read-only POLICY_DOCS; additive helper for app.js)
function chaPickSimilarPlansForDash(plan, limit) {
  if (!plan || typeof POLICY_DOCS === 'undefined' || !POLICY_DOCS.length)
    return [];
  var lim = Math.min(8, Math.max(1, Number(limit) || 3));
  var net = String(plan.network || '')
    .trim()
    .toLowerCase();
  var typ = String(plan.type || '')
    .trim()
    .toLowerCase();
  var scored = [];
  var i;
  for (i = 0; i < POLICY_DOCS.length; i++) {
    var p = POLICY_DOCS[i];
    if (!p || String(p.id) === String(plan.id)) continue;
    if (
      typeof _pdIsDisplayablePlan === 'function' &&
      !_pdIsDisplayablePlan(p)
    ) {
      continue;
    }
    var pn = String(p.network || '')
      .trim()
      .toLowerCase();
    var pt = String(p.type || '')
      .trim()
      .toLowerCase();
    var score = 0;
    if (net && pn === net) score += 3;
    if (typ && pt === typ) score += 2;
    if (score > 0) scored.push({ p: p, score: score });
  }
  scored.sort(function (a, b) {
    return (
      b.score - a.score || String(a.p.name).localeCompare(String(b.p.name))
    );
  });
  var out = [];
  for (i = 0; i < scored.length && out.length < lim; i++) {
    out.push(scored[i].p);
  }
  return out;
}

// Training > Benefit Talk Tracks (moved from Plans > Benefits, Oct 2026).
// Shows each benefit's coaching lines exactly as written in BENEFITS.
function renderBenefitTalkTracks() {
  var el = document.getElementById('page-benefittalk');
  if (!el) return;
  var html =
    '<div class="ph"><div class="pt">Benefit <span>Talk Tracks</span></div><div class="pd">What to say, what never to say, and how to answer.</div></div><div class="bt-list">';
  for (var i = 0; i < BENEFITS.length; i++) {
    var b = BENEFITS[i];
    html += '<section class="bt-card" id="bt' + i + '">';
    html +=
      '<h2 class="bt-name">' + escHTML(b.name) + '</h2><div class="bt-grid">';
    if (b.sayThis) {
      html +=
        '<div class="bt-box"><span class="bt-label">Say this</span>' +
        escHTML(b.sayThis) +
        '</div>';
    }
    if (b.neverSay) {
      html +=
        '<div class="bt-box bt-box-never"><span class="bt-label">Never say</span>' +
        escHTML(b.neverSay) +
        '</div>';
    }
    if (b.ifTheyAsk) {
      html +=
        '<div class="bt-box"><span class="bt-label">If they ask</span>' +
        escHTML(b.ifTheyAsk) +
        '</div>';
    }
    html += '</div></section>';
  }
  html += '</div>';
  el.innerHTML = html;
}

// Plans > Quick Reference. Who is behind every current NEO, FirstEnroll and
// Premier plan. Network, association, underwriter and claims come from the
// NEO, FirstEnroll and Premier plan details sheets (Oct 2026). Billing is
// the name each plan's script tells the client (CHA Sales Script, Oct 21).
// Premier plans have no Plan Vault card yet; their tile opens the script.
var CHA_QUICK_REF = [
  {
    name: 'Harbor STM',
    platform: 'NEO',
    type: 'STM',
    tiers: 'Essential / Access / Secure',
    network: 'Cigna Healthcare PPO (Shared Administration)',
    assoc: 'American Workers Association (AWA)',
    uw: 'Everest Reinsurance Co. (or Everest Denali Ins. Co. by state), underwriter and plan administrator',
    claims: 'Administrative Concepts, Inc.',
    billing: 'Neo Health Solutions',
    vault: 'harborstmessential',
    script: 'Harbor STM Essential'
  },
  {
    name: 'Pinnacle STM',
    platform: 'NEO',
    type: 'STM',
    tiers: 'Traditional',
    network: 'PHCS Practitioner & Ancillary (MultiPlan)',
    assoc: 'American Workers Association (AWA)',
    uw: 'Everest Reinsurance Company',
    claims: 'Not listed on NEO info page',
    billing: 'Neo Health Solutions',
    vault: 'pinnacle',
    script: 'NEO Pinnacle STM Traditional'
  },
  {
    name: 'AFRP Galena STM',
    platform: 'NEO',
    type: 'STM',
    tiers: 'Economy / Standard / Elite',
    network: 'First Health + MultiPlan (SGIC dual-network lookup)',
    assoc: 'AFRP (membership and billing)',
    uw: 'SGIC (Southern Guaranty Insurance Company)',
    claims: 'Claims and eligibility 888-304-7442 / Pre-auth 888-275-7916',
    billing: 'Neo Health Solutions (NEO info page: AFRP 866-870-7730)',
    vault: 'galena',
    script: 'AFRP Galena STM Elite'
  },
  {
    name: 'SmartHealth STM',
    platform: 'NEO',
    type: 'STM',
    tiers: 'Traditional / Limited',
    network: 'PHCS Practitioner with Ancillary (MultiPlan)',
    assoc: 'NCE Association (National Congress of Employers)',
    uw: 'American Financial Security Life Ins. Co. / Standard Life & Casualty Ins. Co. (by state)',
    claims: 'Not listed on NEO info page',
    billing: 'Neo Health Solutions',
    vault: 'smarthealth',
    script: 'Smart Health STM Traditional'
  },
  {
    name: 'Allstate STM PPO',
    platform: 'NEO',
    type: 'STM',
    tiers: 'Enhanced / Copay Enhanced / Essentials',
    network: 'Aetna Open Choice PPO',
    assoc: 'LIFE Association',
    uw: 'National Health Insurance Co. / Integon National Insurance Co. / Integon Indemnity Corp. (by state)',
    billing: 'Neo Health Solutions',
    vault: 'allstatestm'
  },
  {
    name: 'Allstate Health Access',
    platform: 'NEO',
    type: 'Limited',
    tiers: 'One plan',
    network: 'First Health',
    assoc: 'LIFE Association',
    uw: 'National Health Insurance Co. / Integon National Insurance Co. / Integon Indemnity Corp. (by state)',
    billing: 'Neo Health Solutions',
    vault: 'allstatehealthaccess'
  },
  {
    name: 'SmartChoice',
    platform: 'NEO',
    type: 'ERISA',
    tiers: '1500 / 2500 / 3000 / 3500 - ERISA plan, Working Owner eligibility',
    network: 'First Health - in-network only',
    assoc: 'Population Science Management',
    uw: 'Detego Health',
    uwLabel: 'Administrator',
    claims: 'Not listed on NEO info page',
    billing: 'NEOINS (Neo Insurance Solutions)',
    vault: 'smartchoice',
    script: 'NEO Smart Choice'
  },
  {
    name: 'WB Select / WB Choice',
    platform: 'NEO',
    type: 'ERISA',
    tiers: 'Limited partnership',
    network: 'First Health PPO (CVS Health) + Healthcare Ninja advocacy',
    assoc: 'Good Life Partners, LP (member joins as Limited Partner)',
    uw: 'Sponsor: Wellness Brands Management LLC / Plan Admin/TPA: Merchants Benefit Administration (MBA)',
    claims: 'MBA 480-550-6457, accountservices@mbaadmin.com',
    billing: 'Neo Health Solutions',
    vault: 'goodlifewbchoice',
    script:
      'Goodlife Partners WB CHOICE and WB SELECT (Match Doctor visits to Plan)'
  },
  {
    name: 'Pinnacle Protect',
    platform: 'NEO',
    type: 'Limited medical',
    tiers: 'Plans 2 / 3 / 4 (Limited Medical)',
    network: 'MultiPlan PPO (via Pinnacle network)',
    assoc: 'Association benefits included (not named on info page)',
    uw: 'Everest Reinsurance Co.',
    claims: 'Not listed on NEO info page',
    billing: 'Neo Health Solutions',
    vault: 'pinnacleprotect',
    script: 'Pinnacle Protect Plan 1 - 4' // lineup-guard-ignore: script name
  },
  {
    name: 'AWA SimpleShield',
    platform: 'NEO',
    type: 'Fixed indemnity',
    tiers: 'Plans 1 / 2',
    network: 'First Health + MultiPlan (SGIC dual-network lookup)',
    assoc: 'American Workers Association (AWA)',
    uw: 'SGIC',
    claims: 'Not listed on NEO info page',
    billing: 'Neo Health Solutions',
    vault: 'simpleshield'
  },
  {
    name: 'Access Health STM',
    platform: 'FirstEnroll',
    type: 'STM',
    tiers: 'Traditional / Lite',
    network: 'PHCS',
    assoc:
      'NCE Association (National Congress of Employers), not required in all states',
    uw: 'American Financial Security Life Insurance Co. or Standard Life and Casualty Insurance Co. (by state)',
    claims:
      'WebTPA, PO Box 99906, Grapevine, TX 76099 / 878-208-1319 (existing claims)',
    billing: 'FirstEnroll',
    vault: 'accesshealth',
    script: 'Access Health STM'
  },
  {
    name: 'GoodHealth (GHDP)',
    platform: 'FirstEnroll',
    type: 'MEC',
    tiers: 'Wellness / 1 / 2 / 3 / 4 / 5',
    network: 'First Health (locateprovidersnow.com)',
    assoc:
      'Good Health Distribution Partners, LP (member joins as Limited Partner)',
    uw: 'Self-funded plan / Admin/TPA: Merchants Benefit Administrators (MBA)',
    uwLabel: 'Administrator',
    claims:
      'MBA, PO Box 35249, Phoenix, AZ 85021 / Payer ID IHS24 / 480-550-6452',
    billing: 'FirstEnroll',
    vault: 'goodhealth13',
    script: 'MedFirst/GoodHealth 1,2,3' // lineup-guard-ignore: script name
  },
  {
    name: 'TDK',
    platform: 'FirstEnroll',
    type: 'MEC',
    tiers: '1 / 2 / 3 / 4 / 5',
    network: 'First Health (docfind.health)',
    assoc: 'Healthcare Data Analytics LLC (HCDA), Working Owner program',
    uw: 'Self-funded plan / Admin/TPA: Detego Health',
    uwLabel: 'Administrator',
    claims:
      'Detego Health LLC, PO Box 211609, Eagan, MN 55121 / Payer EDI 62599 / 866-815-6001',
    billing: 'First Enroll',
    vault: 'tdk13',
    script: 'TDK 1,2,3 (Need Primary SSN)'
  },
  {
    name: 'Harmony Care PLUS',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: '100A / 100 / 200 / 200+ / 300 / 500 / 750 / 1000',
    network: 'First Health Limited Benefit Network (firsthealthlbp.com)',
    assoc: 'National Congress of Employers (NCE)',
    uw: 'American Financial Security Life Insurance Co.',
    claims:
      'WebTPA, PO Box 99906, Grapevine, TX 76099-9706 / Payer ID 75261 / Members 878-208-1313 / Providers 878-208-1319 (the 06/25 Harmony Care+ brochure lists IBA, Payor ID 11329, 878-512-0177; confirm current TPA)',
    billing: 'FirstEnroll',
    vault: 'harmonycare',
    script:
      'Advanced Wellness or HarmonyCare and SigmaCare (Match Network to Plan)'
  },
  {
    name: 'Harmony Care',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: '100A / 100B / 100 / 200 / 200+ / 300 / 500 / 750 / 1000',
    network: 'First Health Limited Benefit Network (firsthealthlbp.com)',
    assoc: 'National Congress of Employers (NCE)',
    uw: 'American Financial Security Life Insurance Co.',
    claims:
      'WebTPA, PO Box 99906, Grapevine, TX 76099-9706 / Payer ID 75261 / Members 878-208-1313 / Providers 878-208-1319',
    billing: 'FirstEnroll',
    vault: 'harmonycareseries',
    script:
      'Advanced Wellness or HarmonyCare and SigmaCare (Match Network to Plan)'
  },
  {
    name: 'Advanced Wellness PLUS',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: '100A / 100 / 200 / 200+ / 300 / 500 / 750 / 1000',
    network: 'First Health Limited Benefit Network (firsthealthlbp.com)',
    assoc: 'National Congress of Employers (NCE)',
    uw: 'American Financial Security Life Insurance Co.',
    claims:
      'WebTPA / Payer ID 75261 / Members 878-208-1313 / Providers 878-208-1319',
    billing: 'FirstEnroll',
    vault: 'advancedwellnessplus',
    script:
      'Advanced Wellness or HarmonyCare and SigmaCare (Match Network to Plan)'
  },
  {
    name: 'Sigma Care PLUS',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: '100A / 100 / 200 / 200+ / 300 / 500 / 750 / 1000',
    network: 'First Health Limited Benefit Network (firsthealthlbp.com)',
    assoc: 'National Congress of Employers (NCE)',
    uw: 'American Financial Security Life Insurance Co.',
    claims:
      'WebTPA / Payer ID 75261 / Members 878-208-1313 / Providers 878-208-1319',
    billing: 'FirstEnroll',
    vault: 'sigmacare',
    script:
      'Advanced Wellness or HarmonyCare and SigmaCare (Match Network to Plan)'
  },
  {
    name: 'Health Choice Silver',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: 'Over 65 / 100A / 100 / 200 / 200+ / 300 / 500 / 750 / 1000',
    network: 'MultiPlan (PHCS) Limited Benefit Plan',
    assoc: 'National Congress of Employers (NCE)',
    uw: 'American Financial Security Life Insurance Co.',
    claims:
      'WebTPA / Payer ID 75261 / Members 878-208-1313 / Providers 878-208-1319',
    billing: 'FirstEnroll',
    vault: 'healthchoicesilver',
    script: 'Health Choice Silver'
  },
  {
    name: 'BWA Paramount',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: 'Plan 1 to 6',
    network:
      'No network required. Bills repriced by Medical Bill Repricer (MBR)',
    assoc: 'Business Workers of America (BWA)',
    uw: 'BCS Insurance Company',
    claims:
      'AdminOne, PO Box 21176, Eagan, MN 55121 / claims@AdminOne.com / 877-278-4668 / Fax 770-691-5234 / Rx BIN 610709 GRP BWAARX',
    billing: 'FirstEnroll',
    vault: 'bwapara',
    script: 'BWA Paramount 1-6 (First Enroll)'
  },
  {
    name: 'BWA Americare',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: 'Plan 2 / 3 / 4',
    network: 'PHCS Limited Medical Network (MedicalBillRepricer.com)',
    assoc: 'Business Workers of America (BWA)',
    uw: 'American Public Life Insurance Co.',
    claims:
      'Inova Care, PO Box 1298, Liberty, MO 64069 / MedicalBillRepricer@Inovacare.com / Fax 239-236-1720',
    billing: 'FirstEnroll',
    vault: 'bwaamericare',
    script: 'BWA Americare 2,3,4 (First Enroll)'
  },
  {
    name: 'NexusCare STM',
    platform: 'Premier',
    type: 'STM',
    tiers: 'Base / PPO / Child Only versions',
    network:
      'Base: no network, any licensed provider / PPO: Cigna PPO (lookup 866-387-5645)',
    assoc: 'Communicating for America Association',
    uw: 'The North River Insurance Co.',
    claims:
      'Not listed. Premier (PHS) does not provide customer service for this plan',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-nexuscare',
    script: 'NexusCare Base STM',
    vault: ''
  },
  {
    name: 'CrownPoint STM',
    platform: 'Premier',
    type: 'STM',
    tiers: 'Standard / Child Only',
    network: 'PHCS Practitioner & Ancillary (MultiPlan)',
    assoc: 'Affiliated Workers Association (AWA)',
    uw: 'Everest Reinsurance Co.',
    claims: 'Not listed on Premier info page',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-crownpoint',
    script: 'CrownPoint STM',
    vault: ''
  },
  {
    name: 'RiseHealth STM',
    platform: 'Premier',
    type: 'STM',
    tiers: 'Traditional / Lite Plus / Lite',
    network: 'First Health',
    assoc: 'NCE Association (National Congress of Employers)',
    uw: 'American Financial Security Life Ins. Co. or Standard Life & Casualty Ins. Co. (by state)',
    claims: 'Not listed on Premier info page',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-risehealth',
    script: 'RiseHealth STM Lite',
    vault: ''
  },
  {
    name: 'HD HealthAscent',
    platform: 'Premier',
    type: 'Limited',
    tiers: 'Plans 1 / 2 / 3 (Limited Benefit)',
    network: 'First Health Limited Benefit Plan Network (firsthealthlbp.com)',
    assoc: 'The Health Depot Association',
    uw: 'ManhattanLife Insurance and Annuity Co.',
    claims: 'Not listed on Premier info page',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-hdhealthascent',
    script: 'HD HealthAscent Plan 1',
    vault: ''
  },
  {
    name: 'HealthEssential',
    platform: 'Premier',
    type: 'Limited',
    tiers: 'Plans 1 / 2 / 3 / 4 (Limited Benefit)',
    network: 'First Health Limited Benefit Plan Network',
    assoc: 'Association for Entrepreneurship USA (AFEUSA)',
    uw: 'United States Fire Insurance Co.',
    claims: 'Not listed on Premier info page',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-healthessential',
    script: 'HealthEssential 1, 2, 3 (Match Visits to Plan)',
    vault: ''
  },
  {
    name: 'AWA TrueHealth',
    platform: 'Premier',
    type: 'Limited',
    tiers: 'Value / 1 / 2 / 3 / 4 (Limited Benefit)',
    network: 'MultiPlan Limited Medical Plan Network',
    assoc: 'Affiliated Workers Association (AWA)',
    uw: 'Unified Life Insurance Co.',
    claims: 'Not listed on Premier info page',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-awatruehealth',
    script: 'AWA TrueHealth Value',
    vault: ''
  },
  {
    name: 'PrimeProtect',
    platform: 'Premier',
    type: 'Fixed indemnity',
    tiers: 'Basic / Plus / Preferred / Premium / Platinum',
    network: 'FirstHealth + Hooray Health retail/urgent care ($25 visit)',
    assoc: 'Not named on Premier info page',
    uw: 'National Guardian Life Ins. Co.',
    claims: 'Not listed on Premier info page',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-primeprotect',
    script: 'PrimeProtect Basic, Plus, Preferred, Premium, Platinum',
    vault: ''
  },
  {
    name: 'HealthBoost',
    platform: 'Premier',
    type: 'Fixed indemnity',
    tiers: 'HealthBoost / HealthBoost + DPC, Levels 1 to 4',
    network: 'MultiPlan Limited Medical Plan Network',
    assoc:
      'Consumer Data Partners, LP (VistaWell), member joins as Limited Partner',
    uw: 'Not named on Premier info page',
    claims: 'Not listed on Premier info page',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-healthboost',
    script: 'HealthBoost 1 and HealthBoost + DPC 1',
    vault: ''
  },
  {
    name: 'AdvantCare 50',
    platform: 'Premier',
    type: 'Fixed indemnity',
    tiers: 'Levels 1 / 2 / 3 (hospital, ICU and surgery only)',
    network: 'MultiPlan PPO',
    assoc: 'Consumer Data Partners, LP (VistaWell), Limited Partner',
    uw: 'Not named on Premier info page',
    claims:
      'Not listed. Members must use Copilot before submitting claims or may pay more',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-advantcare50',
    vault: ''
  },
  {
    name: 'AdvantCare (MEC)',
    platform: 'Premier',
    type: 'MEC',
    tiers:
      '2 / 3 / 3+ / 6 / 6+ / 9 / 9+ / 12 / 12+ / WellPremium / WellPremium+',
    network: 'MultiPlan PPO (800-457-1403)',
    assoc: 'Consumer Data Partners, LP (VistaWell), Limited Partner',
    uw: 'Self-funded plan sponsored by VistaWell LP / Administered by Aither Health',
    uwLabel: 'Sponsor / administrator',
    claims:
      'Aither Health / Provider help: Affordable Benefit Choices 800-509-6647',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-advantcare',
    script: 'AdvantCare 2',
    vault: ''
  },
  {
    name: 'Pax Health',
    platform: 'FirstEnroll',
    type: 'Limited',
    tiers: '1 / 2 / 3 / 4 / 5 / Wellness',
    network:
      'First Health Limited Benefit Network (NJ and NY members: MagnaCare Network)',
    assoc: 'Not listed on the FirstEnroll Info page',
    uw: 'Not listed on the FirstEnroll Info page',
    uwLabel: 'Sponsor / underwriter',
    claims: 'Not listed on the FirstEnroll Info page',
    billing: 'Not confirmed (no Pax Health e-sign seen yet)',
    vault: 'pax13',
    script: 'Pax Health 1, 2, 3'
  },
  {
    name: 'TVP Health',
    platform: 'Premier',
    type: 'MEC',
    tiers: 'Plans 1 to 5 (MEC + hospital benefit)',
    network: 'First Health',
    assoc:
      'The Vitamin Patch LP (VP LP), offered through NSBA, Limited Partner',
    uw: 'Self-funded plan sponsored by TVP/VP LP / Hospital benefit underwritten by Amalgamated Life Ins. Co.',
    uwLabel: 'Sponsor / underwriter',
    claims: 'Merchants Benefit Administrators (MBA)',
    billing:
      'Premier Health Solutions (bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS)',
    id: 'pr-tvphealth',
    script: 'TVP Health Plan 1, 2, 3 (Match Visits to Plan)',
    vault: ''
  }
];

// Plans pulled from the core lineup (Oct 20 and Oct 26 2026, Mey) stay
// off Quick Reference, the same set hidden on On Call. TDK and SmartChoice
// were added Dec 14 2026 (no longer on the NEO or FirstEnroll storefronts).
var QR_HIDE = [
  'TDK',
  'SmartChoice',
  'AWA SimpleShield',
  'HealthEssential',
  'HealthBoost',
  'AdvantCare 50'
];
CHA_QUICK_REF = CHA_QUICK_REF.filter(function (p) {
  return QR_HIDE.indexOf(p.name) === -1;
});

var qrPlatform = 'All';
var qrType = 'All';
var qrQuery = '';

// Quick Reference tiles (Oct 2026 design 3): name, platform tag and three
// short lines (network, association, underwriter). Tap a tile for the
// full names and a link to the plan.
var QR_SHORT = {
  harborstmessential: ['Cigna PPO', 'AWA', 'Everest Reinsurance'],
  pinnacle: ['PHCS', 'AWA', 'Everest Reinsurance'],
  galena: ['First Health + MultiPlan', 'AFRP', 'SGIC'],
  smarthealth: ['PHCS', 'NCE', 'AFSLIC or Standard Life (by state)'],
  allstatestm: [
    'Aetna Open Choice PPO',
    'LIFE Association',
    'National Health Ins. Co. (by state)'
  ],
  allstatehealthaccess: [
    'First Health',
    'LIFE Association',
    'National Health Ins. Co. (by state)'
  ],
  smartchoice: [
    'First Health (in-network only)',
    'Population Science Mgmt',
    'Detego Health (admin)'
  ],
  goodlifewbchoice: ['First Health', 'Good Life Partners', 'MBA (admin)'],
  pinnacleprotect: ['MultiPlan', 'Association not named', 'Everest RE'],
  simpleshield: ['First Health + MultiPlan', 'AWA', 'SGIC'],
  accesshealth: ['PHCS', 'NCE', 'AFSLIC or Standard Life (by state)'],
  goodhealth13: ['First Health', 'GHDP', 'MBA (admin)'],
  tdk13: ['First Health', 'HCDA', 'Detego Health (admin)'],
  harmonycare: [
    'First Health Limited Benefit',
    'NCE',
    'American Financial Security Life'
  ],
  harmonycareseries: [
    'First Health Limited Benefit',
    'NCE',
    'American Financial Security Life'
  ],
  advancedwellnessplus: [
    'First Health Limited Benefit',
    'NCE',
    'American Financial Security Life'
  ],
  sigmacare: [
    'First Health Limited Benefit',
    'NCE',
    'American Financial Security Life'
  ],
  healthchoicesilver: ['MultiPlan', 'NCE', 'American Financial Security Life'],
  bwapara: ['No network (MBR repricing)', 'BWA', 'BCS Insurance'],
  bwaamericare: ['PHCS', 'BWA', 'American Public Life'],
  'pr-nexuscare': [
    'No network (Base) / Cigna PPO',
    'Communicating for America',
    'North River Insurance'
  ],
  'pr-crownpoint': ['PHCS', 'AWA (Affiliated Workers)', 'Everest Reinsurance'],
  'pr-risehealth': [
    'First Health',
    'NCE',
    'AFSLIC or Standard Life (by state)'
  ],
  'pr-hdhealthascent': [
    'First Health Limited Benefit',
    'The Health Depot',
    'ManhattanLife'
  ],
  'pr-healthessential': [
    'First Health Limited Benefit',
    'AFEUSA',
    'United States Fire Insurance'
  ],
  'pr-awatruehealth': [
    'MultiPlan Limited Medical',
    'AWA (Affiliated Workers)',
    'Unified Life'
  ],
  'pr-primeprotect': [
    'FirstHealth + Hooray Health',
    'Association not named',
    'National Guardian Life'
  ],
  'pr-healthboost': [
    'MultiPlan Limited Medical',
    'Consumer Data Partners',
    'Underwriter not named'
  ],
  'pr-advantcare50': [
    'MultiPlan PPO',
    'Consumer Data Partners',
    'Underwriter not named'
  ],
  'pr-advantcare': [
    'MultiPlan PPO',
    'Consumer Data Partners',
    'Aither Health (admin)'
  ],
  'pr-tvphealth': [
    'First Health',
    'The Vitamin Patch LP',
    'MBA (admin) / Amalgamated Life'
  ]
};

var QR_PLAT = {
  NEO: ['neo', 'NEO', 'Neo Health Solutions'],
  FirstEnroll: ['fe', 'FE', 'FirstEnroll'],
  Premier: ['pr', 'PR', 'Premier Health Solutions']
};

function _qrKey(p) {
  return p.vault || p.id || '';
}

function _qrScriptIndex(name) {
  var i;
  if (!name || typeof PLAN_SCRIPTS === 'undefined') return -1;
  for (i = 0; i < PLAN_SCRIPTS.length; i++) {
    if (PLAN_SCRIPTS[i].name === name) return i;
  }
  return -1;
}

function qrOpenScript(name) {
  var index = _qrScriptIndex(name);
  if (index < 0) return;
  planScriptFilter = 'All';
  planScriptActive = index;
  planScriptSection = 0;
  if (typeof _showComboPage === 'function') {
    _showComboPage('scripts', 'planscripts');
  }
}

var qrOpenTile = '';

function qrToggle(id) {
  qrOpenTile = qrOpenTile === id ? '' : id;
  _qrRenderCards();
}

function _qrTiersLine(tiers) {
  var text = String(tiers || '').split(' - ')[0];
  if (/^(one plan|limited partnership)$/i.test(text)) return '';
  return text;
}

function _qrRenderHero() {
  var host = document.getElementById('qr-hero');
  var counts = { NEO: 0, FirstEnroll: 0, Premier: 0 };
  var i;
  if (!host) return;
  for (i = 0; i < CHA_QUICK_REF.length; i++) {
    counts[CHA_QUICK_REF[i].platform] =
      (counts[CHA_QUICK_REF[i].platform] || 0) + 1;
  }
  var segs = [
    ['All', 'All plans', CHA_QUICK_REF.length, 'all'],
    ['NEO', 'NEO', counts.NEO || 0, 'neo'],
    ['FirstEnroll', 'FirstEnroll', counts.FirstEnroll || 0, 'fe'],
    ['Premier', 'Premier', counts.Premier || 0, 'pr']
  ];
  var notes = {
    All: 'Billing follows each plan script. NEO: Neo Health Solutions. FirstEnroll: FirstEnroll. Premier: Premier Health Solutions.',
    NEO: 'Billing: Neo Health Solutions',
    FirstEnroll: 'Billing: FirstEnroll',
    Premier:
      'Billing: Premier Health Solutions. Bank statement shows PHS-HEALTH-BILL, PHSHEALTH or HEALTHPHS.'
  };
  host.innerHTML =
    '<div class="qr-seg" role="group" aria-label="Platform">' +
    segs
      .map(function (h) {
        var on = qrPlatform === h[0];
        return (
          '<button type="button" class="qr-seg-btn qr-seg-' +
          h[3] +
          (on ? ' is-on' : '') +
          '" aria-pressed="' +
          (on ? 'true' : 'false') +
          '" onclick="qrSetPlatform(\'' +
          h[0] +
          '\')">' +
          h[1] +
          ' <span class="qr-seg-count">' +
          h[2] +
          '</span></button>'
        );
      })
      .join('') +
    '</div><p class="qr-seg-note">' +
    (notes[qrPlatform] || notes.All) +
    '</p>';
}

function _qrRenderCards() {
  var grid = document.getElementById('qr-grid');
  var q = qrQuery.toLowerCase().replace(/^\s+|\s+$/g, '');
  var html = '';
  var i;
  var p;
  var s;
  var open;
  var key;
  var plat;
  _qrRenderHero();
  for (i = 0; i < CHA_QUICK_REF.length; i++) {
    p = CHA_QUICK_REF[i];
    if (qrPlatform !== 'All' && p.platform !== qrPlatform) continue;
    if (
      q &&
      (
        p.name +
        ' ' +
        p.platform +
        ' ' +
        p.tiers +
        ' ' +
        p.network +
        ' ' +
        p.assoc +
        ' ' +
        p.uw
      )
        .toLowerCase()
        .indexOf(q) === -1
    ) {
      continue;
    }
    key = _qrKey(p);
    plat = QR_PLAT[p.platform] || QR_PLAT.FirstEnroll;
    s = QR_SHORT[key] || [p.network, p.assoc, p.uw];
    open = qrOpenTile === key;
    html +=
      '<button type="button" class="qr3-tile' +
      (open ? ' qr3-tile-open' : '') +
      '" aria-expanded="' +
      (open ? 'true' : 'false') +
      '" onclick="qrToggle(\'' +
      key +
      '\')"><span class="qr3-top"><span class="qr3-name">' +
      escHTML(p.name) +
      '</span><span class="qr-plat qr-plat-' +
      plat[0] +
      '">' +
      plat[1] +
      '</span></span>' +
      '<span class="qr3-lines">' +
      escHTML(s[0]) +
      '<br>' +
      escHTML(s[1]) +
      '<br>' +
      escHTML(s[2]) +
      '</span>';
    if (open) {
      html +=
        '<span class="qr3-full"><b>Network:</b> ' +
        escHTML(p.network) +
        '<br><b>Association:</b> ' +
        escHTML(p.assoc) +
        '<br><b>' +
        escHTML(p.uwLabel || 'Underwriter') +
        ':</b> ' +
        escHTML(String(p.uw).replace(/\s*\/\s*Claims:.*$/, '')) +
        '<br><b>Claims:</b> ' +
        escHTML(p.claims || 'Not listed') +
        '<br><b>Billing:</b> ' +
        escHTML(p.billing || plat[2]) +
        '</span>';
      if (p.vault) {
        html +=
          '<span class="qr3-open" onclick="event.stopPropagation();qrOpenInVault(\'' +
          p.vault +
          '\')">Open in Plans</span>';
      }
      if (p.script && _qrScriptIndex(p.script) !== -1) {
        html +=
          '<span class="qr3-open" onclick="event.stopPropagation();qrOpenScript(\'' +
          String(p.script).replace(/'/g, "\\'") +
          '\')">Open script</span>';
      }
    }
    html += '</button>';
  }
  if (grid) {
    grid.innerHTML =
      html || '<p class="qr-empty">No plans match that search.</p>';
  }
}

function qrSetPlatform(v) {
  qrPlatform = v;
  _qrRenderCards();
}

function qrSetType(v) {
  qrType = v;
  _qrRenderCards();
}

function qrSearch(v) {
  qrQuery = v || '';
  _qrRenderCards();
}

function qrOpenInVault(id) {
  _showComboPage('plans', 'policydocs');
  setTimeout(function () {
    if (typeof policyDocToggle === 'function' && policyDocOpen !== id) {
      policyDocToggle(id);
    }
    var el = document.getElementById('pd-' + id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 150);
}

function renderQuickReference() {
  var el = document.getElementById('page-quickref');
  if (!el) return;
  if (!el.getAttribute('data-qr-ready')) {
    el.innerHTML =
      '<div class="qr3-page">' +
      '<p class="qr3-every">Every call: disclose network, underwriter, association and billing. Not ACA-compliant. Not major medical.</p>' +
      '<div id="qr-hero" class="qr3-hero"></div>' +
      '<input type="search" class="qr3-search" placeholder="Search a plan" aria-label="Search a plan" oninput="qrSearch(this.value)">' +
      '<div id="qr-grid" class="qr3-grid"></div>' +
      '<p class="qr3-hint">Each tile: network, association, underwriter. Tap a tile for full names.</p>' +
      '</div>';
    el.setAttribute('data-qr-ready', '1');
  }
  _qrRenderCards();
}
