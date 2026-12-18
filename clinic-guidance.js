// Join the same public records used by the detailed journey and the original ALL guides.
function clinicGuidance(legacy, frictions, existingGuides, librarySources) {
  const refs = Object.values(librarySources);
  const stages = legacy.moments;
  const raw = Object.fromEntries(
    Object.keys(frictions.patient).map((key, stage) => {
      const patient = frictions.patient[key],
        clinic = frictions.clinic[key];
      return [
        key,
        [...patient, ...clinic].map(([description, group], index) => {
          const id = key + index;
          return {
            ...legacy.problems[id],
            key: id,
            description,
            group,
            stage,
            patient: index < patient.length,
            guide: "#explore-" + group,
          };
        }),
      ];
    }),
  );
  const all = Object.values(raw).flat();
  const get = (id) => all.find((r) => r.key === id);
  const guides = Object.fromEntries(
    existingGuides.map((g) => [
      g.key,
      {
        ...g,
        refs: g.refs.map(
          ([t, url]) =>
            librarySources[url] || [t, url.startsWith("#") ? "PHASE guide" : "Related reading", "", url],
        ),
      },
    ]),
  );

  const steps = ["Find care", "Check in", "Intake", "Decide", "Check out", "Between visits", "Return"];
  const journeyIcons = ["pin", "door", "form", "talk", "calendar", "phone", "return"];
  const names = ["All outcomes", "Facility reach", "HIV care retention", "PrEP prescribing"];
  const tagline = [
    "",
    "Can someone who wants care get to a visit here?",
    "Can people return for HIV care on terms that work for them?",
    "Can someone who wants PrEP get a timely prescribing decision?",
  ];
  const ends = [
    "",
    "Count distinct people in the study’s HHI MSM group who had a visit at this facility in the last 12 months. Each person counts once.",
    legacy.outcome,
    "Among HHI MSM without HIV who had a medical visit here in the last 12 months, what proportion have a PrEP prescription recorded in that period? A pickup or first dose is a different event.",
  ];
  const terms =
    "HHI MSM is the study’s term for the group of men who have sex with men with the highest HIV incidence in each participating community.";
  const topics = ["", "reach", "ret", "rx"];
  const evidence = [
    [
      "New Orleans · First PrEP visit",
      "Observational study · 220 referrals",
      "81% attended after an in-person introduction, 36% after an electronic message and 27% after a contact card. The groups may have differed before referral. This study tracked visits to a PrEP clinic. It cannot predict the effect on annual facility reach.",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8563460/",
    ],
    [
      "PS-PrEP · Early visits",
      "Randomized pilot · Chicago",
      "Among Black MSM and Black transgender women, the group offered planning and follow-up had more documented early PrEP visits. The intervention involved several steps. A single callback was not evaluated on its own.",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC8103968/",
    ],
    ...legacy.sources.map((a, i) => [...a, legacy.src[i]]),
    [
      "PrEP-OI · Coordinators and tracking",
      "Stepped-wedge trial · 10 San Francisco clinics",
      "Clinics used coordinators and a tracking system. Monthly PrEP prescriptions for starts and restarts rose from 1.85 to 2.44 per clinic. The trial cannot isolate who owned a request or predict a change in the annual HPTN 096 proportion.",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC9529898/",
    ],
    [
      "PrEPTECH · Access at a distance",
      "Randomized trial · Florida and California",
      "The intervention combined remote access, testing and medication support. More people reported receiving a prescription by 180 days. This differs from a facility record covering all eligible visits in a year.",
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC10927298/",
    ],
    [
      "Enhanced personal contact · How it worked",
      "CDC intervention summary",
      "A staff member met with patients and followed up between visits, before appointments and after missed visits. The four retention questions reflect this package. Adapt contact timing and channel with the patient.",
      "https://stacks.cdc.gov/view/cdc/149355/cdc_149355_DS1.pdf",
    ],
    [
      "CDC · Clinical guidance for PrEP",
      "Practice guidance",
      "The guidance supports routinely informing sexually active patients without HIV about PrEP. That principle informs a private invitation. A higher prescription rate alone cannot tell us whether people felt free to decide.",
      "https://www.cdc.gov/hivnexus/hcp/prep/index.html",
    ],
    [
      "HPTN 096 · Study protocol",
      "Facility endpoints · Table 5",
      "The study defines who is included and what counts over 12 months. Keep small tests of a clinic process separate from facility reporting.",
      legacy.src[3],
    ],
  ];
  const citations = [[], [0, 1], [4, 7, 2, 3], [5, 6, 8]],
    special = ["returning3", "book4", "consult8"];
  const features = {
    returning3: {
      t: "Can I see the same clinician again?",
      l: 2,
      desc: "When booking a return visit, a patient asks for a clinician they’ve seen before.",
      need: "To see someone they trust, or to feel known without telling their story all over again.",
      ask: "What matters most to you about seeing them again?",
      prompt: "Both reasons may fit, or neither. People can state a preference without explaining why.",
      why: [
        [
          "Some people in HIV care valued continuity because they didn’t have to retell their history.",
          "Review of 23 studies",
          2,
        ],
        [
          "Black sexual minority men living with HIV in Texas valued being heard without judgment.",
          "27 interviews",
          3,
        ],
      ],
      versions: legacy.branches.slice(0, 2).map((b, i) => ({
        ...b,
        title: i ? "Carry the story forward" : "Offer a choice of clinician",
        unit: i ? "requested handoffs" : "requests for that clinician",
        tool: i
          ? "Agree what can be shared → confirm review → ask what had to be repeated."
          : "Compare the two dates → confirm the choice → check who was seen and how long it took.",
      })),
    },
    book4: {
      t: "I was referred, but nobody called.",
      l: 1,
      desc: "A partner sent a referral. The patient is still waiting and the clinic cannot confirm who received it.",
      need: "A person at the clinic who accepts the request and agrees on a private, workable way to respond.",
      ask: "After the referral, what did you expect to happen, and how would you like us to reach you?",
      prompt: "With permission, trace one referral together. A sent message tells only part of the story.",
      why: [
        [
          "In New Orleans, more people attended a PrEP visit after a personal introduction than after a message or a card.",
          "Referral study",
          0,
        ],
        [
          "A Chicago pilot with Black MSM and Black transgender women supports exploring planning and follow-up together.",
          "PS-PrEP",
          1,
        ],
      ],
      versions: [
        {
          heading: "No one received the referral",
          title: "Name a receiving scheduler",
          owner: "Referral coordinator",
          act: "With permission, introduce the patient to a scheduler. Agree who will confirm receipt and who covers absences.",
          check: "Did you know who would help you book and when?",
          short: "Of wanted referrals, how many did a scheduler accept in the agreed time?",
          measure:
            "Of wanted referrals sent, count those acknowledged on time. Report booked, attended here, care elsewhere and unknown separately.",
          watch: "Check whether anyone waited longer or received unwanted contact.",
          unit: "wanted referrals",
          tool: "Confirm permission → name the receiver and backup → set a reply time → verify attendance.",
        },
        {
          heading: "The callback did not work",
          title: "Agree on a safe callback",
          owner: "Scheduler",
          act: "Offer a private callback window, an in-person booking or another route the patient prefers. Confirm which messages are safe.",
          check: "Could you get a response in the way you wanted?",
          short: "Of agreed callbacks, how many reached the person in the chosen window?",
          measure:
            "Count successful contacts within the agreed window out of all wanted callbacks. Track appointment offers and attendance separately.",
          watch: "Count unwanted messages and missed windows. Respect a decision to pause.",
          unit: "agreed callbacks",
          tool: "Agree how to reply → check the time → confirm connection → offer a booking.",
        },
      ],
    },
    consult8: {
      t: "I asked about PrEP. Who follows up?",
      l: 3,
      desc: "A patient wants to discuss starting PrEP. Primary care and specialty staff each expect the other team to respond.",
      need: "A clear clinical contact and a next step the patient can take without having to coordinate two teams.",
      ask: "Where did the request stop, and what did you expect to hear next?",
      prompt: "Check whether the person still wants to proceed and how they want to hear back.",
      why: [
        [
          "In San Francisco, clinics using coordinators and a tracking system recorded more prescriptions for starts and restarts.",
          "PrEP-OI trial",
          5,
        ],
        [
          "Remote access with testing and medication support also helped people get prescriptions in a trial that included Florida.",
          "PrEPTECH trial",
          6,
        ],
      ],
      versions: [
        {
          heading: "No clinician has accepted it",
          title: "Connect to a prescribing team",
          owner: "Referral coordinator",
          act: "Offer an introduction to a named clinician or team. Confirm who accepted the request and agree on the next contact.",
          check: "Do you know who will discuss PrEP with you and when?",
          short: "Of wanted introductions, how many were accepted by a clinician?",
          measure:
            "Count requests accepted by a named clinical team out of those wanting an introduction. Track time to a decision separately.",
          watch: "Review extra travel, unwanted contact and cases sent back between teams.",
          unit: "wanted introductions",
          tool: "Confirm interest → introduce the team → agree when to respond → check acceptance.",
        },
        {
          heading: "The request is still pending",
          title: "Review open PrEP requests",
          owner: "Prescribing team lead",
          act: "Twice a week, review open requests with a coordinator. Give each next action an owner and a due date in the approved clinic system.",
          check: "Did you hear back when you expected, and did the plan fit your choice?",
          short: "How many open requests have a named owner and a date for the next action?",
          measure:
            "Of requests open at the start of review, count those with an owner and next date. Separate prescriptions, other clinical plans, choices to wait and unknowns.",
          watch: "Watch for pressure to start and for tasks that stay open without a clinical decision.",
          unit: "open requests",
          tool: "Check request → assign the next action → set a due date → confirm the decision.",
        },
      ],
    },
  };
  const optionsFor = (id) => {
    const e = get(id),
      a = features[id],
      g = guides[e?.group];
    if (a) return a;
    const need = e.need;
    const v = g.options.map((o, i) => ({
      title: g.title + " · " + o.fit,
      heading: o.fit,
      owner: o.owner,
      act: o.action,
      check: g.question,
      short: o.measure,
      measure: o.measure,
      watch:
        g.signal ||
        "Check for extra wait, unwanted contact or a choice the person did not feel free to decline.",
      tool: g.observe,
      unit: "relevant cases",
    }));
    return {
      t: e.title,
      l: e.primary,
      desc: e.description.replace(/[.]?$/, "."),
      need,
      ask: e.ask,
      prompt: "Use the person’s own account to decide which change fits.",
      versions: v,
      why: [],
      related: g.refs,
      basis: g.basis,
      observation: g.observe,
    };
  };
  const checkNames = [
    [],
    ["Offer a private route", "Accept the handoff", "Make a workable plan", "Confirm attendance"],
    legacy.retention.map((r) => r.when),
    ["Offer a conversation", "Connect to a prescriber", "Coordinate the visit", "Review open requests"],
  ];
  const checkRoutes = [
    [],
    ["intro", "book4", "book2", "track"],
    ["contact", "halfway", "reminder", "miss"],
    ["invite", "consult8", "trips", "consult8"],
  ];
  const qsets = [
    [],
    legacy.check.slice(0, 4),
    legacy.retention.map((n, i) => [
      n.ask,
      [
        "Look for an agreed contact the patient can name.",
        "Compare due check-ins with those agreed and attempted.",
        "Check both agreed reminders and a way to rebook.",
        "Check the first attempt, the response and what was offered.",
      ][i],
    ]),
    legacy.check.slice(4),
  ];
  const practical = {
    intro: [
      1,
      0,
      "A community partner offers a referral in a public space. People cannot ask for a visit discreetly.",
      "Control over how to ask for a first visit.",
      "How would you like to arrange a visit from here?",
      "Community liaison",
      "With Black MSM community partners, rehearse a private way to request a visit, including a route without a smartphone.",
      "Could you ask for help without being overheard?",
      "Of people who wanted a referral, how many could choose a private route?",
      "Watch for unwanted disclosure or missing offline options.",
    ],
    track: [
      1,
      3,
      "The team knows a visit was booked but cannot say whether it happened.",
      "A way to reconnect if the appointment fell through.",
      "What happened after booking, and is there anything you want help with now?",
      "Referral coordinator",
      "Review accepted referrals weekly. Check attendance in the approved system and offer help through an agreed channel.",
      "Did you get the care you wanted, here or elsewhere?",
      "Of accepted referrals with 30 days of follow-up, count attendance here, elsewhere, declined, pending and unknown.",
      "Do not assume that a missing record means a missed visit.",
    ],
    invite: [
      3,
      0,
      "Only people who ask directly hear about PrEP.",
      "A private invitation without having to justify interest.",
      "Would it be useful to hear about PrEP today or another time?",
      "Clinical lead",
      "Rehearse a routine private offer with a patient partner, including an easy way to decline.",
      "Did you feel free to say no or ask for more time?",
      "Of relevant visits reviewed, how many included a private offer? Record declined discussions separately.",
      "Check for pressure or conversations held in public.",
    ],
    trips: [
      3,
      2,
      "A person wants a PrEP assessment, but the clinic and lab offer different days.",
      "A way to complete required steps without avoidable travel.",
      "Which parts of the visit would be difficult to come back for?",
      "Scheduling lead",
      "Pair available clinician and lab times when appropriate. Confirm the next step if the same day is unavailable.",
      "Did you need a trip that we could have prevented?",
      "Of assessments requiring testing, how many included an avoidable additional trip?",
      "Do not bypass required assessments. Check delays for people who cannot travel or connect online.",
    ],
  };
  for (const [k, [l, i, desc, need, ask, owner, act, check, measure, watch]] of Object.entries(practical)) {
    features[k] = {
      t: checkNames[l][i],
      l,
      desc,
      need,
      ask,
      prompt: qsets[l][i][1],
      why: [],
      versions: [
        {
          heading: checkNames[l][i],
          title: checkNames[l][i],
          owner,
          act,
          check,
          measure,
          short: measure,
          watch,
          tool: qsets[l][i][1],
          unit: "relevant cases",
        },
      ],
    };
  }
  legacy.retention.forEach((o, i) => {
    const key = checkRoutes[2][i];
    features[key] = {
      t: o.title,
      l: 2,
      desc: [
        "A patient leaves without knowing who can help between visits.",
        "A schedule changes between visits. The team finds out after the appointment is missed.",
        "The reminder arrives too late to change the visit.",
        "The clinic sees a missed visit. The next step is unclear.",
      ][i],
      need: o.voice,
      ask: o.check,
      prompt: "Agree on whether, when and how to get in touch safely.",
      why: [],
      versions: [
        {
          heading: o.title,
          title: o.title,
          owner: o.who,
          act: o.action,
          check: o.check,
          short: o.metric,
          measure: o.metric,
          watch: o.guard,
          tool: qsets[2][i][1],
          unit: "relevant cases",
        },
      ],
    };
  });
  const unknown = {
    ...legacy.branches[2],
    title: "Check the need first",
    unit: "relevant cases",
    tool: "Invite a patient partner to review the question. Keep the huddle free of personal details.",
  };
  const stems = {
    ...legacy.aliases,
    book4:
      "referrals scheduler never called nobody called outreach handoff testing van link linkage lost referral no call back scheduler booking introduction discharge",
    consult8:
      "prep follow up prescription prescribing prescriber handoff referral delayed asked about prep who owns request primary specialty follow up waiting approval",
    follow0: "prep pharmacy pickup first fill rejection no navigator insurance",
    checkout2: "next steps card confusing summary checkout",
    returning0: "missed visit afraid judged no show welcome back",
    welcome4: "labs lab waiting blood draw slow queue left",
    follow4: "portal message no one called back phone no reply",
    welcome2: "privacy private heard overheard lobby front desk check-in check in waiting room reception",
  };
  const nice = (id) => (Object.hasOwn(features, id) && features[id].t) || get(id)?.title;
  const person = (id) => (special.includes(id) ? "“" + nice(id) + "”" : nice(id));
  const metric = (l) =>
    ends[l] || "Check the relevant outcome with the team before interpreting this local count.";

  return {
    legacy,
    refs,
    raw,
    all,
    get,
    stages,
    guides,
    steps,
    journeyIcons,
    names,
    tagline,
    terms,
    topics,
    evidence,
    citations,
    special,
    features,
    optionsFor,
    checkNames,
    checkRoutes,
    qsets,
    unknown,
    stems,
    nice,
    person,
    metric,
  };
}
