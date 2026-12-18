/* Huddle exercises are illustrative. Source links describe the evidence or practice adapted. */
const clinicGuides = [
  {
    key: 'checkout-card', title: 'Next Steps Card for checkout', group: 'Clinic handoffs',
    aliases: 'next steps card warm checkout teach back confusing instructions leave with a plan',
    question: 'When you get home, what will you do next, and what could get in the way?',
    observe: 'Walk through checkout with a patient partner. Check whether the next step was understood, booked and workable. Follow any open item to the person responsible.',
    options: [
      {id:'teach-back',fit:'The plan is hard to recall',owner:'Checkout team',resource:['AHRQ teach-back guide','https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html'],action:'Offer the card in a format the patient can keep privately. Invite them to explain the plan in their own words. Revise unclear wording together.',measure:'Ask whether the patient can identify their next step and contact.'},
      {id:'book-before-leaving',fit:'The plan is clear but the slot is unworkable',owner:'Scheduler',action:'Offer to book a workable slot before departure. If the right slot is unavailable, agree how the clinic will help.',measure:'Among people wanting follow-up, count workable bookings and attended visits separately.'},
      {id:'own-open-task',fit:'One decision is still pending',owner:'Navigator',action:'Accept responsibility for one open lab, refill or booking issue. Agree on a due time and safe channel with the patient.',measure:'Check whether the issue was resolved and the patient heard back within the agreed window.'}
    ], refs:[['Checkout workflow','#clinic-checkout']]
  },
  {
    key:'callbacks',title:'Returning calls and portal messages',group:'Clinic handoffs',aliases:'unreturned calls call back callbacks phone phone tag repeat unanswered messages inbox',
    question:'What were you waiting to hear, and when did you have to contact us again?',
    observe:'Follow one shift of incoming requests. Match repeat contacts to the original issue. Separate time waiting for assignment from time waiting for someone able to act.',
    artifact:['Illustrative one-shift callback log','Request received and patient-approved channel: ____','Owner, backup and agreed reply window: ____','Last action, next action and due time: ____','Patient informed, still open or outcome unknown: ____'],
    options:[
      {id:'agree-reply-window',fit:'Patients do not know when to expect a reply',owner:'Reception',action:'Agree on a realistic callback window and a safe route for follow-up. Use the existing clinic triage process for urgent needs.',measure:'Count repeat contacts before the agreed window ended.'},
      {id:'handoff-one-queue',fit:'Open requests disappear between shifts',owner:'Shift lead',action:'Use one authorized queue. At handoff, read back unresolved tasks, their owners and due times.',measure:'Check unresolved requests at shift end and how many patients received a reply.'},
      {id:'protect-peak-time',fit:'Calls consistently exceed capacity at a particular time',owner:'Operations lead',action:'Compare unique requests with staffed callback time. Test a protected response block with a named backup for one peak period.',measure:'Compare response within the agreed window and staff minutes across similar shifts.'}
    ],refs:[['NHS primary care telephone guide','https://www.england.nhs.uk/long-read/how-to-improve-telephone-journeys-in-general-practice/'],['Between-visit workflow','#clinic-between-visits']],
    basis:'The telephone guide describes English primary care operations. Check local demand, staffing and patient preferences before adapting the workflow.'
  },
  {
    key:'lab-queue',title:'Laboratory wait times before a blood draw',group:'Clinic handoffs',aliases:'lab waits lab waiting times blood work draw order phlebotomy queue incomplete laboratory testing left before draw',
    question:'Where were you waiting, what did you expect would happen, and when did you need to leave?',
    observe:'Have a medical assistant and lab staff follow one session from check-in to draw. Record arrival, order readiness, entry to the queue, draw start and departure before draw. Include people who leave.',
    options:[
      {id:'check-orders',fit:'People reach the lab before orders are ready',owner:'Rooming and lab leads',action:'Rehearse an order-readiness check before sending the next patient. Agree who can resolve a missing order within local practice.',measure:'Count patients sent back and minutes waiting for an order.'},
      {id:'guide-to-queue',fit:'The order is ready but the handoff is unclear',owner:'Medical assistant',action:'Walk a patient partner from the exam room to the draw location. Test a direct introduction or clear check-in instruction.',measure:'Count arrivals that reach the correct queue and ask whether the next step was clear.'},
      {id:'adjust-peak-capacity',fit:'Demand exceeds draw capacity at peak times',owner:'Lab lead and scheduler',action:'Compare one ordinary and one peak session. Trial a feasible change to draw slots or coverage, with a fallback for walk-ins.',measure:'Review wait to draw, departures before draw and displaced work.'}
    ],refs:[['Outpatient lab process-mapping example','https://academic.oup.com/ajcp/article/149/suppl_1/S27/4801352'],['Results waiting for review','#scope-22']],
    basis:'An outpatient laboratory quality-improvement abstract describes several changes together. The observation exercise can locate your bottleneck. The best fix and its effect need local testing.'
  },
  {
    key:'art-refill',title:'Shortening ART refill turnaround',group:'Clinic handoffs',aliases:'art refill turnaround treatment refill request delay pharmacy approval waiting running out renewal hiv medication',
    question:'When did you first ask for the refill, and did you have the supply you wanted while you waited?',
    observe:'Trace a few refill requests from receipt to clinical decision, pharmacy readiness and receipt. Verify remaining supply or a fill elsewhere before classifying a gap.',
    options:[
      {id:'assign-refill-reviewer',fit:'The request waits for a response',owner:'Prescribing team',action:'Give the existing refill queue a reviewer and backup. Follow one request across a shift using the approved clinical process.',measure:'Measure request-to-response time and open requests at shift change.'},
      {id:'check-pharmacy-barrier',fit:'An approved refill still cannot be obtained',owner:'Pharmacy liaison',action:'With permission, verify the access barrier and ask who can resolve it. Return a disposition to the clinic and patient.',measure:'Check time from approval to availability and separately to confirmed receipt.'},
      {id:'verify-refill-flags',fit:'Late flags include people with adequate supply',owner:'Navigator',action:'Reconcile a small set of flags with pharmacy and patient information through authorized channels. Record outside fills, adequate supply and unknowns.',measure:'Count actual unwanted gaps and avoidable contacts.'}
    ],refs:[['Community HIV clinic refill workflow','https://pubmed.ncbi.nlm.nih.gov/20215622/'],['Pharmacy outreach and late flags','https://pmc.ncbi.nlm.nih.gov/articles/PMC12245610/']],
    basis:'A before-and-after evaluation in a community HIV clinic examined refill response after an electronic pharmacy-to-clinic handoff. Use its workflow as an analogy and check where your own requests wait. Track approval, receipt and later clinical outcomes separately.'
  },
  {
    key:'peer-referral',title:'PrEP ambassador referrals across departments',group:'Clinic handoffs',aliases:'prep ambassador referral multidisciplinary across departments peer navigator introduction referrals handoff nonclinical',
    question:'Was the conversation welcome, and what happened after you said you wanted a visit?',
    observe:'Trace offers in two departments through interest, accepted referral, receiving visit and prescription. Keep the denominator at each step. Ask which transition mattered to the patient.',
    options:[
      {id:'invite-with-permission',fit:'An offer depends on which department a person visits',owner:'Team lead and patient partner',action:'Rehearse a brief permission-based invitation with a nonclinical and a clinical team member. Make it easy to decline or return later.',measure:'Ask whether the offer felt voluntary and count people wanting an introduction.'},
      {id:'introduce-prep-team',fit:'People accept a referral but never reach the receiving team',owner:'Ambassador and scheduler',action:'Offer a live introduction or booking. If no receiving provider is assigned, ask the site administrator to identify one. Name who checks whether the wanted visit occurred.',resource:['Patient navigation manual · supplement, p. 10','https://pmc.ncbi.nlm.nih.gov/articles/PMC13774153/'],measure:'Among accepted referrals, count appointments attended and the number still unresolved.'},
      {id:'check-after-visit',fit:'People attend but the next step stalls',owner:'Clinician and navigator',action:'Ask what the patient chose. Separate a clinical or patient decision to wait from a pharmacy or coverage barrier.',measure:'Count wanted prescriptions, verified fills and chosen deferrals separately.'}
    ],refs:[['NYC PrEP navigation cascade','#source-I75'],['Durham referral continuum','#source-B12'],['Prescriber handoff','#clinic-prep-prescription']],
    basis:'In NYC sexual health clinics, 288 of 628 people accepting referral reached a provider within 60 days. Of those 288, 235 received a prescription. This service evaluation locates losses between steps. It cannot identify their cause at your clinic.'
  },
  {
    key:'support-connection',title:'From barriers screening to a completed support referral',group:'Clinic handoffs',aliases:'barriers to care screening support referral behavioral mental health housing food transportation resources case management',
    question:'Which issue, if any, would you like help with today, and how would you like us to connect you?',
    observe:'Trace a wanted referral from private invitation to contact with a receiving service. Distinguish a referral sent, partner acceptance, service received and an unknown outcome.',
    options:[
      {id:'ask-with-permission',fit:'People are reluctant to name a sensitive need',owner:'Rooming lead and patient partners',action:'Try one optional private invitation and explain who could see the answer. Offer a way to revisit it later.',measure:'Ask whether the patient felt free to skip and could request help privately.'},
      {id:'introduce-receiving-worker',fit:'A patient wants support but a list is hard to use',owner:'Case manager',resource:['STYLE 2.0 navigator and receiving-provider roles','#source-I25'],action:'With permission, introduce one named receiving worker. Agree what to share and who will check whether the meeting happened.',measure:'Among wanted introductions, count accepted connections and verified receipt.'},
      {id:'plan-partner-backup',fit:'The partner cannot take a referral',owner:'Partner liaison',action:'Check capacity with one partner before offering the route. Agree who offers alternatives and how the person can decline further contact.',measure:'Track waiting, alternative chosen, help received and outcome unknown.'}
    ],refs:[['STYLE 2.0 integrated behavioral health','#source-I25'],['Clinic referral interviews','https://pmc.ncbi.nlm.nih.gov/articles/PMC8904656/'],['Patient-side practical barriers','#scope-18']],
    basis:'STYLE 2.0 paired a navigator with a behavioral-health provider offering video counseling to young Black MSM. The bundled evaluation did not isolate the effect of an introduction. Use the handoff as an idea to test.'
  },
  {
    key:'outreach-booking',title:'From community outreach to a wanted visit',group:'Clinic handoffs',aliases:'QR code outreach youth community event adolescent testing van mobile sends referral after hours scan survey leads referral booking phone digital',
    question:'If you wanted a visit, could you ask privately and find out who would reply?',
    observe:'Walk a fictional inquiry from an event to a receiving appointment with outreach and scheduling. Try a person without a private device and a referral outside the usual age or coverage route.',
    options:[
      {id:'offer-private-route',fit:'Scanning is difficult or unsafe',owner:'Outreach team',action:'Offer a private nondigital route alongside the code, such as a conversation or an agreed safe callback. Invite the person to choose.',measure:'Count requests by preferred route and ask whether each was usable privately.'},
      {id:'name-receiver',fit:'Inquiries arrive but nobody accepts them',owner:'Receiving navigator',action:'Agree with outreach who checks the queue, confirms the appropriate receiving service and replies by the promised time.',measure:'Count requested, assigned, contacted and still waiting.'},
      {id:'book-with-introduction',fit:'Appointments are wanted but never attended',owner:'Navigator and scheduler',action:'Offer to introduce the receiving team or book while the person is present. Ask what would make the slot workable.',measure:'Track requests, appointments booked and attended as separate steps.'}
    ],refs:[['New Orleans referral handoff study','https://pmc.ncbi.nlm.nih.gov/articles/PMC8563460/'],['Community outreach evidence','#scope-4']],
    basis:'The New Orleans cohort observed higher attendance after facilitated introductions. People were not randomly assigned. Test the handoff with your population and verify local youth privacy and routing arrangements.'
  },
  {
    key:'study-intake',title:'Separating study recruitment from care access',group:'Clinic handoffs',aliases:'study recruitment data queries research intake enrollment CRF RCC SCHARP survey',
    question:'Is the issue an invitation to clinical care, an invitation to research, or a delay recording an agreed study step?',
    observe:'Walk a fictional visit with a clinic lead and study coordinator. Mark where service choice, invitation to participate and study data entry have different owners.',
    options:[
      {fit:'People miss a wanted care conversation',owner:'Clinical lead',action:'Trace one routine care offer and the receiving appointment. Let the person choose whether to pursue it independently of study participation.',measure:'Count wanted care offers and completed service visits.'},
      {fit:'The problem concerns study intake or data quality',owner:'Study coordinator',action:'Use the current approved site study procedures and local data-query process with the responsible study lead. Confirm the owner and due date for one fictional handoff.',measure:'Check the study-specific completion definition with the data lead separately from service delivery.'}
    ],refs:[['HPTN 096 protocol and amendments','#protocol'],['Clinical PrEP conversation','#scope-8']]
  }
];
