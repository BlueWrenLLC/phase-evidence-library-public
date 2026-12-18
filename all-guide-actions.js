/* Illustrative tools and pilot measures for planning a selected idea in ALL. */
const nextStepsCard = [
  'Next Steps Card',
  'My next step and when it is due: ____',
  'Already booked: ____   Still to arrange: ____',
  'Who will follow up, by when, and how I can reach them: ____',
  'How I want to keep this plan or receive contact: ____'
];

const allGuideActions = {
  'checkout-card': {
    summary: 'Compare a clearer plan, a workable booking and ownership of unfinished work.',
    outcomes: [['Repeat PrEP prescribing', 'repeat'], ['Retention in HIV care', 'ret']],
    outcomeNote: 'Understanding a plan, booking and attending are useful local signals. For PrEP, the study checks repeat prescriptions in the protocol window. For HIV care, it checks qualifying medical visits at least 90 days apart.',
    evidence: ['AHRQ teach-back method', 'https://www.ahrq.gov/health-literacy/improve/precautions/tool5.html'],
    evidenceNote: 'Teach-back helps check the clarity of the explanation. Test the wording, booking and follow-through with your own checkout team.',
    actions: {
      'teach-back': {
        title: 'Offer a private Next Steps Card',
        needs: 'A private way to give or keep the plan, and a staff member who can review it at checkout.',
        measure: 'During one checkout shift, count people who can explain their next step and contact among those who agree to try the card. Record declined or unknown responses separately.',
        watch: 'Check that the person can keep the card privately. Track extra checkout time.',
        tool: [...nextStepsCard, 'Teach-back prompt: “I want to check I explained this clearly. What will you do when you get home?”']
      },
      'book-before-leaving': {
        title: 'Book a workable slot before departure',
        needs: 'A scheduler who can see available slots and a backup when no slot fits.',
        measure: 'For one checkout shift, count workable bookings among people who want a follow-up. Check attendance after the agreed follow-up window. Track requests still open and unknown attendance separately.',
        watch: 'Ask if the slot works with travel and work. Watch checkout delay.',
        tool: ['Checkout booking prompt', '“What days or times could actually work for you?”', 'Wanted follow-up and workable slot: ____', 'If no slot fits, agreed next step, owner and reply time: ____', 'Fictional disposition: booked / waiting / declined / attendance unknown']
      },
      'own-open-task': {
        title: 'Assign an owner for unfinished work',
        owner: 'Checkout lead and the staff member who accepts the task',
        needs: 'An existing work queue, an agreed reply time and a backup who can act.',
        measure: 'For one checkout shift, count open issues resolved and communicated on time among those accepted by an owner. Keep still-open and unknown outcomes visible.',
        watch: 'Check for duplicate calls and whether the owner can resolve each task.',
        tool: ['Open task handoff', 'Open item and what the patient wants: ____', 'Receiving role and backup: ____', 'Expected action, due time and agreed safe reply route: ____', 'Fictional disposition: resolved and patient informed / still open / unknown']
      }
    }
  },
  'scope-9': {
    summary: 'Find out whether the patient needs a discreet way to ask, a person able to resolve costs or approvals, or a pharmacy check before travel.',
    outcomes: [['PrEP initiation and adherence', 'start']],
    outcomeNote: 'A verified first fill shows whether the pharmacy handoff worked. The study measures PrEP initiation and adherence through self-report in its defined sample and window. The initial prescribing decision is a separate study measure.',
    evidence: ['Northwestern implementation steps and staffing', 'https://bpb-us-e1.wpmucdn.com/sites.northwestern.edu/dist/e/6539/files/2024/10/Best-Practices-PrEP-Strategy-Overview-2024.pdf#page=3'],
    actions: {
      'give-a-contact': {
        title: 'Give patients a discreet way to ask for help',
        measure: 'At one prescribing session, ask people who want a first fill whether they can identify a safe way to ask for help. Count responses, declined replies and unknowns.',
        watch: 'Use a contact that is staffed. Let the person decide how much detail is safe to put on a card or in a message.',
        tool: ['Discreet pharmacy help card', '“If you want help with the next step we discussed, you can reach ____ at ____ during ____.”', 'Patient-chosen wording, format and safe reply route: ____', 'If the usual contact is away, who can respond and by when? ____']
      },
      'resolve-barrier': {
        title: 'Give one person ownership of first-fill barriers',
        owner: 'PrEP navigator or designated clinic staff member with a pharmacy contact',
        needs: 'Protected follow-up time and an agreed path to staff authorized to resolve pharmacy or benefits questions. If the clinic has no navigator, name an existing owner and backup before testing.',
        measure: 'Among people requesting help with a wanted first fill during the pilot week, count resolved barriers and verified pickups within an agreed window. Record declined help, still-open barriers and unknown pickup separately.',
        watch: 'Track staff minutes and unwanted contacts. Verify pickup only through an agreed, authorized route.',
        tool: ['First-fill barrier interview', '“Do you still want help getting the medication? How can we safely get back to you?”', '“Where did it get stuck?” Availability / price / approval / travel / another reason', 'Person who can act, next action and agreed reply time: ____', 'Fictional disposition: barrier resolved / still open. Pickup: verified / declined / unknown.']
      },
      'check-readiness': {
        title: 'Check pharmacy readiness before travel',
        measure: 'For one clinic week, among people wanting a fill who agree to a readiness check, count confirmed first pickups and trips that could not be completed. Track checks and pickups still unknown.',
        watch: 'Check time spent waiting for pharmacy confirmation and whether the patient can choose another pharmacy.',
        tool: ['Pharmacy readiness checklist', 'Did the person want a check, and which pharmacy did they choose? ____', 'With permission, verify availability, expected cost and unresolved approvals through the agreed channel.', 'Who will act if the pharmacy cannot confirm readiness? ____', 'Confirm the next action privately. Keep unverified pickup open.']
      }
    }
  },
  'scope-15': {
    summary: 'Help someone reach the HIV clinic they choose. Find out whether the missing step is a reachable contact, help arranging the visit or confirmation from the receiving clinic.',
    outcomes: [['Retention in HIV care', 'ret']],
    outcomeNote: 'A confirmed first visit tells the team whether the initial connection happened. The study’s retention measure requires two qualifying HIV medical visits at least 90 days apart within its 12-month window.',
    evidence: ['ARTAS linkage case management study', '#source-I6'],
    evidenceNote: 'ARTAS studied brief, strengths-based case management. These three tools are examples for a clinic to try with its patients and receiving partners.',
    actions: {
      'name-receiving-contact': {
        title: 'Give the patient a contact they can reach',
        owner: 'Testing staff, with a named contact at the chosen clinic',
        measure: 'During one shift, ask people who want contact details whether they know whom to reach and how. For those who agree to a check-back, tally first visits confirmed, plans changed and outcomes still unknown by the agreed date.',
        watch: 'Let the person choose whether to take anything away and what it can safely say.',
        tool: ['Discreet first-visit contact card', 'Person or team I can ask for: ____', 'How and when I can reach them: ____', 'If they are unavailable, I can reach: ____', 'My next step, in words I am comfortable keeping: ____']
      },
      'plan-with-coordinator': {
        title: 'Plan the first visit with a linkage coordinator',
        owner: 'Linkage coordinator and the receiving clinic contact who accepts the introduction',
        measure: 'Among people who want help planning a visit in one pilot week, count first visits confirmed by the agreed check-back. Record a changed plan, a decision to wait and an unknown outcome separately.',
        watch: 'Ask before involving a peer or sharing information. The patient can choose a different clinic or decide to wait.',
        tool: ['First-visit planning conversation', '“Where would you like to go, and what would make getting there easier?”', 'What the person wants to do and what they want help with: ____', 'Receiving contact and any introduction or accompaniment the person wants: ____', 'Coordinator, next action, agreed check-back time and safe contact route: ____']
      },
      'confirm-first-visit': {
        title: 'Check whether the receiving visit happened',
        owner: 'Linkage coordinator, with a receiving clinic contact and a backup',
        measure: 'For referrals patients accept in one pilot week, count first visits confirmed by the agreed review date out of all accepted referrals. Track booked visits awaiting confirmation, changed plans and unknown outcomes separately.',
        watch: 'Agree how the visit can be confirmed and whether follow-up is wanted. Keep an unanswered referral open for review.',
        tool: ['First-visit confirmation log', 'Rehearse with a fictional referral. Which clinic did the person choose, and what may the teams share? ____', 'Receiving contact, booking or callback time, and backup: ____', 'Who will check attendance, through which agreed route, and by when? ____', 'At review: visit confirmed / booked and awaiting confirmation / plan changed / still unknown', 'If unresolved, next agreed action, owner and review date: ____']
      }
    }
  },
  'privacy-vitals': {
    summary: 'Test whether people have a private, workable choice at the counter or during rooming, including when rooms are full.',
    outcomes: [['Experienced autonomy support', 'auto']],
    outcomeNote: 'Whether people felt free to choose a private option is a local listening measure. The study uses its healthcare-climate questionnaire and qualitative interviews.',
    evidence: ['Review of HIV stigma interventions', '#source-R10'],
    evidenceNote: 'The review informs what to explore with patients. Rehearse the new wording and handoff with Black MSM patient partners in this clinic.',
    actions: {
      'offer-private-choice': {
        title: 'Offer privacy as part of ordinary rooming',
        measure: 'During one busy block, count people offered a private option among visits observed. Ask those who agree to give feedback whether they could actually choose where to talk. Keep unavailable and unknown responses visible.',
        watch: 'Watch for an offer that can be overheard or a private option that adds an unworkable wait.',
        tool: ['Routine privacy offer rehearsal', '“We can talk about that here or in private. Where would you be most comfortable?”', 'Role-play a busy block with the usual private room occupied.', 'Ask the patient partner what felt safe, what drew attention and whether declining was easy.']
      },
      'discreet-signal': {
        title: 'Rehearse a discreet way to request help',
        measure: 'During one busy-block rehearsal, count scenarios in which the patient partner could signal and a staff member responded privately. Record unknown or missed responses.',
        watch: 'Check accessibility and whether a signal itself identifies someone who asks for privacy.',
        tool: ['Discreet request role-play', 'Describe or show the signal without asking the reason for the visit.', 'Fictional scenarios: cannot reach the signal / waiting area is crowded / usual room is taken.', 'Who responds, how quickly and what is the accessible fallback? ____']
      },
      'move-sensitive-questions': {
        title: 'Move sensitive questions to a private handoff',
        measure: 'For one busy session, among people who wanted a private conversation, count those who could have it. Record unavailable options, declined offers, unknowns and waiting time.',
        watch: 'Ask whether people felt free to choose and whether anyone had to explain a sensitive request twice.',
        tool: ['Private intake handoff rehearsal', 'Reception: “We can finish these questions somewhere private. Would you prefer that?”', 'If the room is free: receiving role and agreed handoff ____', 'If the room is full: private fallback and who offers it ____', 'Ask the patient partner: “Did you feel free to choose? Did the private conversation happen?”']
      }
    }
  },
  'lab-queue': {
    summary: 'Trace departures and waits to missing orders, the handoff to the lab or peak draw capacity.',
    outcomes: [['Viral suppression', 'vl']],
    outcomeNote: 'A completed draw can lead to result review and care follow-through. The formal outcome uses the latest facility viral load among people with a measurement in its defined 12-month window. Look at test coverage alongside suppression.',
    evidence: ['Outpatient lab process-mapping example', 'https://academic.oup.com/ajcp/article/149/suppl_1/S27/4801352'],
    actions: {
      'check-orders': {
        title: 'Check order readiness before sending patients to the lab',
        needs: 'Rooming and lab staff can confirm order readiness and reach a person who can resolve a missing order.',
        measure: 'Compare one baseline and one similar test session. Among patients expected to have a draw, count same-day draws, departures before draw and unknowns. Record minutes waiting for an order.',
        watch: 'Check work displaced into rooming. If most orders were ready, look at routing and peak capacity.',
        tool: ['Blood-draw timestamp sheet', 'Fictional row: arrival ____ | order ready ____ | queue entry ____ | draw start ____', 'Disposition: same-day draw / left before draw / unknown', 'If an order was missing: who learned about it, who could act and when? ____', 'Record one baseline session and one comparable test session.']
      },
      'guide-to-queue': {
        title: 'Make the handoff to the right queue clear',
        needs: 'A lab contact and a check-in route people can find and use.',
        measure: 'During one session, count arrivals who reach the intended queue among those sent to the lab. Ask willing patients whether they knew where to go. Record unknown dispositions and departures.',
        watch: 'Track extra staff walking time and accessibility of the route.',
        tool: ['Lab handoff walk-through', 'With a patient partner, trace the route from the exam room to the draw station.', 'Instruction or introduction at the sending point: ____', 'Person who receives the handoff and fallback when the queue is unclear: ____', 'Fictional disposition: reached right queue / missed handoff / left / unknown']
      },
      'adjust-peak-capacity': {
        title: 'Match draw capacity to the busy period',
        needs: 'A lab lead who can shift coverage or slots and a workable walk-in fallback.',
        measure: 'Compare two similar peak sessions. Record wait to draw and same-day completion among people expected to have a draw. Track departures and unknowns separately.',
        watch: 'Track the queue or work displaced elsewhere and whether walk-ins can still be seen.',
        tool: ['Peak lab session tally', 'Half-hour block, expected draws and staff or slots available: ____', 'Draw waits, same-day draws, departures and unknowns: ____', 'One coverage or slot change to try and walk-in fallback: ____', 'Displaced work to check: ____']
      }
    }
  },
  'outreach-booking': {
    summary: 'Trace requests from a testing van or community event through acceptance, booking and attendance, including outside clinic hours.',
    outcomes: [['Facility reach', 'reach']],
    outcomeNote: 'A wanted referral, an accepted referral, a booking and attendance are different local steps. Facility reach counts unique people in the protocol-defined group with a qualifying facility visit in the prior 12 months.',
    evidence: ['New Orleans study of referral handoffs', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8563460/'],
    actions: {
      'offer-private-route': {
        title: 'Offer a private way to request a visit',
        needs: 'An agreed nondigital route and a private place or safe callback option.',
        measure: 'At one outreach event, among people who want follow-up, count requests by chosen route. Ask willing people whether their route was usable privately. Track unknown outcomes.',
        watch: 'Check whether someone without a private device can ask without explaining their reason in public.',
        tool: ['Private outreach request rehearsal', '“Would you like help arranging a visit? You can choose how we follow up.”', 'Fictional routes to try: no private phone / QR works privately / wants to talk with a person.', 'Who receives each route, and when can they respond? ____']
      },
      'name-receiver': {
        title: 'Name the receiving role and agree on a reply window',
        owner: 'Outreach lead and receiving clinic scheduler or navigator',
        needs: 'A receiving team that accepts ownership, can confirm routing and can offer a backup when the usual team is closed.',
        measure: 'For one event, count accepted, contacted and still waiting among consented requests. Check whether replies met the promised window. Keep declined and unknown outcomes visible.',
        watch: 'Check whether the partner can close the loop without unnecessary disclosure. Count extra work for both teams.',
        tool: ['Community-to-clinic referral agreement', 'Sending role, receiving role and backup: ____', 'How the patient agrees to be contacted and what may be shared: ____', 'When the receiving role accepts and replies: ____', 'After hours or no slot: agree a safe next step, named owner and when they will reply.', 'Fictional disposition: requested / accepted / booked / attended / declined / unknown']
      },
      'book-with-introduction': {
        title: 'Introduce the receiving team or book together',
        owner: 'Outreach lead and receiving scheduler',
        needs: 'An agreed way to reach scheduling while the person is present, with a safe follow-up route when unavailable.',
        measure: 'For one event, among people who request a visit, count those offered a workable appointment, booked and attended in the agreed window. Keep unknown attendance visible.',
        watch: 'Ask whether transport, opening hours or the location make the appointment workable.',
        tool: ['Warm booking rehearsal', '“If you want, we can help you reach the person who books the visit. What would make a time and place workable?”', 'Receiving role and agreed slot or safe callback: ____', 'Who will check completion with the patient’s permission? ____', 'Fictional disposition: requested / booked / attended / unknown']
      }
    }
  },
  'scope-24': {
    summary: 'Help someone keep a wanted follow-up after returning to care. Compare a private cue, continuity with a familiar person and a more workable slot.',
    outcomes: [['Retention in HIV care', 'ret']],
    outcomeNote: 'A workable booking or a kept next visit is a local signal. The study measures at least two qualifying HIV medical visits at least 90 days apart in the prior 12 months among the defined group.',
    evidence: ['Enhanced contact trial in six US HIV clinics', 'https://pubmed.ncbi.nlm.nih.gov/24837481/'],
    evidenceNote: 'The trial tested a package of contacts and used its own visit measures. Choose a component to test with willing patients and check what made their follow-up workable.',
    actions: {
      'offer-private-cue': {
        title: 'Offer a patient-chosen cue and a way to rebook',
        measure: 'For the next two weeks, among people who accept a cue for a wanted follow-up, count kept visits and rebookings that lead to attendance within the agreed window. Record unknown outcomes separately.',
        watch: 'Ask whether the message was wanted and private. Record any duplicate or unwanted contact.',
        tool: ['Safe reminder and rebooking prompt', '“Would you like a reminder? What can we safely say, and when would you want to hear from us?”', 'Agreed channel, neutral wording and how to rebook: ____', 'Fictional disposition: kept / rebooked / declined more contact / unknown']
      },
      'keep-contact-owner': {
        title: 'Give follow-up to a familiar staff member',
        needs: 'A staff member the patient agrees to hear from, protected time and an agreed backup.',
        measure: 'Among people who choose follow-up after a return visit in the pilot week, count how many report that their named barrier was addressed. Check attendance separately at the agreed follow-up date and retain unknowns.',
        watch: 'Review duplicate outreach and whether the agreed worker can act on the barrier.',
        tool: ['Return-visit continuity note', '“What still makes coming back difficult? Who would you like to hear from, if anyone?”', 'Patient-chosen barrier, next action, owner and backup: ____', 'Agreed safe contact and when to review: ____', 'Fictional disposition: addressed / alternative wanted / open / unknown']
      },
      'offer-flexible-slot': {
        title: 'Test a flexible return slot',
        measure: 'Across two comparable weeks, among people wanting a return visit whose routine slot was unworkable, count offered, accepted and attended flexible visits. Keep declined and unknown attendance visible.',
        watch: 'Check whether a new slot displaces ordinary visits or is still impractical for people with work, travel or caregiving constraints.',
        tool: ['Flexible return slot trial sheet', 'Ask which times, travel or caregiving constraints matter and whether the offered option works.', 'Eligible for the trial / offered / accepted / attended / outcome unknown: ____', 'Next step when the slot does not fit, who owns it and when they will respond: ____', 'Ordinary slots displaced and access concerns to review: ____']
      }
    }
  },
  'support-connection': {
    summary: 'Move from optional screening to wanted help, a named receiving worker and a clear fallback when the partner has no capacity.',
    outcomes: [['Experienced autonomy support', 'auto'], ['Retention in HIV care', 'ret']],
    outcomeNote: 'Patient choice and receipt of wanted support are useful local signals. HTPN 096 assesses autonomy support through its approved patient assessment and retention through qualifying HIV medical visits.',
    evidence: ['Primary-care interviews on referrals after screening', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8904656/'],
    actions: {
      'ask-with-permission': {
        title: 'Offer a private, optional question about support',
        needs: 'A private place, a clear account of who can see the answer and a way to revisit the offer.',
        measure: 'In one session, among people eligible for the clinic’s offer, tally invited, declined, wanted help and unknown. Ask willing people who were offered help whether they felt free to skip.',
        watch: 'Check whether a sensitive answer could be overheard or whether declining affected the visit.',
        tool: ['Private support invitation rehearsal', '“Would it be okay to talk about anything making care hard right now? You can skip this or come back to it later.”', 'Explain who could see any answer and ask what help, if any, the person wants.', 'Rehearse how staff respond when the person declines or asks to talk somewhere else.']
      },
      'introduce-receiving-worker': {
        title: 'Introduce a named support worker and confirm receipt',
        needs: 'A receiving worker who accepts the handoff, the patient’s agreement about what can be shared and a named person to check back.',
        measure: 'For wanted introductions in one pilot week, tally offered, accepted by partner, service received and unknown in an agreed follow-up window. Record declines separately.',
        watch: 'Check whether the person had to repeat sensitive details or received duplicate outreach. Share only what was agreed through approved channels.',
        tool: ['Support referral handoff and receipt check', 'Wanted help and patient-approved contact route: ____', 'Sending role, named receiving role and what may be shared: ____', 'Agreed reply date and who confirms whether the service was received: ____', 'Fictional disposition: accepted / service received / awaiting response / declined / unknown']
      },
      'plan-partner-backup': {
        title: 'Check partner capacity and offer a fallback',
        needs: 'One partner willing to confirm current capacity and one locally identified alternative to offer when appropriate.',
        measure: 'Among wanted referrals to one partner in the pilot week, count referrals accepted, waiting, alternative chosen, help received and unknown by the agreed review date.',
        watch: 'Ask whether the alternative is acceptable and practical. Track time spent waiting and respect a choice to stop follow-up.',
        tool: ['Referral capacity and fallback check', 'Partner contact, available route, eligibility to verify and expected reply time: ____', '“They cannot take the referral right now. Would you like to wait, hear about another option or stop here?”', 'Alternative, responsible role and date to check back if wanted: ____']
      }
    }
  },
  'peer-referral': {
    summary: 'Compare a permission-based offer, a named introduction and a check after the visit for PrEP referrals across clinic departments.',
    outcomes: [['Any PrEP prescription', 'rx'], ['PrEP initiation and adherence', 'start']],
    outcomeNote: 'A wanted offer, an attended referral and a prescription are separate steps. The formal prescribing endpoint uses medical records for the defined group and window. The study measures initiation and adherence through self-report.',
    evidence: ['NYC PrEP referral and navigation evaluation', '#source-I75'],
    actions: {
      'invite-with-permission': {
        title: 'Make a permission-based offer in more than one department',
        needs: 'A private opportunity, agreed language for clinical and nonclinical staff and an identified PrEP team.',
        measure: 'During one shift in each of two departments, tally encounters eligible for the local offer, invitations made and wanted introductions. Ask willing patients whether declining felt easy. Track unknown responses separately.',
        watch: 'Check whether staff assume who wants PrEP or mention the offer where others can hear it.',
        tool: ['Two-department PrEP invitation rehearsal', '“Would you like to hear about a prevention option or talk with someone about it? It’s fine to say no or ask another time.”', 'Rehearse with one clinical and one nonclinical staff member in a private setting.', 'What the patient chose and how staff would respond if the answer is “later”: ____']
      },
      'introduce-prep-team': {
        title: 'Introduce the patient to a named PrEP team',
        needs: 'A receiving clinician or scheduler who can accept the introduction and a fallback when the team is unavailable.',
        measure: 'For PrEP referrals patients accept in one pilot week, tally accepted by the receiving team, booked, attended and unresolved by the agreed follow-up date.',
        watch: 'Ask whether the introduction felt private and voluntary. Check whether the receiving team actually accepted the work.',
        tool: ['PrEP ambassador receiving handoff', 'Patient accepted introduction and chose a safe way to hear back: ____', 'Sending department, receiving role and who accepted the handoff: ____', 'Agreed follow-up time and designated backup when no slot is available: ____', 'Fictional disposition: accepted by team / booked / attended / deferred / unknown']
      },
      'check-after-visit': {
        title: 'Check what happened after the PrEP visit',
        needs: 'A named staff member who can follow the requested next step through authorized records or a patient-approved contact.',
        measure: 'Among people who attend from the pilot’s referral cohort, tally wanted prescriptions, verified fills, chosen deferrals, clinical deferrals and unknown outcomes by the agreed review date.',
        watch: 'Ask before following up. Keep a chosen deferral separate from a barrier that stopped someone getting a wanted next step.',
        tool: ['After-visit PrEP disposition check', '“What next step did you want, and would you like help with it?”', 'Fictional disposition: decision pending / patient chose to wait / clinical deferral / prescription issued / fill verified / unknown', 'Barrier to a wanted next step, owner and agreed reply time: ____']
      }
    }
  },
  'callbacks': {
    summary: 'Compare setting a reply expectation, handing off one shared queue and adding coverage at peak times.',
    outcomes: [['Experienced autonomy support', 'auto'], ['Retention in HIV care', 'ret']],
    outcomeNote: 'A useful, wanted reply and less rework are local signals. The study’s autonomy-support assessment and qualifying HIV care visits measure different outcomes.',
    evidence: ['NHS primary-care telephone improvement guide', 'https://www.england.nhs.uk/long-read/how-to-improve-telephone-journeys-in-general-practice/'],
    actions: {
      'agree-reply-window': {
        title: 'Agree when and how the clinic will reply',
        needs: 'A response window the team can meet, a patient-approved route and an existing process for urgent requests.',
        measure: 'For one shift, among requests with an agreed reply window, count replies sent on time, repeat contacts before the due time and unresolved requests at review.',
        watch: 'Ask whether the reply route worked privately. Use the clinic’s existing escalation route for urgent issues.',
        tool: ['Safe callback expectation prompt', '“We expect to get back to you by ____. What is a safe way to contact you, and what can we say?”', 'Receiving role and backup if the reply is delayed: ____', 'Fictional disposition: patient informed / still open / outcome unknown']
      },
      'handoff-one-queue': {
        title: 'Read back open requests at shift change',
        needs: 'One authorized work queue and a receiving shift lead who accepts ownership.',
        measure: 'Across one handover, among unique requests still open, count those accepted by a named owner and those with a verified reply by the agreed time. Keep still-open and unknown cases visible.',
        watch: 'Look for duplicate calls or a handoff logged without a receiving owner. Use fictional cases for rehearsal.',
        tool: ['One-shift callback log', 'Request received and patient-approved channel: ____', 'Owner, backup and agreed reply window: ____', 'Last action, next action and due time: ____', 'Receiving owner read-back: ____', 'Fictional disposition: patient informed / still open / unknown']
      },
      'protect-peak-time': {
        title: 'Test a protected response block at peak time',
        needs: 'A shift lead who can arrange coverage and compare similar busy periods.',
        measure: 'Compare one baseline and one similar test shift. For unique requests, record replies within the agreed window, unresolved requests, repeat contacts and staff minutes.',
        watch: 'Track work moved into another queue or shift. Confirm urgent messages still use the usual clinic pathway.',
        tool: ['Peak callback coverage tally', 'Compare similar periods with the same type of incoming work.', 'Unique requests / timely responses / open / repeat contacts: ____', 'Protected block, backup and staff minutes: ____', 'Work displaced and next observation: ____']
      }
    }
  },
  'art-refill': {
    summary: 'Find whether a wanted ART refill is waiting at clinical review, at the pharmacy or on a list with inaccurate refill flags.',
    outcomes: [['Viral suppression', 'vl']],
    outcomeNote: 'Refill response, medication receipt and a verified supply gap are local signals. The study uses the latest facility viral load among the defined group with a measurement during the 12-month window. Review testing coverage alongside suppression.',
    evidence: ['Community HIV clinic refill workflow', 'https://pubmed.ncbi.nlm.nih.gov/20215622/'],
    actions: {
      'assign-refill-reviewer': {
        title: 'Give the refill queue a reviewer and backup',
        needs: 'Access to the authorized queue, a designated reviewer and a backup who can act within clinic policy.',
        measure: 'Across one baseline and one comparable test shift, record time from receipt to review among refill requests received. Count open and unknown requests at shift change. Check receipt separately.',
        watch: 'Watch for work displaced elsewhere and follow the clinic’s existing escalation process for an impending interruption.',
        tool: ['ART refill queue timing sheet', 'Fictional request: received ____ | reviewer assigned ____ | clinical response ____ | pharmacy ready ____ | receipt verified ____', 'Reviewer and backup, unresolved step and due time: ____', 'Fictional disposition: completed / unresolved / receipt unknown']
      },
      'check-pharmacy-barrier': {
        title: 'Trace the pharmacy barrier after approval',
        needs: 'An authorized pharmacy contact, a safe route to reach the patient and staff who can resolve or escalate the barrier.',
        measure: 'Among unresolved approved requests in a pilot week, count barriers resolved and receipt verified in the agreed follow-up window. Track still-open and unknown separately.',
        watch: 'Ask whether the patient could get the medication without an unnecessary trip or repeat call. Check staff time.',
        tool: ['ART pharmacy barrier check', '“Were you able to get the refill you wanted? What got in the way, and would you like help?”', 'With permission, verify the outstanding pharmacy or coverage step through the approved route.', 'Person who can act, reply date and safe contact: ____', 'Fictional disposition: barrier resolved / receipt verified / still open / unknown']
      },
      'verify-refill-flags': {
        title: 'Verify late-refill flags before outreach',
        needs: 'An authorized person who can reconcile the list with refill, transfer and patient-approved information.',
        measure: 'Review a small consecutive sample of new late flags in one week. Tally verified gaps, adequate supply, confirmed outside fills and unknowns. Record how many flags were closed without another patient contact.',
        watch: 'Check whether verification delays help for people who want it. Review uncertain records with the team rather than assuming a gap.',
        tool: ['Late-refill flag review sheet', 'What triggered the flag and when was the source last updated? ____', 'Authorized check: verified gap / adequate supply / outside fill / unknown', 'If help is wanted, next action, owner and due time: ____', 'Review false flags and unresolved records at the end of the week.']
      }
    }
  }
};
