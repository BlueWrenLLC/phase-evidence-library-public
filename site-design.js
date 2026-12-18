/* Design views extend the existing fragment router and evidence records. */
const siteDesign = (() => {
  const carePathways = {
    access: ['Shared entry', 'Access & trust', 'A first visit may begin with a walk-in, a call, an outreach referral or an existing care relationship.', 'Offer a workable appointment and agree how the clinic can contact the patient.', 'stage-1', 'book'],
    testing: ['Shared entry', 'Testing & results', 'The patient chooses a testing route and knows when and how to expect the result.', 'Agree on a safe channel and assign someone to track the pending result.', 'stage-2', 'follow'],
    urgent: ['Urgent entry', 'Recent exposure', 'A recent possible exposure needs a route to urgent clinical assessment.', 'Make the urgent route clear to schedulers, front desk staff and outreach partners.', 'scope-6', 'book'],
    result: ['Results follow-up', 'Reactive or unclear result', 'The patient needs to know what the result means today and what additional work is pending.', 'Name who will arrange follow-up testing, communicate safely and check that it happened.', 'scope-6', 'follow'],
    direct: ['Direct entry', 'Already in care', 'People can enter wherever they need help, including a refill, next appointment, restart or transfer.', 'Ask what care is already in place and agree where the clinic can help.', 'stage-7', 'returning'],
    prevention: ['HIV prevention', 'Discuss prevention options', 'Someone may want PrEP, another prevention option, or time to decide.', 'Offer a conversation about preferences and possible next steps without pressure.', 'scope-8', 'consult'],
    firstprep: ['HIV prevention', 'Get and start PrEP', 'A prescription is one step. Cost, stock, a second trip or an injection appointment can still delay starting.', 'Agree on the first supply or injection and name who can help if it’s delayed.', 'scope-9', 'follow'],
    ongoingprep: ['HIV prevention', 'Continue PrEP care', 'Refills, tests and return appointments need to fit the patient’s schedule and preferences.', 'Coordinate visits and medication around a practical follow-up plan.', 'scope-12', 'checkout'],
    linkage: ['HIV care', 'First HIV care visit after diagnosis', 'The patient chooses where to get care and how they want help connecting.', 'The linkage coordinator introduces the receiving contact with permission and checks whether the first visit happened.', 'explore-scope-15', 'checkout'],
    startart: ['HIV care', 'Start or resume treatment', 'Planning treatment includes how the patient will get the first or next supply.', 'Agree on the treatment and supply plan, and identify who will check for access issues.', 'scope-16', 'consult'],
    ongoingart: ['HIV care', 'Stay connected to care', 'The patient needs a usable follow-up plan and a way to get help with treatment, labs or practical barriers.', 'Ask about the barrier they want addressed and assign follow-up.', 'stage-6', 'follow'],
    restart: ['Retention in care', 'Pause or restart PrEP', 'A person may choose to pause and come back when ready.', 'Give them a clear way to reconnect and arrange the clinical review needed for restart.', 'scope-13', 'returning'],
    transfer: ['Retention in care', 'Reconnect or transfer HIV care', 'A patient may want to return, use an outside clinic, or get help arranging a transfer.', 'With permission, check where care will continue and confirm any supported transfer.', 'scope-23', 'returning']
  };

  const moments = {
    book: {
      name: 'Find and book care', role: 'Scheduler', headline: 'Make the first visit doable.',
      patient: 'Can I book a visit without explaining my HIV concerns to everyone who answers the phone?', staff: 'Offer a private way to book. Ask how the clinic can safely confirm the visit.', system: 'Clear hours, a callback queue and an urgent assessment route.',
      source: 'clinic-first-visit', handoff: [['Scheduler', 'Accepts a request from the patient or partner.'], ['Scheduling team', 'Offers a workable appointment and confirms how to reach the patient.'], ['Named follow-up owner', 'Checks whether the visit happened and offers help when wanted.']],
      fallback: 'If the portal or call-back window is hard to use, offer another route and keep someone assigned to the request.', test: 'Trace a small set of requests and referrals to a completed visit. Keep attempted calls, bookings and completed visits distinct.'
    },
    welcome: {
      name: 'Arrive and check in', role: 'Front desk lead', headline: 'Make the first few minutes feel welcoming.',
      patient: 'If someone recognizes me, will they know why I’m here?', staff: 'Offer private check-in. Use the name the patient chooses and keep the reason for the visit out of earshot.', system: 'Clear signage, accessible seating, usable forms and a private fallback.', source: 'scope-2', topic: 'space'
    },
    rooming: {
      name: 'Rooming and agenda', role: 'Rooming nurse or medical assistant', headline: 'Bring the patient’s priorities into the visit.',
      patient: 'Can I choose what to share about my partners and still get help with what brought me in?', staff: 'Ask in private what matters today. Get permission before passing sensitive details to the clinician.', system: 'A private option and a record the clinician can use discreetly.', source: 'clinic-privacy', topic: 'handoff'
    },
    consult: {
      name: 'Visit and decisions', role: 'Treating clinician', headline: 'Make a plan the patient chooses.',
      patient: 'Will you take my concern seriously and let me decide what happens next?', staff: 'Ask what the patient wants to discuss. Offer prevention or care options without assumptions, and give the patient room to decide.', system: 'Time for discussion, accessible materials and a clear route for pending work.',
      source: 'clinic-prep-prescription', handoff: [['Rooming team', 'Shares the visit agenda and unresolved concerns discreetly.'], ['Clinician and patient', 'Agree on the next step for testing, prevention, treatment or deferral.'], ['Clinical team', 'Assigns an owner for results, prescriptions or referrals still pending.']],
      fallback: 'Use the appropriate urgent or results pathway for time-sensitive concerns and unresolved results.', test: 'Ask whether patients had room to make a choice and whether anything they wanted to discuss went unaddressed.'
    },
    checkout: {
      name: 'Leave with a plan', role: 'Linkage coordinator', headline: 'From a positive HIV test to a first care visit.',
      patient: 'After a positive HIV test, who will introduce me to the care team I choose?', staff: 'With permission, introduce the patient to a named contact at their chosen HIV clinic. Agree when to check back and confirm whether the first visit happened.', system: 'A safe format for the plan, appointment access and a queue for pending work.',
      source: 'explore-scope-15', priorityGuide: ['After a positive HIV test', 'explore-scope-15'], handoff: [['Result clinician', 'Explains the result privately and what it means. For a reactive screening result, arranges follow-up testing and names who will share the result.'], ['Linkage coordinator', 'After a confirmed diagnosis, asks where the patient wants care and offers a direct introduction. Agrees on a safe contact method and a time to check back.'], ['Receiving clinic contact', 'Accepts the handoff, offers an appointment and confirms the first visit with permission. The linkage coordinator stays responsible for an unresolved connection.']],
      fallback: 'If the appointment cannot be booked today, agree on who will call back, when and how the patient can reach them.', test: 'Ask patients to describe their next step and spot-check whether open tasks have an owner and a due time.'
    },
    follow: {
      name: 'Between visits', role: 'PrEP navigator', headline: 'Help the patient get the first PrEP fill they want.',
      patient: 'I want to start PrEP. If the pharmacy can’t fill my first prescription, who will help?', staff: 'Check the delay with the pharmacy, involve the prescriber when needed, and use the agreed contact method to confirm pickup or the patient’s next choice.', system: 'A named owner, a due time and a backup at shift change.',
      source: 'clinic-prep-fill', priorityGuide: ['Staff and fund a first PrEP fill', 'team-first-fill'], handoff: [['Clinician or navigator', 'Accepts the task and sets a time to check progress.'], ['Pharmacy, lab or partner', 'Helps identify the barrier and confirms what can happen next.'], ['Task owner', 'Verifies the outcome and tells the patient, or agrees on a next action.']],
      fallback: 'A sent prescription or a left message can leave the task open. Escalate overdue clinical work through the clinic’s process.', test: 'Review time to action and confirmed outcome. For first supply, distinguish pickup or first injection from subsequent use.'
    },
    returning: {
      name: 'Return or transfer', role: 'Care coordinator', headline: 'Make it easy to return after a gap.',
      patient: 'If I’ve been away, can I come back without blame or ask for another clinician?', staff: 'Ask where the patient wants care. Arrange their return or transfer with permission and check that the chosen team saw them.', system: 'Flexible booking, clinical reassessment and a way to verify outside care.',
      source: 'clinic-return-visit', handoff: [['Coordinator', 'Checks what the patient wants and what got in the way.'], ['Scheduler or receiving team', 'Accepts the rebooking or transfer when wanted.'], ['Coordinator', 'Checks that the next step happened and informs the patient.']],
      fallback: 'If contact or verification is still pending, keep the outcome open or unknown under the clinic’s process.', test: 'Track completed returns, confirmed transfers and patient-chosen deferrals as distinct outcomes.'
    }
  };

  const patientVisit = {
    book: ['Find a visit I can make', 'What did it take to find a time and a way to get here?', 'scope-1'],
    welcome: ['Arrive and check in', 'When you arrived, how did you know where to go or who to ask for help?', 'scope-2'],
    rooming: ['Get ready to talk', 'Was there anything you wanted to say privately before seeing the clinician?', 'privacy-vitals'],
    consult: ['Talk through my choices', 'Which choices did you get to discuss? What else did you want to ask?', 'scope-8'],
    checkout: ['Leave with a plan', 'When you left, what did you understand would happen next?', 'checkout-card'],
    follow: ['Get help between visits', 'Think of the last time you needed a result, refill or callback. What happened after you asked?', 'callbacks'],
    returning: ['Return or change clinics', 'What would make it easier to come back or continue care somewhere else?', 'scope-23']
  };
  const visitFrictions = {
    book: [
      ['After being treated badly, I’m unsure it’s safe to call', 'welcome-back'],
      ['Being seen at a testing site or learning the result feels risky', 'scope-5'],
      ['Travel, cost, work or caregiving make the appointment hard to keep', 'scope-3'],
      ['Insurance is changing or the cost is unclear', 'coverage-changes']
    ],
    welcome: [
      ['Racism, homophobia or a past experience affects trust', 'scope-2'],
      ['I might leave if someone recognizes me in the waiting room', 'private-arrival'],
      ['Check-in can be overheard', 'privacy-vitals'],
      ['Getting an interpreter or understanding registration is difficult', 'scope-2'],
      ['A long wait for a blood draw makes it hard to stay', 'lab-queue']
    ],
    rooming: [
      ['There is no private place to talk about sex, testing or medication', 'privacy-vitals'],
      ['I came for practical help and was asked intimate questions first', 'asking-with-purpose'],
      ['It feels unsafe to involve a partner or family member', 'scope-19'],
      ['Housing, food, depression or substance use makes the care plan hard to follow', 'scope-18']
    ],
    consult: [
      ['My concern was dismissed or the clinician made an assumption about me', 'dismissed-concern'],
      ['A result was delivered before I had a chance to respond', 'result-conversation'],
      ['There is too much to take in after an HIV diagnosis', 'scope-17'],
      ['PrEP is unfamiliar or feels irrelevant, or a partner may judge the choice', 'scope-8'],
      ['Side effects, privacy or a dosing schedule worry the patient', 'scope-11'],
      ['Spoken or printed PrEP information is inaccessible', 'scope-11']
    ],
    checkout: [
      ['The receiving HIV clinic has yet to confirm a first visit', 'scope-15'],
      ['A prescription was sent but the pharmacy cannot fill it', 'scope-9'],
      ['The plan is unclear or requires another trip', 'checkout-card'],
      ['The words in my visit summary felt judgmental', 'patient-facing-words']
    ],
    follow: [
      ['The pharmacy couldn’t fill my first PrEP prescription', 'scope-9'],
      ['A refill, side effect or change in routine interrupts treatment', 'scope-20'],
      ['A lab result is ready but no one has explained the next step', 'scope-22'],
      ['A safe phone, internet connection or private place for video is unavailable', 'scope-21'],
      ['A call or portal message goes unanswered', 'callbacks'],
      ['I had to chase an answer the team promised me', 'kept-promises'],
      ['A support referral never reaches the service', 'support-connection']
    ],
    returning: [
      ['I want to come back but worry about how I will be treated', 'welcome-back'],
      ['Release from custody interrupts an appointment or medication supply', 'scope-25'],
      ['A pause in PrEP turns into a difficult restart', 'scope-13'],
      ['The patient wants to see someone they already trust', 'scope-24'],
      ['The patient feels well or is unsure what returning would offer', 'scope-23']
    ]
  };
  const teamQuestions = {
    book: 'Who can help someone get a visit when a slot, referral or document is missing?',
    welcome: 'What can people see or hear from the waiting area on a busy day?',
    rooming: 'Does the reason the patient came in reach the person who can help?',
    consult: 'What happened to the concern the patient raised first?',
    checkout: 'Who at the receiving HIV clinic accepted the introduction, and who will check that the first visit happened?',
    follow: 'If the first PrEP fill stalls, who has protected time to resolve it and who covers that person?',
    returning: 'What happens when someone tries to return late, after a gap or to a different provider?'
  };
  const clinicFrictions = {
    book: [
      ['A hospital or partner referral never reaches a scheduler', 'receiving-team'],
      ['The booking desk has no private callback route', 'callbacks'],
      ['A late bus or missing eligibility document blocks booking', 'welcome-back']
    ],
    welcome: [
      ['The waiting area or hallway gives away the reason for care', 'private-arrival'],
      ['Staff need a way to respond when someone reports harm', 'scope-2']
    ],
    rooming: [
      ['Judgmental wording follows the patient into a verbal handoff', 'patient-facing-words'],
      ['Standard questions delay the help the patient came for', 'asking-with-purpose'],
      ['A navigator finds out about the visit too late', 'handoff-capacity']
    ],
    consult: [
      ['An assumption takes the visit away from the patient’s concern', 'dismissed-concern'],
      ['The conversation ends abruptly after a result', 'result-conversation'],
      ['Primary care and specialty staff each expect the other to act on PrEP', 'prescribing-handoff']
    ],
    checkout: [
      ['A referral is sent but the receiving team has not accepted it', 'receiving-team'],
      ['A template prints stigmatizing language', 'patient-facing-words']
    ],
    follow: [
      ['A rejected fill moves between the pharmacy and clinic', 'prescribing-handoff'],
      ['One staff member holds all the tasks and has no trained backup', 'handoff-capacity'],
      ['A promised call loses its owner across shifts', 'kept-promises']
    ],
    returning: [
      ['A person trying to rebook expects blame or wants a different clinician', 'welcome-back'],
      ['After discharge the patient must reconstruct the care plan', 'receiving-team']
    ]
  };
  const relatedOutcomes = {
    access: ['reach'], testing: ['reach'], urgent: ['reach'], result: ['reach'], direct: ['ret'],
    prevention: ['auto', 'rx'], firstprep: ['start', 'rx'], ongoingprep: ['repeat', 'start'],
    linkage: ['reach', 'ret'], startart: ['vl'], ongoingart: ['ret', 'vl'], restart: ['repeat'], transfer: ['ret']
  };

  const topics = {
    space: {
      moment: 'welcome', title: 'Welcome & waiting', subtitle: 'Help people find their way and know what’s happening from the moment they enter.', actionTitle: 'Walk the first few minutes',
      steps: [['Entrance', 'Check that a first-time visitor can find the right door, desk and accessible route.'], ['Reception', 'Greet the patient and ask how they want to be addressed. Offer help without requiring a public explanation.'], ['Waiting area', 'Explain who will come next, update delays and offer a discreet way to get someone’s attention.']],
      artLabel: 'Example welcome', artTitle: 'At the front desk', artifact: [['Welcome', 'We’ll let you know when your care team is ready.'], ['Need help checking in?', 'Ask for help here or speak with us somewhere private.'], ['If there’s a delay', 'We’ll update you and check what works for you.']],
      fallback: 'If the lobby fills up, give a brief wait update and use a discreet way to call the next patient.', test: 'Walk in for the first time with patient partners during a busy period. Ask where they would go and how they would ask for help.', source: 'scope-2'
    },
    forms: {
      moment: 'welcome', title: 'Intake forms that help the visit', subtitle: 'Decide what to ask at check-in, who needs the answer, and what staff do when a patient asks for help.', actionTitle: 'From form to action',
      steps: [['Reception offers a choice', 'Use plain language. Offer a paper, accessible digital or assisted version, and distinguish optional questions.'], ['Rooming checks what matters', 'Confirm the patient’s agenda and preferences discreetly. Carry forward a request for privacy or a question to discuss later.'], ['The clinician follows through', 'Review the answers that matter to the visit. Ask permission to continue a sensitive discussion.']],
      artLabel: 'Sample intake fields', artTitle: 'Getting ready for your visit', artifact: [['How should we address you today?', 'Tell us the name you’d like us to use.'], ['What would you like help with?', 'You can leave this blank and talk with your care team.'], ['Would you like to talk privately?', 'Ask any staff member. You can choose later.']],
      fallback: 'If the patient wants help and the private room is occupied, finish basic registration and arrange a private conversation with the rooming team.', test: 'Try a fictional intake form with a question left blank and a request for privacy. See whether the preference reaches the right person.', source: 'scope-2'
    },
    handoff: {
      moment: 'rooming', title: 'From rooming to the provider', subtitle: 'Bring the patient’s agenda, preferences and open questions into the exam room.', actionTitle: 'Keep the agenda with the patient',
      steps: [['Medical assistant or nurse', 'Explain vitals and screening, check what the patient wants help with and offer private discussion.'], ['Rooming team to clinician', 'Share only what the clinician needs to act. Confirm who will take a pending question or concern.'], ['Clinician with patient', 'Check that the agenda is right and offer time to talk. If the discussion needs to wait, agree how it will happen.']],
      artLabel: 'Example handoff note', artTitle: 'What the clinician needs next', artifact: [['Patient agenda', 'Wants to discuss a concern privately.'], ['Still open', 'Confirm when there’s time for the conversation.'], ['Follow-through', 'Clinician accepts and checks that the patient is comfortable.']],
      fallback: 'If a patient describes disrespect, acknowledge it, ask what response they want and name who will follow up.', test: 'Ask whether the patient had to repeat sensitive information and whether the concern reached the clinician and was addressed.', source: 'clinic-privacy'
    }
  };

  const phases = {
    prepare: ['Prepare', 'Choose a clinic problem and agree on who needs to understand it with you.', 'An aim and a list of people who experience or do the work.'],
    discover: ['Discover', 'Walk through one recent visit or request, from the patient’s perspective through the staff handoffs.', 'A journey map with the places where patients or work get stuck.'],
    define: ['Define', 'Choose one problem specific enough for the team to investigate.', 'A problem statement and a starting measure.'],
    develop: ['Develop', 'Compare a few possible changes and choose one that fits the observed barrier.', 'A draft change, a prediction and feedback from people affected.'],
    deliver: ['Deliver', 'Try the change on a small scale and review what happened.', 'A short test plan with an owner, a measure and a date to review it.'],
    demo: ['Demo', 'Share what the team learned and what you would adapt or try next.', 'The tested workflow, the results and the next decision.']
  };

  const byId = id => document.getElementById(id);
  const view = name => template.querySelector(`[data-design="${name}"]`);
  const template = byId('phase-design').content;
  const main = byId('library-main');
  const momentRoutes = {
    book: 'clinic-booking', welcome: 'clinic-welcome', rooming: 'clinic-rooming', consult: 'clinic-decisions',
    checkout: 'clinic-checkout', follow: 'clinic-between-visits', returning: 'clinic-return-transfer',
  };
  const topicRoutes = { space: 'clinic-welcome', forms: 'clinic-intake-forms', handoff: 'clinic-rooming' };
  const stageRoutes = {
    access: 'stage-1', testing: 'stage-2', urgent: 'stage-2', result: 'stage-2', direct: 'patient-topics',
    prevention: 'stage-3', firstprep: 'stage-3', ongoingprep: 'stage-4', linkage: 'stage-5', startart: 'stage-5',
    ongoingart: 'stage-6', restart: 'stage-7', transfer: 'stage-7',
  };
  const setText = (id, value) => { byId(id).textContent = value; };
  const setLink = (id, target) => { byId(id).href = `#${target}`; };

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function selected(container, attribute, key) {
    for (const button of container.querySelectorAll(`[data-${attribute}]`)) {
      button.setAttribute('aria-pressed', String(button.dataset[attribute] === key));
    }
  }

  function disclose(label, children) {
    const disclosure = element('details', '', 'library-disclosure pe-extra');
    disclosure.append(element('summary', label), ...children);
    return disclosure;
  }

  function mountShell() {
    document.body.id = 'phase-library-hifi';
    main.classList.add('pe-main');
    document.querySelector('body > .library-masthead').replaceWith(template.querySelector('.pe-header'));
    document.querySelector('body > .fieldnav').remove();
    document.querySelector('body > footer').replaceWith(template.querySelector('.pe-footer'));
  }

  function mountHome() {
    const page = byId('scope-overview');
    const choices = page.querySelector('.start-options');
    const guide = page.querySelector(':scope > .library-disclosure');
    page.replaceChildren(...view('home').children);
    const filters = disclose('Search patient topics by outcome', [choices]);
    filters.id = 'outcome-filters';
    const outcomes = element('section', '', 'section');
    outcomes.id = 'care-outcomes';
    outcomes.hidden = true;
    const map = page.querySelector('.pe-home-outcomes');
    const title = element('h1', 'Care and study outcomes');
    outcomes.append(title, map, filters);
    main.append(outcomes);
    page.append(guide);
    const detail = outcomes.querySelector('.pe-patient-detail');
    detail.setAttribute('aria-live', 'polite');
    for (const button of outcomes.querySelectorAll('[data-patient]')) {
      button.addEventListener('click', () => {
        drawPathway(button.dataset.patient);
        if (matchMedia('(max-width: 610px)').matches) detail.scrollIntoView({block: 'nearest'});
      });
    }
    drawPathway('access');
    byId('pe-home-search').addEventListener('submit', event => {
      event.preventDefault();
      catalogKind.value = 'all';
      catalogQuery.value = byId('pe-home-query').value.trim();
      resetCatalog();
      location.hash = 'resources';
    });
  }

  function drawPathway(key) {
    const [label, title, copy, idea, anchor, moment] = carePathways[key];
    selected(byId('care-outcomes'), 'patient', key);
    setText('pe-patient-category', label);
    setText('pe-patient-title', title);
    setText('pe-patient-copy', copy);
    setText('pe-patient-idea', idea);
    setLink('pe-patient-source', anchor);
    setLink('pe-patient-cross', momentRoutes[moment]);
    setLink('pe-patient-topics', stageRoutes[key]);
    byId('pe-patient-topics').hidden = stageRoutes[key] === anchor;
    byId('pe-related-outcomes').replaceChildren(...relatedOutcomes[key].map(outcome => {
      const id = 'endpoint-' + outcome;
      const link = element('a', byId(id).querySelector('h2').textContent, 'pe-text');
      link.href = '#' + id;
      return link;
    }));

  }

  const journeyKeys = Object.keys(moments);

  function mountJourney() {
    const section = view('journey').firstElementChild;
    main.append(section);
    const picker = byId('journey-step-select');
    for (const [index, key] of journeyKeys.entries()) {
      const item = element('li', '', 'step');
      const link = element('a');
      link.id = 'journey-' + key;
      link.href = '#' + link.id;
      link.setAttribute('aria-controls', 'journey-detail');
      link.append(element('span', String(index + 1), 'node'), element('span', moments[key].name, 'label'));
      item.append(link);
      byId('journey-steps').append(item);
      picker.add(new Option((index + 1) + '. ' + moments[key].name, key));
    }
    picker.addEventListener('change', () => {
      location.hash = 'journey-' + picker.value;
    });

    const terms = byId('map').querySelector('.library-journey-overview .terms');
    byId('journey-tools').append(terms);
    const clinic = byId('clinic-journey');
    clinic.querySelector('h2').id = 'clinic-directory';
    clinic.querySelector('h2').textContent = 'Clinic handoffs';
    clinic.querySelector('.intro').after(clinic.querySelector('.clinic-search'), library.clinicBrowse.rows);
  }

  function drawJourney(destination) {
    const key = destination.id.replace('journey-', '');
    const selectedKey = Object.hasOwn(moments, key) ? key : 'book';
    const moment = moments[selectedKey];
    const steps = byId('journey-steps');
    const active = byId('journey-' + selectedKey);
    for (const link of steps.querySelectorAll('a')) {
      if (link === active) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    }
    const rail = steps.parentElement;
    const rect = active.getBoundingClientRect();
    const frame = rail.getBoundingClientRect();
    if (frame.width && (rect.left < frame.left || rect.right > frame.right)) {
      rail.scrollLeft += rect.left - frame.left - (frame.width - rect.width) / 2;
    }
    setText('journey-position', 'Step ' + (journeyKeys.indexOf(selectedKey) + 1) + ' of ' + journeyKeys.length);
    byId('journey-step-select').value = selectedKey;
    setText('journey-title', moment.name);
    setText('journey-voice', '“' + moment.patient + '”');
    setText('journey-owner', moment.role + '.');
    setText('journey-action', moment.staff);
    setText('journey-system', moment.system);
    setText('journey-ask-patient', patientVisit[selectedKey][1]);
    setText('journey-ask-team', teamQuestions[selectedKey]);
    const primaryGuide = byId('journey-priority-guide');
    primaryGuide.replaceChildren(...(moment.priorityGuide ? [catalogLink(...moment.priorityGuide)] : []));
    drawFrictionLinks('journey-patient-issues', visitFrictions[selectedKey]);
    drawFrictionLinks('journey-clinic-issues', clinicFrictions[selectedKey]);
    const guideGroup = byId('journey-team-guides');
    const teamGuides = Object.entries(clinicTeamGuides).filter(([key, guide]) => guide.moments.includes(selectedKey) && moment.priorityGuide?.[1] !== 'team-' + key);
    guideGroup.hidden = !teamGuides.length;
    guideGroup.querySelector('ul').replaceChildren(...teamGuides.map(([key, guide]) => {
      const item = element('li');
      item.append(catalogLink(guide.title, 'team-' + key));
      return item;
    }));
    const guide = huddlePaths.topics.find(topic => topic.key === patientVisit[selectedKey][2]);
    setText('journey-guide', guide.title);
    setLink('journey-guide', 'explore-' + guide.key);
    setLink('journey-handoff', momentRoutes[selectedKey]);
  }

  function drawFrictionLinks(id, entries) {
    byId(id).replaceChildren(...entries.map(([label, topic]) => {
      const item = element('li');
      const link = element('a', label);
      link.href = '#explore-' + topic;
      item.append(link);
      return item;
    }));
  }

  const clinicViews = new Map();
  function mountDetails() {
    const detail = element('section', '', 'section pe-clinic-detail');
    detail.id = 'clinic-moment';
    detail.hidden = true;
    for (const [key, id] of Object.entries(momentRoutes)) clinicViews.set(id, {key, topic: moments[key].topic});
    clinicViews.set(topicRoutes.forms, {key: 'welcome', topic: 'forms'});
    for (const id of clinicViews.keys()) {
      const target = element('span');
      target.id = id;
      target.hidden = true;
      detail.append(target);
    }
    detail.append(...view('detail').children);
    main.append(detail);
    return detail;
  }

  function drawClinicDetail(id) {
    const {key, topic: topicKey} = clinicViews.get(id) ?? clinicViews.get(momentRoutes.welcome);
    const detailBack = byId('clinic-moment').querySelector('.pe-back');
    detailBack.textContent = 'Back to ' + moments[key].name;
    detailBack.href = '#journey-' + key;
    drawFrictionLinks('clinic-detail-frictions', clinicFrictions[key]);
    const moment = moments[key];
    const topic = topics[topicKey];
    const topicsNav = byId('pe-detail-nav');
    topicsNav.hidden = !topic;
    for (const link of topicsNav.querySelectorAll('[data-topic]')) {
      if (link.dataset.topic === topicKey) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    setText('pe-detail-role', moment.role);
    setText('pe-detail-title', topic?.title ?? moment.name);
    setText('pe-detail-subtitle', topic?.subtitle ?? moment.headline);
    setText('pe-detail-action-title', topic?.actionTitle ?? 'The handoff');
    byId('pe-detail-actions').replaceChildren(...(topic?.steps ?? moment.handoff).map(([title, copy]) => {
      const item = element('li');
      item.append(element('h3', title), element('p', copy));
      return item;
    }));
    setText('pe-art-label', topic?.artLabel ?? 'Example task record');
    setText('pe-art-title', topic?.artTitle ?? 'Follow through on the next step');
    const artifact = topic?.artifact ?? [['Owner', moment.role], ['Action', moment.staff], ['Support needed', moment.system]];
    const rows = element('div', '', 'pe-artifact-rows');
    rows.append(...artifact.map(([label, copy]) => {
      const item = element('div', '', 'pe-artifact-row');
      item.append(element('span', label), element('p', copy));
      return item;
    }));
    byId('pe-art-body').replaceChildren(rows);
    setText('pe-detail-fallback', topic?.fallback ?? moment.fallback);
    setText('pe-detail-test', topic?.test ?? moment.test);
    setLink('pe-detail-source', topic?.source ?? moment.source);
  }

  const resourceAliases = {
    'clinic-welcome': 'arrival welcome waiting room check in front desk reception signage stigma accessibility',
    'clinic-intake-forms': 'intake forms paperwork check in registration private privacy rooming preferred name interpreter',
    'clinic-rooming': 'rooming vitals handoff nursing nurse assistant privacy agenda respectful intake',
    'clinic-prep-fill': 'medication pharmacy delays first fill initiation stock pickup coverage insurance cost copay',
    'clinic-return-visit': 'retention reconnect reengagement missed visits appointment reschedule returning gap',
    'clinic-viral-load': 'viral load suppression lab results missed undetectable followup',
  };
  const featured = ['clinic-welcome', 'clinic-intake-forms', 'clinic-rooming', 'clinic-prep-fill', 'clinic-return-visit', 'source-B20', 'source-I3'];
  const wordPattern = /[a-z0-9]+/g;
  const ignored = new Set('a an the we our in at to for is are and or of with too since when they can how i patients patient clinic their be have about it does do you my am here will after before no one out who people dont does not'.split(' '));
  const tokenize = value => value.toLowerCase().match(wordPattern) ?? [];
  const catalogRelated = {
    'explore-checkout-card': ['clinic-checkout'],
    'explore-scope-9': ['clinic-prep-fill', 'scope-9', 'source-I3', 'source-I74'],
    'explore-privacy-vitals': ['clinic-intake-forms', 'clinic-privacy', 'privacy-vitals', 'source-R10'],
    'explore-lab-queue': [],
    'explore-outreach-booking': ['scope-4', 'explore-scope-4'],
    'explore-scope-24': ['scope-24', 'clinic-return-visit', 'clinic-retention-missed', 'source-I14'],
    'explore-support-connection': ['scope-18', 'explore-scope-18', 'source-I25'],
    'explore-peer-referral': ['clinic-prep-prescription', 'source-I75', 'source-B12'],
    'explore-callbacks': ['clinic-between-visits'],
    'explore-art-refill': ['scope-20', 'explore-scope-20']
  };

  function clinicSearchIntent(query) {
    const phrase = tokenize(query.replace(/[’']/g,'')).join(' ');
    if (/\b(positive hiv test|first hiv care visit|hiv linkage|linkage after diagnosis)\b/.test(phrase)) return 'explore-scope-15';
    if (/\b(staff\w*|fund\w*|budget\w*|capacity)\b/.test(phrase) && /\b(prep|fill|pickup)\b/.test(phrase)) return 'team-first-fill';
    if (/\b(viral load|suppression)\b/.test(phrase) && /\b(missing|overdue|list|coverage|denominator)\b/.test(phrase)) return 'team-viral-load-list';
    if (/\b(patient experience|patient feedback|experience the improvement)\b/.test(phrase)) return 'team-patient-experience';
    if (/\b(ehr|emr|denominators?|cohort|data migrat\w*)\b/.test(phrase) && /\b(missing|transition|denominators?|incomplete|unknown|cohort|migration)\b/.test(phrase)) return 'study-data-readiness';
    if (/\b(insurance statement|explanation of benefits|shared phone|voicemail privacy|parents insurance|shared insurance)\b/.test(phrase)) return 'explore-scope-21';
    if (/\b(disrespect\w*|judg\w*|blam\w*)\b/.test(phrase) && /\b(missed|return\w*|back|reschedul\w*)\b/.test(phrase)) return 'explore-welcome-back';
    if (/\b(next steps card|warm checkout|teach back)\b/.test(phrase)) return 'explore-checkout-card';
    if (/\b(blood draw|phlebotomy|lab queue|laboratory wait\w*|lab wait\w*)\b/.test(phrase)) return 'explore-lab-queue';
    if (/\b(private registration|intake privacy|privacy at vitals)\b/.test(phrase)
      || (/\b(front desk|registration|check in|waiting room|counter|vitals|intake)\b/.test(phrase) && /\b(privacy|private|overhear\w*|confidential\w*|say why|announce\w*)\b/.test(phrase))) return 'explore-privacy-vitals';
    if (/\b(barriers to care screening|practical needs screening|support referral\w*)\b/.test(phrase)
      || (/\b(behavioral health|mental health|housing|food|transportation)\b/.test(phrase) && /\b(referral\w*|receiving worker|screening)\b/.test(phrase))) return 'explore-support-connection';
    if (/\b(prep ambassador\w*)\b/.test(phrase)
      || (/\b(prep)\b/.test(phrase) && /\b(referral\w*|introduc\w*)\b/.test(phrase) && /\b(departments?|peer\w*|nonclinical)\b/.test(phrase))) return 'explore-peer-referral';
    if (/\b(qr code outreach|testing van|mobile testing referrals)\b/.test(phrase)
      || (/\b(referral\w*|outreach)\b/.test(phrase) && /\b(after hours|after 5\w*|no one takes|nobody accepts|receiving clinic)\b/.test(phrase))) return 'explore-outreach-booking';
    if (/\b(unreturned calls|phone tag|callback queue|callback log|unanswered messages)\b/.test(phrase)
      || (/\b(calls?|callbacks?|portal messages?|messages?)\b/.test(phrase) && /\b(no reply|no response|unanswered|never returned|never answered|waiting for a reply|lost between shifts)\b/.test(phrase))) return 'explore-callbacks';
    if (/\b(refills?|renewals?)\b/.test(phrase) && /\b(art|antiretroviral\w*|hiv (?:medicine|medication|treatment))\b/.test(phrase)) return 'explore-art-refill';
    if (!/\bprep\b/.test(phrase) && /\b(missed appointments?|missed follow up|missed hiv visits?|next visit after a return|second visit after return|dont come back)\b/.test(phrase)) return 'explore-scope-24';
    if (/\b(first prep fill|first prep pickup|first fill|pharmacy said no)\b/.test(phrase)
      || (/\b(prep)\b/.test(phrase) && /\b(pharmacy|navigator|first prescription|pick up|pickup)\b/.test(phrase))
      || /^(?:we )?(?:have no|do not have a|dont have a|no) navigator$/.test(phrase)) return 'explore-scope-9';
    return '';
  }

  function catalogEntry(kind, id, title, copy, contents = '') {
    return { kind, id, title, copy, primary: tokenize(`${title} ${resourceAliases[id] ?? ''}`), secondary: tokenize(`${copy} ${contents}`) };
  }

  function catalogEntries() {
    const ideas = Object.entries(topics).map(([key, topic]) => catalogEntry('Idea to test', topicRoutes[key], topic.title, topic.subtitle));
    const patientTopics = [...main.querySelectorAll('.maprow')].map(row => catalogEntry('Idea to test', row.id, library.topicName(row), row.querySelector('.friction > p').textContent, row.textContent));
    const guides = library.clinicBrowse.entries.map(({article}) => catalogEntry('Practice guide', article.id, article.querySelector('h3').textContent, article.querySelector('h3 + p').textContent, article.textContent));
    const sources = [...main.querySelectorAll('article[id^="source-"]')].map(article => {
      const label = article.querySelector('.label')?.textContent ?? '';
      const title = article.querySelector('h3').textContent;
      const kind = /\b(guide|guideline|toolkit|implementation resource|implementation tool|framework|method|protocol|worksheet|manual)\b/i.test(label) ? 'Practice guide' : 'Research';
      return catalogEntry(kind, article.id, title, label, article.textContent);
    });
    const priorities = new Map(featured.map((id, index) => [id, index]));
    const huddles = huddlePaths.topics.map(topic => {
      const summary = allGuideActions[topic.key]?.summary ?? topic.question ?? topic.observe;
      const entry = catalogEntry('Idea to test', 'explore-'+topic.key, topic.title, summary, topic.options.map(option=>option.fit).join(' '));
      entry.primary.push(...tokenize(topic.aliases || ''));
      return entry;
    });
    const readiness = catalogEntry('Practice guide','study-data-readiness','Checking incomplete clinic data','Verify the cohort and time window, then choose a local check while the data lead reconciles missing records.','EHR migration EMR missing data denominator eligibility');
    const teamGuides = Object.entries(clinicTeamGuides).map(([key, guide]) => {
      const entry = catalogEntry('Practice guide', 'team-' + key, guide.title, guide.summary);
      entry.primary.push(...tokenize(guide.aliases));
      return entry;
    });
    const entries = [...ideas, ...teamGuides, ...guides, ...huddles, ...patientTopics, ...sources, readiness];
    const byRoute = new Map();
    for (const entry of entries) {
      if (!byRoute.has(entry.id)) byRoute.set(entry.id,entry);
    }
    return [...byRoute.values()].sort((a, b) => (priorities.get(a.id) ?? featured.length) - (priorities.get(b.id) ?? featured.length));
  }

  let catalogQuery;
  let catalogKind;
  let catalogLimit = 7;
  let catalogIndex;
  function catalogLink(label, id) {
    const result = element('a', label);
    result.href = '#' + id;
    return result;
  }
  function catalogFallback(results, paymentQuestion) {
    const block = element('aside','','pe-catalog-help');
    const heading = paymentQuestion ? 'Start with the billing and pharmacy handoff' : 'Look at one recent handoff';
    const prompt = paymentQuestion
      ? 'Walk one fictional injection visit with scheduling, pharmacy and billing. Identify who can verify current coverage, who receives the answer and what the clinic can offer if approval is pending. The PrEP options guide can help you check patient preferences and visit feasibility.'
      : 'Trace one example with a patient partner and the staff member who receives the work. Mark the first step that went differently than the person wanted. Search for that step, such as booking, receiving a result or filling a prescription.';
    block.append(element('h2',heading),element('p',prompt));
    const choices = element('ul');
    const nearby = results.filter(({entry}) => entry.id.startsWith('explore-')).slice(0,2);
    for (const {entry} of nearby) {
      const li = element('li');
      li.append(catalogLink(entry.title,entry.id),element('p',entry.copy));
      choices.append(li);
    }
    const maps = [['Clinic and provider journey','clinic-journey','Find who had the work and who was expected to receive it.'],['Patient journey','map','Find where a patient’s next step got harder.']];
    for (const [label,id,why] of maps.slice(0,2 - nearby.length)) {
      const li = element('li');
      li.append(catalogLink(label,id),element('p',why));
      choices.append(li);
    }
    block.append(choices);
    return block;
  }
  function drawCatalog() {
    const terms = [...new Set(tokenize(catalogQuery.value).filter(word => !ignored.has(word)))];
    const kind = catalogKind.value;
    const intent = clinicSearchIntent(catalogQuery.value);
    const grouped = (kind === 'all' && catalogRelated[intent]) || [];
    const results = catalogIndex.filter(entry => (kind === 'all' || entry.kind === kind) && !grouped.includes(entry.id)).map(entry => {
      let primaryHits = 0;
      let secondaryHits = 0;
      for (const word of terms) {
        const matches = token => token === word || (word.length >= 4 && token.startsWith(word));
        if (entry.primary.some(matches)) primaryHits++;
        else if (entry.secondary.some(matches)) secondaryHits++;
      }
      return {entry, primaryHits, score:primaryHits * 8 + secondaryHits, intent:entry.id === intent};
    }).filter(hit => !terms.length || hit.intent || hit.score > 0).sort((a,b) => Number(b.intent) - Number(a.intent) || b.score - a.score);
    byId('pe-catalog-more').hidden = results.length <= catalogLimit;
    setText('pe-catalog-status', `${results.length} ${results.length === 1 ? 'result' : 'results'}`);
    const list = byId('pe-catalog');
    const top = results[0];
    const query = catalogQuery.value.trim().toLowerCase();
    const best = Boolean(query && (top?.intent || top?.entry.title.toLowerCase().includes(query)));
    const paymentQuestion = terms.some(term => /^inject/.test(term)) && terms.some(term => /^(bill|reimburse)/.test(term));
    const weak = terms.length && kind === 'all' && !top?.intent && (paymentQuestion || !top?.primaryHits || (terms.length >= 4 && top.primaryHits < 2));
    const cards = results.slice(0, catalogLimit).map(({entry}, index) => {
      const article = element('article');
      const heading = element('h2');
      heading.append(catalogLink(entry.title,entry.id));
      const topicKey = entry.id.startsWith('explore-') && entry.id.slice('explore-'.length);
      const checkout = entry.id === 'explore-checkout-card';
      article.append(element('p', allGuideActions[topicKey] ? 'Clinic action guide' : entry.kind, 'pe-kicker'), heading,
        element('p', checkout ? 'Includes a four-field checkout card you can copy or print for a clinic discussion.' : entry.copy));
      if (grouped.length && entry.id === intent) {
        const related = element('details','','pe-catalog-related');
        related.append(element('summary','Related workflows and evidence'));
        for (const id of grouped) {
          const match = catalogIndex.find(item => item.id === id);
          if (match) related.append(catalogLink(match.title,id));
        }
        article.append(related);
      }
      if (best && index === 0) {
        article.className = 'catalog-best';
        article.prepend(element('h2', 'Best match', 'catalog-label'));
        if (checkout) {
          const open = catalogLink('Open blank card',entry.id);
          open.className = 'pe-cta';
          article.append(open);
        }
      }
      if (best && index === 1) article.prepend(element('h2', 'Related results · ' + (results.length - 1), 'catalog-label'));
      return article;
    });
    const fallback = !results.length || weak ? [catalogFallback(results,paymentQuestion)] : [];
    list.replaceChildren(...fallback,...cards);
  }

  function resetCatalog() {
    catalogLimit = 7;
    drawCatalog();
  }

  function mountEvidence() {
    const page = byId('resources');
    const existing = [...page.children];
    existing.splice(0, 2);
    const archive = disclose('Planning tools, protocol and other resources', existing);
    page.replaceChildren(...view('evidence').children, archive);
    catalogQuery = byId('pe-evidence-query');
    catalogKind = byId('pe-evidence-kind');
    catalogIndex = catalogEntries();
    const back = element('a', 'Back to results', 'pe-back');
    back.id = 'catalog-back';
    back.href = '#resources';
    back.hidden = true;
    back.setAttribute('data-library-history-back', '');
    main.prepend(back);
    byId('pe-catalog').addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      const entry = history.state?.phaseLibrary;
      if (!link || entry?.id !== 'resources') return;
      const catalog = {query:catalogQuery.value, kind:catalogKind.value, limit:catalogLimit, y:window.scrollY, result:link.hash};
      history.replaceState({...history.state, phaseLibrary:{...entry, catalog}}, '');
    });
    catalogQuery.addEventListener('input', resetCatalog);
    catalogKind.addEventListener('change', resetCatalog);
    byId('pe-catalog-more').addEventListener('click', () => {
      const start = catalogLimit;
      catalogLimit += 10;
      drawCatalog();
      byId('pe-catalog').querySelectorAll(':scope > article')[start]?.querySelector('a').focus();
    });
    resetCatalog();
  }

  function drawAll(key) {
    const [title, prompt, artifact] = phases[key];
    selected(byId('coach'), 'phase', key);
    setText('pe-all-title', title);
    setText('pe-all-prompt', prompt);
    setText('pe-all-artifact', artifact);
    setLink('pe-all-source', `all-${key}`);
  }

  function mountAll() {
    const page = byId('coach');
    page.querySelector(':scope > h2').remove();
    page.querySelector(':scope > .intro').remove();
    page.querySelector(':scope > .library-list').remove();
    page.prepend(...view('all').children);
    page.querySelector('.pe-all-panel').setAttribute('aria-live', 'polite');
    for (const button of page.querySelectorAll('[data-phase]')) {
      button.addEventListener('click', () => drawAll(button.dataset.phase));
    }
    drawAll('discover');
  }

  function mountPlot() {
    const board = byId('comparison-board');
    const labels = element('div', '', 'pe-ylabels');
    labels.append(element('span', 'Higher'), element('span', 'Context-dependent'));
    const plot = element('div', '', 'pe-plot');
    plot.id = 'pe-plot';
    plot.setAttribute('role', 'group');
    plot.setAttribute('aria-label', 'Plotted barriers and changes');
    const effort = element('div', '', 'pe-xlabels');
    effort.append(element('span', 'Less effort'), element('span', 'More effort'));
    board.classList.add('pe-chart');
    const effortCaption = element('div', 'Effort', 'pe-xtitle');
    effortCaption.id = 'matrix-effort-caption';
    board.replaceChildren(element('div', 'Potential impact', 'pe-ytitle'), labels, plot, effort, effortCaption);
    byId('matrix-selection').classList.add('pe-point-detail');
    const section = byId('compare');
    section.querySelector('.intro').textContent = 'Compare possible starting points for your clinic, then check how they fit locally.';
  }

  const plotLabels = {
    "Trusted referrals stall before a first visit": "Stalled referrals",
    "People miss the clinic’s usual outreach": "Missed outreach",
    "Confidentiality limits first contact": "Privacy at first contact",
    "Give referrals a named contact and booking route": "Named referral contact",
    "Train peers and connect outreach to clinics": "Peer outreach and linkage",
    "Offer private self-testing with a care handoff": "Private self-test and handoff",
    "Patients cannot get a workable return visit": "Unworkable return visit",
    "Records and outreach miss people out of care": "Gaps in outreach records",
    "One return visit fails to become ongoing care": "Interrupted return to care",
    "Make personal contact between visits": "Personal follow-up",
    "Reconcile the outreach list with partners": "Reconciled outreach list",
    "Offer a patient-chosen supporter": "Patient-chosen supporter",
    "People who want PrEP get no offer or prescriber": "No PrEP offer or prescriber",
    "The referral requires a separate trip": "Extra referral trip",
    "Offer a brief PrEP discussion and book the next step": "PrEP discussion and booking",
    "Arrange labs and prescribing in one visit": "Single-visit labs and prescribing",
    "Partner with peers to introduce the prescriber": "Peer introduction",
    "Unexpected costs or pharmacy delays block pickup": "Cost or pickup delay",
    "Stigma or privacy shapes willingness to start": "Stigma or privacy",
    "Daily pills or travel make use hard": "Daily pills or travel",
    "Assign a navigator to confirm first pickup": "First-pickup navigator",
    "Partner on culturally tailored peer support": "Tailored peer support",
    "Offer two-way support for people using oral PrEP": "Two-way oral PrEP support",
    "Lab, refill and visit dates fall out of sync": "Conflicting appointment dates",
    "A change in coverage interrupts the next prescription": "Coverage change",
    "People who pause cannot find a simple route back": "Unclear restart route",
    "Book the lab and follow-up together": "Coordinated lab and visit",
    "Offer a direct restart appointment": "Direct restart booking",
    "Add staffed two-way PrEP follow-up": "Staffed two-way follow-up",
    "ART supply is interrupted": "Interrupted ART supply",
    "Daily treatment is hard to sustain": "Daily treatment barriers",
    "Labs or results lack a follow-up owner": "Unassigned lab follow-up",
    "Close the loop on labs and detectable results": "Lab follow-through",
    "Offer rapid ART with an ongoing supply plan": "Rapid ART and supply plan",
    "Match ongoing help to the specific obstacle": "Targeted ongoing help",
    "Patients can be overheard during vitals": "Privacy during vitals",
    "Patients feel steered toward a decision": "Pressure to decide",
    "Disrespect appears at several touchpoints": "Repeated disrespect",
    "Move sensitive questions to a private setting": "Private vitals",
    "Coach staff to ask, listen and offer choices": "Shared decision-making",
    "Work across the facility on recurring stigma": "Facility-wide stigma work"
  };

  function drawPlot(entries, onSelect) {
    const plot = byId('pe-plot');
    const cells = new Map();
    for (const impact of ['higher','depends']) {
      for (const effort of ['less','more']) cells.set(impact + effort, element('div', '', 'plot-cell'));
    }
    for (const [index, entry] of entries.entries()) {
      const [title, impact, effort] = entry;
      const button = element('button', plotLabels[title] || title, 'plot-point');
      button.type = 'button';
      button.dataset.entry = index;
      button.setAttribute('aria-controls','matrix-selection');
      button.setAttribute('aria-label', title + '. ' + (impact === 'higher' ? 'Higher potential impact' : 'Context-dependent impact') + ', ' + effort + ' effort.');
      button.addEventListener('click', () => onSelect(entry, index, true));
      cells.get(impact + effort).append(button);
    }
    plot.replaceChildren(...cells.values());
  }

  function mountIcons() {
    const xmlns = 'http://www.w3.org/2000/svg';
    for (const icon of document.querySelectorAll('[data-lucide]')) {
      const svg = document.createElementNS(xmlns, 'svg');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      const use = document.createElementNS(xmlns, 'use');
      use.setAttribute('href', `./assets/journey-icons.svg#${icon.dataset.lucide}`);
      svg.append(use);
      icon.replaceWith(svg);
    }
  }

  mountShell();
  mountJourney();
  const detail = mountDetails();
  mountEvidence();
  mountHome();
  mountAll();
  mountPlot();
  huddlePaths.mount();
  mountIcons();
  byId('phase-design').remove();

  return {
    frictions: {patient: visitFrictions, clinic: clinicFrictions},
    drawPlot,
    restoreCatalogPosition(saved) {
      const target = [...byId('pe-catalog').querySelectorAll('a')].find(a => a.hash === saved.result);
      const related = target?.closest('.pe-catalog-related');
      if (related) related.open = true;
      target?.focus({preventScroll:true});
      window.scrollTo(0, saved.y);
    },
    beforeRoute(section, destination, entry) {
      const back = byId('catalog-back');
      back.hidden = entry.origin !== 'resources' || section.id === 'resources';
      back.textContent = catalogQuery.value ? 'Back to results for “' + catalogQuery.value + '”' : 'Back to library results';
      if (section.id === 'resources' && entry.catalog) {
        catalogQuery.value = entry.catalog.query;
        catalogKind.value = entry.catalog.kind;
        catalogLimit = entry.catalog.limit;
        drawCatalog();
      }
      if (section.id === 'care-journey') drawJourney(destination);
      if (section === detail) {
        drawClinicDetail(destination.id);
        huddlePaths.provider(destination.id);
      }
      if (section.id === 'huddle-guides') huddlePaths.render(destination.id);
    },
  };
})();

