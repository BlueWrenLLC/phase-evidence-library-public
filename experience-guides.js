/* Patient accounts and provider workflow studies inform these local test ideas. */
const experienceGuides = [
  {
    "key": "dismissed-concern",
    "title": "When a patient’s concern is dismissed",
    "group": "Care experiences and team handoffs",
    "aliases": "pain disrespect racism homophobia side effects assumptions stigma rushed not listened to",
    "question": "What did you come hoping to get help with? What did we do about it?",
    "observe": "Follow one concern from rooming to the plan. Ask privately whether the plan addressed the patient’s priority and whether anything they wanted to raise went unheard.",
    "basis": "Young Black MSM described pain being interpreted through assumptions about sexuality. In a broader Black and Latine HIV-care sample, people described rushed encounters and side effects that received little attention.",
    "refs": [
      [
        "Young Black MSM on racism and homonegativity in care",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6571052/"
      ],
      [
        "Black and Latine patients on trust and follow-up in HIV care",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12402512/"
      ]
    ],
    "options": [
      {
        "fit": "The conversation shifts to sexual risk before the patient can explain",
        "action": "Open with the person’s reason for visiting. Reflect it back, explain why another question matters and return to the original concern before closing.",
        "owner": "Rooming lead and clinician",
        "measure": "Did the patient recognize their concern in the plan?"
      },
      {
        "fit": "A concern belongs with another service",
        "action": "With permission, agree who will take the next action and how the patient will hear back. Rehearse what happens when the receiving team declines.",
        "owner": "Clinician and referral coordinator",
        "measure": "Was a next action agreed for the concern the patient raised?"
      }
    ]
  },
  {
    "key": "private-arrival",
    "title": "Feeling exposed while waiting for care",
    "group": "Care experiences and team handoffs",
    "aliases": "waiting room recognized leaving before visit hallway overhead privacy",
    "question": "At what point might someone else guess why you are here? Would that change whether you stayed?",
    "observe": "Walk from the entrance through the waiting area with a patient partner. Notice signage, who can hear staff and how a patient is called, including when the lobby is full.",
    "basis": "Black gay and bisexual men in Jackson and Washington, DC described the social exposure of waiting for prevention services. One PrEP user also described hearing staff discuss his testing by name in a hallway.",
    "refs": [
      [
        "Black gay and bisexual men on waiting rooms in Jackson and Washington, DC",
        "https://www.mdpi.com/2075-4698/16/10/318"
      ],
      [
        "A Black PrEP user’s firsthand account of notes and hallway conversations",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10093874/"
      ]
    ],
    "options": [
      {
        "fit": "Being recognized makes it difficult to stay",
        "action": "Ask privately whether a discreet waiting or callback option would work. Rehearse it during a busy session and agree who finds the patient when it is time.",
        "owner": "Reception lead and patient partner",
        "measure": "Could the patient wait discreetly and still be seen?"
      },
      {
        "fit": "A handoff can be overheard",
        "action": "Move a fictional handoff out of earshot and agree what the receiving team actually needs to hear.",
        "owner": "Nurse and reception lead",
        "measure": "Could people in the queue hear a name paired with a reason for care?"
      }
    ]
  },
  {
    "key": "asking-with-purpose",
    "title": "Sensitive questions when someone came for practical help",
    "group": "Care experiences and team handoffs",
    "aliases": "transportation voucher food intrusive questions forms sexual history",
    "question": "What were you trying to get help with, and what did you have to tell us first?",
    "observe": "Rehearse a request for transportation help. Trace which questions staff ask, why each is needed now and whether the request reaches someone who can act.",
    "basis": "In interviews with Black MSM and staff, a provider described the humiliation of sexual and substance-use questions during requests for food or transport.",
    "refs": [
      [
        "Daniels et al. · interviews with Black MSM living with HIV and providers",
        "https://journals.sagepub.com/doi/full/10.1089/apc.2022.0102"
      ]
    ],
    "options": [
      {
        "fit": "A standard form takes over the conversation",
        "action": "Start with the request. Explain the purpose of any necessary sensitive question and offer privacy and a choice about optional questions.",
        "owner": "Intake lead and navigator",
        "measure": "Can the person reach practical support after declining an optional question?"
      }
    ]
  },
  {
    "key": "patient-facing-words",
    "title": "When handoff language or a visit summary feels judgmental",
    "group": "Care experiences and team handoffs",
    "aliases": "admits high risk homosexual behavior stigma stigmatizing phrases notes portal printout wording",
    "question": "What words in the conversation or visit summary would you want the team to explain or change?",
    "observe": "With a patient partner, read a fictional handoff aloud and follow it into the patient’s printed summary and portal. Identify which words staff wrote and which the system supplied.",
    "basis": "A provider focus group used the verb “admits” for disclosing a male partner. In one first-person PrEP account, “high risk homosexual behavior” appeared in after-visit summaries. These are examples of wording to examine locally.",
    "refs": [
      [
        "Black MSM and providers on sexual-health communication",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10040304/"
      ],
      [
        "A Black PrEP user’s firsthand account of notes and hallway conversations",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10093874/"
      ]
    ],
    "options": [
      {
        "fit": "A handoff makes disclosure sound like wrongdoing",
        "action": "When the information matters, try neutral wording such as “He told me his partner is a man.” Ask how it sounds to the patient partner.",
        "owner": "Clinician and rooming lead",
        "measure": "Does the handoff convey the relevant information in language the patient recognizes?"
      },
      {
        "fit": "A label appears automatically on the printout",
        "action": "Trace the display text to its template or coding source. Ask the authorized records team what patient-facing wording can be changed while preserving accurate documentation.",
        "owner": "Records lead and checkout team",
        "measure": "What appears in the next fictional summary and portal view?"
      }
    ]
  },
  {
    "key": "result-conversation",
    "title": "Giving a result with time to respond",
    "group": "Care experiences and team handoffs",
    "aliases": "diagnosis phone have a good day news result empathy pause",
    "question": "When you heard the result, did you have a chance to ask what it meant or choose who would contact you next?",
    "observe": "Rehearse the end of a fictional result call. Notice who speaks after the news, how the caller checks for privacy and what happens if the person needs time.",
    "basis": "In an eight-site study one participant recalled a clinician ending a call about his HIV diagnosis with “have a good day.” The account highlights the timing and abrupt ending as well as the words.",
    "refs": [
      [
        "Daniels et al. · interviews with Black MSM living with HIV and providers",
        "https://journals.sagepub.com/doi/full/10.1089/apc.2022.0102"
      ]
    ],
    "options": [
      {
        "fit": "The script ends after delivering the information",
        "action": "Pause. Ask what the person would like to ask now and whether they want someone to contact them later. Agree on a safe way and time.",
        "owner": "Result caller and linkage navigator",
        "measure": "Could the person ask a question and identify the next contact they chose?"
      }
    ]
  },
  {
    "key": "kept-promises",
    "title": "Following through on a promised call",
    "group": "Care experiences and team handoffs",
    "aliases": "trust promise results callback backup queue understaffed",
    "question": "What did we promise, when did you expect to hear from us, and who ended up chasing the answer?",
    "observe": "Trace a promised callback across a shift change. Compare the clinic’s recorded action with what the patient actually received through the agreed channel.",
    "basis": "Black and Latine interviewees described how an unkept promise about lab results damaged trust. US workflow research also describes interrupted handoffs and the loss of know-how when staff leave.",
    "refs": [
      [
        "Black and Latine patients on trust and follow-up in HIV care",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12402512/"
      ],
      [
        "Team workflows in six US HIV service jurisdictions",
        "https://onlinelibrary.wiley.com/doi/10.1002/jia2.70158"
      ]
    ],
    "options": [
      {
        "fit": "Only the usual staff member knows the next step",
        "action": "At handoff, assign an owner, a due time and a backup for one pending promise. Use the team’s existing authorized task list.",
        "owner": "Shift lead",
        "measure": "Did the patient receive the agreed response within the promised window?"
      },
      {
        "fit": "The deadline has already passed",
        "action": "Acknowledge the missed commitment, address the original question and ask what follow-up the patient wants.",
        "owner": "Assigned team member",
        "measure": "Did the patient get the answer without another request?"
      }
    ]
  },
  {
    "key": "welcome-back",
    "title": "Returning after disrespect or a missed visit",
    "group": "Care experiences and team handoffs",
    "aliases": "avoid clinic scolded reprimand late bus paperwork documents change doctor switch clinician repair",
    "question": "What happened the first time you tried to come back? Was there anyone you wanted to see or avoid?",
    "observe": "Rehearse a return after a late bus, a missing document and a request to see another clinician. Trace what reception can offer today and who owns the next appointment.",
    "basis": "Black and Latino MSM described anticipating a scolding after missed visits. Texas interviewees described seeking other providers after unsupportive encounters. A separate US study identified rigid schedules and eligibility paperwork as clinic barriers.",
    "refs": [
      [
        "Black and Latino MSM on returning to HIV care",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC11002881/"
      ],
      [
        "Supportive providers in Texas · interviews with Black sexual minority men",
        "#source-B20"
      ],
      [
        "Patients, staff and community advisors on clinic barriers to re-engagement",
        "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0304493"
      ]
    ],
    "options": [
      {
        "fit": "The patient expects blame or asks for another clinician",
        "action": "Welcome them back, offer a private way to choose a different clinician where available, and agree who will arrange continuity. Offer the existing route to report harm if wanted.",
        "owner": "Scheduler and patient experience lead",
        "measure": "Could the patient keep a workable care appointment while seeking a change?"
      },
      {
        "fit": "A document or late arrival stops rebooking",
        "action": "Have scheduling and eligibility staff rehearse an available same-day or next-slot option and identify who can help complete required documents.",
        "owner": "Scheduling and eligibility leads",
        "measure": "Among attempted returns, who left with an appointment they could use?"
      }
    ]
  },
  {
    "key": "receiving-team",
    "title": "When a referral or discharge plan has no receiving team",
    "group": "Care experiences and team handoffs",
    "aliases": "hospital discharge handoff duplicated intake referral tracking paperwork fax turnover",
    "question": "Who knew the patient wanted the referral, and when did the receiving team accept responsibility?",
    "observe": "Trace a recent referral with both teams, from the patient’s permission through receipt, booking and the patient’s experience. Find the point at which each team thought the other was responsible.",
    "basis": "Interviews about disengagement identified under-resourced hospital-to-clinic transitions and coordination work falling to patients. A six-jurisdiction workflow study described both the value and the workload of sharing tasks across roles.",
    "refs": [
      [
        "Patients, staff and community advisors on clinic barriers to re-engagement",
        "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0304493"
      ],
      [
        "Team workflows in six US HIV service jurisdictions",
        "https://onlinelibrary.wiley.com/doi/10.1002/jia2.70158"
      ]
    ],
    "options": [
      {
        "fit": "The referral leaves the clinic without confirmation",
        "action": "Test a named sender, receiving contact and fallback for one referral type. Confirm receipt using an approved channel.",
        "owner": "Referral coordinator and receiving scheduler",
        "measure": "How many wanted referrals were received, booked and attended? Check each separately."
      },
      {
        "fit": "Patients must repeat intake after a hospital stay",
        "action": "Ask what can be carried forward with permission. Agree who checks outstanding needs before discharge and who follows up if the visit is unbooked.",
        "owner": "Discharge planner and clinic navigator",
        "measure": "Did the patient have to reconstruct the handoff themselves?"
      }
    ]
  },
  {
    "key": "prescribing-handoff",
    "title": "When the clinic and pharmacy are waiting on each other",
    "group": "Care experiences and team handoffs",
    "aliases": "PrEP permission prior authorization rejection coverage pharmacist specialist prescribing workload",
    "question": "Who is able to resolve the obstacle between the patient’s decision and actually receiving medication?",
    "observe": "With permission, trace a first-fill problem from the consultation to the pharmacy response. Ask both sides who handles a rejection and how the patient gets an update.",
    "basis": "Early-adopting US PrEP providers described insurance barriers and different ways of sharing prescribing work. Midwestern pharmacy interviews identified uncertainty about pharmacists’ roles and operational barriers.",
    "refs": [
      [
        "Interviews with US providers who implemented PrEP",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC4909282/"
      ],
      [
        "Patients, pharmacists and social workers on US community pharmacy care",
        "https://pubmed.ncbi.nlm.nih.gov/34842829/"
      ]
    ],
    "options": [
      {
        "fit": "Primary care and a specialist each expect the other to act",
        "action": "Agree locally who can assess or prescribe, who can advise and who confirms that an accepted referral happened. Rehearse one request.",
        "owner": "Clinical lead and referral coordinator",
        "measure": "Was there an identified next clinician and did the patient reach them?"
      },
      {
        "fit": "A rejection loops between clinic and pharmacy",
        "action": "Test a named contact and backup on each side. Verify the barrier and agree who reports back using the patient’s chosen channel.",
        "owner": "Pharmacy liaison and benefits navigator",
        "measure": "Check time to a usable answer and whether the patient obtained the wanted supply."
      }
    ]
  },
  {
    "key": "handoff-capacity",
    "title": "When too many handoffs or too few staff delay the visit",
    "group": "Care experiences and team handoffs",
    "aliases": "duplicate intake workflow capacity staff shortage training turnover case manager left out workload documentation",
    "question": "Which team member finds out too late, and which step waits when the usual person is away?",
    "observe": "Map one busy session with reception, rooming and navigation staff. Mark every repeated question, every wait for a colleague and what work that colleague already had.",
    "basis": "In six US jurisdictions, staff described missed notifications in multi-person workflows and overload when several tasks fell to one person. Philadelphia pharmacy staff also reported workload and documentation demands. The available staffing mix matters when choosing a change.",
    "refs": [
      [
        "US qualitative comparison of HIV service workflows",
        "https://onlinelibrary.wiley.com/doi/10.1002/jia2.70158"
      ],
      [
        "Philadelphia pharmacist and public health interviews",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12593231/"
      ]
    ],
    "options": [
      {
        "fit": "The next person hears about the visit too late",
        "action": "Have the sender notify a named receiving role during one clinic block. Ask the receiver to confirm the next step through the existing authorized workflow.",
        "owner": "Rooming lead and navigator",
        "measure": "Did the navigator know in time to meet the patient? Track extra interruptions too."
      },
      {
        "fit": "One person holds all the tasks and local knowledge",
        "action": "Choose one recurring nonclinical task. Rehearse a handoff to a trained backup and check what other work that person would have to defer.",
        "owner": "Operations lead and staff doing the work",
        "measure": "Compare unresolved tasks, patient wait and work displaced on the backup shift."
      }
    ]
  }
];
