/* Clinic adaptations of the reviewed patient-journey options. */
const journeyGuides = [
  {
    "key": "privacy-vitals",
    "title": "Privacy during intake or vitals",
    "group": "Access and trust",
    "observe": "Stand where the next patient waits. With patient partners, rehearse the ordinary offer and what happens when the room is occupied.",
    "options": [
      {
        "id": "offer-private-choice",
        "fit": "The offer itself draws attention",
        "owner": "Rooming team",
        "action": "Offer everyone a brief private portion of the visit as part of ordinary rooming, and let the patient choose when to use it.",
        "needs": "An agreed private portion of rooming",
        "measure": "Was privacy offered in ordinary rooming?"
      },
      {
        "id": "discreet-signal",
        "fit": "Someone wants discreet help reaching the room",
        "owner": "Reception and patient partners",
        "action": "Rehearse a neutral buzzer or accompanied handoff with patient partners during one busy block, with a way to ask for help discreetly.",
        "needs": "Time to rehearse a discreet signal",
        "measure": "Could the patient signal privately during a busy period?"
      },
      {
        "id": "move-sensitive-questions",
        "fit": "The conversation starts in public",
        "owner": "Registration lead",
        "action": "Move sensitive questions from the public counter to a defined private point. Give the receiving staff member ownership and agree what happens when no room is free.",
        "needs": "A private fallback and receiving staff member",
        "measure": "Did the request reach the private conversation?"
      }
    ],
    "signal": "Observe whether people had a workable choice when it was busy. Count offers, unavailable options and wait time.",
    "refs": [
      [
        "HIV stigma interventions in U.S. healthcare",
        "#source-R10"
      ],
      [
        "Journey evidence and local measures",
        "#privacy-vitals"
      ]
    ],
    "question": "Where would you feel comfortable answering these questions?"
  },
  {
    "key": "scope-1",
    "title": "Finding and booking a first visit",
    "group": "Access and trust",
    "observe": "Walk through one first call or online booking with a community partner. Mark the first question the clinic cannot answer before asking for personal details.",
    "options": [
      {
        "fit": "People cannot picture the visit",
        "owner": "Reception",
        "action": "Send a patient-approved one-screen ‘what to expect’ message with entrance, hours and a simple way to ask about cost before a visit.",
        "needs": "Accurate hours, entrance and cost contact",
        "measure": "Could a new visitor explain where to go and how to ask about cost?"
      },
      {
        "fit": "People want a private answer before booking",
        "owner": "First-contact navigator",
        "action": "Give a named first-contact person responsibility for answering questions privately and offering to book.",
        "needs": "A staffed private contact route",
        "measure": "Were private questions answered in time to book?"
      },
      {
        "fit": "People want a visit but the referral stalls",
        "owner": "Partner and scheduler",
        "action": "Let one community partner book directly from a small set of clinic slots and receive an agreed disposition when the person wants that handoff.",
        "needs": "Bookable slots and a partner agreement",
        "measure": "Of wanted partner referrals, how many became visits?"
      }
    ],
    "signal": "Record what interested people needed to book and how many attended.",
    "refs": [
      [
        "Southern CBO study of HIV prevention, care and treatment utilization (2022)",
        "#source-B4"
      ],
      [
        "Journey evidence and local measures",
        "#scope-1"
      ]
    ],
    "question": "Which step made it possible to book?"
  },
  {
    "key": "scope-2",
    "title": "Feeling respected at intake",
    "group": "Access and trust",
    "observe": "Invite a patient partner to trace a moment that made speaking up easier or harder. Follow a fictional privacy request across reception and rooming.",
    "options": [
      {
        "fit": "The patient wants control of the introduction",
        "owner": "Reception",
        "action": "Let the patient choose how they are addressed, then ask if they want to raise a concern in private.",
        "needs": "A private conversation and chosen-name field",
        "measure": "Did staff honor the chosen name and preference?"
      },
      {
        "fit": "Staff are unsure how to respond in the moment",
        "owner": "Team lead and patient partner",
        "action": "Have a Black MSM patient partner and a clinic team member co-design and rehearse a response to one recognizable moment of disrespect.",
        "needs": "Paid patient-partner time and a short rehearsal",
        "measure": "Did patient partners find the rehearsed response respectful?"
      },
      {
        "fit": "A concern was raised and nobody followed up",
        "owner": "Patient experience lead",
        "action": "Give anyone reporting harm a private path to choose the response they want. Assign an accountable person, an agreed follow-up and a route to review repeated failures.",
        "needs": "A confidential response route and lead",
        "measure": "Did the person receive the response they requested?"
      },
      {
        "fit": "A patient cannot check in or ask questions in their preferred language",
        "action": "Ask which language the person prefers and offer a qualified interpreter privately. Walk through a registration and a referral to see whether that preference reaches the next team.",
        "owner": "Registration lead and interpreter coordinator",
        "measure": "Was an interpreter available at the point the patient needed one?",
        "resource": [
          "Atlanta interviews with Latino MSM and providers about language barriers",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC10728373/"
        ]
      }
    ],
    "signal": "Ask privately whether people felt heard and whether any requested response arrived.",
    "refs": [
      [
        "What supportive HIV clinicians did (2024)",
        "#source-B20"
      ],
      [
        "Journey evidence and local measures",
        "#scope-2"
      ]
    ],
    "question": "When did you feel listened to or put on the spot?"
  },
  {
    "key": "coverage-changes",
    "title": "Keeping care available during a coverage change",
    "group": "Access and trust",
    "observe": "Trace one renewal from the notice to the next wanted visit or supply. Locate the first unanswered question and ask which communication was safe.",
    "options": [
      {
        "fit": "A deadline is easy to miss",
        "owner": "Benefits coordinator",
        "action": "With permission, offer a timely callback cue keyed to the next wanted refill or coverage decision, using wording the patient chooses.",
        "needs": "Consent and a verified due date",
        "measure": "Did the chosen cue reach the patient in time?"
      },
      {
        "fit": "The notice or eligibility process is confusing",
        "owner": "Benefits navigator",
        "action": "Have one benefits navigator review the notice and help the person connect to appropriate enrollment or assistance.",
        "needs": "Time to review a notice together",
        "measure": "Was the confusing notice understood and acted on where wanted?"
      },
      {
        "fit": "The pharmacy and clinic are waiting on each other",
        "owner": "Navigator and pharmacist",
        "action": "When someone asks for help, give the navigator and pharmacy a shared due date and close the loop before the visit or supply is at risk.",
        "needs": "Authorized pharmacy contact and follow-up time",
        "measure": "Was the next wanted supply available before a gap?"
      }
    ],
    "signal": "Track requested help resolved before the next planned visit or supply.",
    "refs": [
      [
        "Medicaid expansion and PrEP relative to need",
        "#source-B25"
      ],
      [
        "Journey evidence and local measures",
        "#coverage-changes"
      ]
    ],
    "question": "When does coverage end, when is the next refill, and which step would you like help with?"
  },
  {
    "key": "immigration-fear",
    "title": "Asking about care when immigration concerns matter",
    "group": "Access and trust",
    "observe": "Walk the first contact with a trusted language partner. Find where a person is asked for information before knowing why, who sees it or whom to ask.",
    "options": [
      {
        "fit": "The first instructions are unclear",
        "owner": "Intake lead and interpreter",
        "action": "Make a short, translated explanation of what the clinic asks for at first contact and why. Have the privacy lead and community partners check the wording against actual practice.",
        "needs": "Reviewed wording and language access",
        "measure": "Can a patient partner explain what information is requested and why?"
      },
      {
        "fit": "The person wants to ask questions privately first",
        "owner": "Trusted navigator",
        "action": "Offer a private call with a trusted, language-appropriate navigator, with an introduction to a qualified community or legal partner if requested.",
        "needs": "A trusted interpreter or navigator",
        "measure": "Could the person ask a question without unwanted disclosure?"
      },
      {
        "fit": "Staff give inconsistent assurances",
        "owner": "Clinic privacy lead",
        "action": "Ask the clinic’s privacy lead to review which information is needed at first contact and whether the process can support questions without unnecessary disclosure.",
        "needs": "Time to verify data collection and local practice",
        "measure": "Can staff give a verified answer or reach the privacy lead?"
      }
    ],
    "signal": "Use an approved way to ask whether the privacy question was answered.",
    "refs": [
      [
        "Mixed-methods study",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC11165931/"
      ],
      [
        "Journey evidence and local measures",
        "#immigration-fear"
      ]
    ],
    "question": "What would help someone get reliable information about privacy before deciding to visit?"
  },
  {
    "key": "scope-3",
    "title": "Fitting a visit around travel, work or cost",
    "group": "Access and trust",
    "observe": "Reconstruct the last trip with a patient partner. Compare the actual bus arrival time with the latest usable appointment. Mark time off work, repeat journeys and paperwork, then ask which burden mattered most.",
    "options": [
      {
        "fit": "The main constraint is unknown",
        "owner": "Scheduler",
        "action": "At booking, ask which timing, travel or cost constraint is hardest and make it easy to say that a proposed slot won’t work.",
        "needs": "One extra scheduling question",
        "measure": "Did the offered slot work for the patient’s stated constraint?"
      },
      {
        "fit": "Standard slots conflict with work or transport",
        "owner": "Scheduling lead",
        "action": "Test a small number of appointment slots around a locally observed work, caregiving or transit barrier.",
        "needs": "A small trial block and staffing coverage",
        "measure": "How many newly available slots led to attended visits?"
      },
      {
        "fit": "Several services require separate trips",
        "owner": "Care coordinator",
        "action": "Coordinate clinic, lab and benefits visits into one trip when feasible, or have one person arrange an available transport or nearer-site option.",
        "needs": "Access to the participating schedules",
        "measure": "How much travel or time off work did the change save?"
      }
    ],
    "signal": "Ask which burden changed and count visits completed when the requested help was delivered.",
    "refs": [
      [
        "Transportation, administrative burden, and COVID-19 (2025)",
        "#source-B6"
      ],
      [
        "Journey evidence and local measures",
        "#scope-3"
      ]
    ],
    "question": "What did it cost in time or money to attend?"
  },
  {
    "key": "scope-4",
    "title": "Reaching people outside the clinic",
    "group": "Access and trust",
    "observe": "Follow an invitation from a trusted venue to a completed visit. Ask where a person could opt in privately, decline or ask for another route.",
    "options": [
      {
        "fit": "People want a discreet way to follow up",
        "owner": "Outreach partner",
        "action": "Let a trusted partner offer a discreet booking card with one clear next action and a non-digital option.",
        "needs": "A trusted venue and booking contact",
        "measure": "How many people who wanted help used the booking contact?"
      },
      {
        "fit": "Trust or unanswered questions limit uptake",
        "owner": "Peer outreach lead",
        "action": "Train paid or otherwise supported peers to answer questions and offer a named, consented clinic handoff.",
        "needs": "Peer time, training and support",
        "measure": "Did people feel informed and free to decline?"
      },
      {
        "fit": "The location itself is hard to reach",
        "owner": "Outreach and receiving clinic",
        "action": "Test one pop-up or mobile session at a venue patients identify and arrange a way to book or receive appropriate follow-up before they leave.",
        "needs": "A private space and receiving clinic",
        "measure": "Which new patients reached the service and wanted follow-up?"
      }
    ],
    "signal": "Count invitations, accepted referrals and unique visits by route. Count tests and completed clinic visits separately.",
    "refs": [
      [
        "Safe Spaces 4 Sexual Health · online outreach plus mobile testing (2022)",
        "#source-I36"
      ],
      [
        "Journey evidence and local measures",
        "#scope-4"
      ]
    ],
    "question": "Where would you feel comfortable hearing about the service and asking for a visit?"
  },
  {
    "key": "scope-5",
    "title": "Choosing a private way to test",
    "group": "Getting tested and understanding results",
    "observe": "Walk through finding, receiving and using a test and obtaining help afterward. Ask where privacy or a clear next step breaks down.",
    "options": [
      {
        "fit": "Instructions or result support are unclear",
        "owner": "Testing counselor",
        "action": "Offer a first-time tester an optional rehearsal with a demonstration kit. Ask which step is unclear and agree on a private way to get help with a result.",
        "needs": "Accessible instructions and a contact for help",
        "measure": "Can a first-time tester describe how to get help?",
        "resource": [
          "Study of first-time self-testing",
          "#source-B11"
        ]
      },
      {
        "fit": "Collection or delivery would reveal a private choice",
        "owner": "Community partner",
        "action": "Try discreet pickup through a trusted partner or a patient-chosen testing location alongside private mail where appropriate.",
        "needs": "Private pickup or delivery capacity",
        "measure": "Did the patient receive the kit through their preferred route?"
      },
      {
        "fit": "The next service never receives the handoff",
        "owner": "Testing navigator",
        "action": "Offer a testing-to-care handoff that gives someone responsibility for requested help and a safe way to confirm follow-up.",
        "needs": "Named testing and linkage staff",
        "measure": "Did people who wanted help reach the receiving team?"
      },
      {
        "fit": "Fear of a positive result makes it hard to book a test",
        "action": "Offer a private conversation before booking. Ask what worries the person about finding out and what support they would want if they chose to test. Leave the timing with them.",
        "owner": "Testing navigator",
        "measure": "Could the person name a support option and choose whether to proceed?",
        "resource": [
          "North Carolina interviews with young Black MSM about HIV testing",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC8155091/"
        ]
      }
    ],
    "signal": "Count kits accepted, completions where known, and requested follow-up completed. eSTAMP supports testing uptake.",
    "refs": [
      [
        "Catania et al. Oral HIV self-testing performance (2020)",
        "#source-B11"
      ],
      [
        "Journey evidence and local measures",
        "#scope-5"
      ]
    ],
    "question": "Could you get the test and follow-up you wanted privately?"
  },
  {
    "key": "scope-6",
    "title": "Getting a clear next step after a test",
    "group": "Getting tested and understanding results",
    "observe": "Trace one pending result from testing to clinical review and safe communication. Check who has agreed to act if the usual person is away.",
    "options": [
      {
        "fit": "The person cannot say when they will hear back",
        "owner": "Testing staff",
        "action": "Before the person leaves, agree how and when they will hear from the clinic and ask them to explain the next step in their own words.",
        "needs": "Safe channel and agreed reply window",
        "measure": "Could the person name the contact and expected time?"
      },
      {
        "fit": "A receiving service has yet to accept the patient",
        "owner": "Linkage coordinator",
        "action": "Have the testing team offer a live introduction to a receiving clinician or navigator, with the person’s permission.",
        "needs": "A reachable receiving team",
        "measure": "Was the receiving appointment accepted and completed?"
      },
      {
        "fit": "Unresolved results disappear across shifts",
        "owner": "Clinical lead",
        "action": "Include unresolved results in an existing shift handoff with a named reviewer, a due action and the clinic’s established escalation pathway.",
        "needs": "A confidential open-results queue",
        "measure": "Does each pending result have an owner at handoff?"
      }
    ],
    "signal": "Count whether people understood the plan and whether follow-up was completed. Keep recent exposures on the urgent clinical route that follows current guidance.",
    "refs": [
      [
        "CDC HIV testing, PrEP and PEP guidance",
        "#source-G1"
      ],
      [
        "Journey evidence and local measures",
        "#scope-6"
      ]
    ],
    "question": "After the result, did you know who could help next?"
  },
  {
    "key": "scope-7",
    "title": "Connecting to prevention after testing",
    "group": "Getting tested and understanding results",
    "observe": "Follow one negative-result conversation. Separate an invitation offered, interest expressed, appointment accepted and visit attended.",
    "options": [
      {
        "fit": "Prevention interest is never invited",
        "owner": "Testing counselor",
        "action": "Use one neutral, permission-based prompt as part of the results conversation to ask whether prevention help is wanted now or later.",
        "needs": "A revised result conversation",
        "measure": "Did people feel able to ask for prevention support or leave it there?"
      },
      {
        "fit": "The person wants more time with a trusted peer",
        "owner": "Peer navigator",
        "action": "Offer an optional trained peer conversation when the person wants to talk through the decision first.",
        "needs": "Peer availability and a private space",
        "measure": "Did the patient get the conversation they wanted?"
      },
      {
        "fit": "People ask for a visit but cannot arrange it",
        "owner": "Receiving scheduler",
        "action": "For people who want care now, book the PrEP conversation during the visit and let the receiving team confirm it accepted the referral.",
        "needs": "Receiving appointment capacity",
        "measure": "Among people asking for a visit, how many attended?"
      }
    ],
    "signal": "Count accepted prevention offers and completed next steps. Record decisions to defer.",
    "refs": [
      [
        "Clement et al. The PrEP referral continuum in Durham (2019)",
        "#source-B12"
      ],
      [
        "Journey evidence and local measures",
        "#scope-7"
      ]
    ],
    "question": "Did the next step reflect what you wanted?"
  },
  {
    "key": "scope-8",
    "title": "Making room for a PrEP decision",
    "group": "Deciding whether to start PrEP",
    "observe": "Ask patients when they felt able to raise prevention questions and say no. Compare how offers happen across two entry points.",
    "options": [
      {
        "fit": "Patients feel steered or unheard",
        "owner": "Clinician",
        "action": "Ask permission to discuss prevention, name deciding later as a real choice and invite the person to start with their own question.",
        "needs": "Time for a permission-based conversation",
        "measure": "Did people feel free to decline or defer?"
      },
      {
        "fit": "Questions about trust or discretion need time",
        "owner": "Peer or counselor",
        "action": "Offer a counselor or peer who can talk through mistrust and concerns privately if the person wants a different discussion partner.",
        "needs": "Access to a trusted peer or counselor",
        "measure": "Ask whether the patient’s main concern was addressed."
      },
      {
        "fit": "The offer depends on which staff member is present",
        "owner": "Team lead",
        "action": "Make the prevention conversation consistently available. Review offer patterns with patient partners and use sample visits to detect where people are overlooked or feel pressured.",
        "needs": "An agreed offer script and a brief practice review",
        "measure": "Compare wanted conversations offered across entry points."
      },
      {
        "fit": "PrEP feels irrelevant, unfamiliar or hard to explain to a partner",
        "action": "Ask what the person has heard about PrEP, whether it fits their priorities and whether anyone else’s reaction matters to them. Offer to discuss side effects or a private follow-up if wanted.",
        "owner": "Clinician or peer navigator",
        "measure": "Did the person get an answer to their own question and the time they wanted to decide?",
        "resource": [
          "US systematic review of PrEP decision-making among Black MSM",
          "https://sti.bmj.com/content/sextrans/100/2/98.full.pdf"
        ]
      }
    ],
    "signal": "Ask whether the person could raise concerns and choose to accept, defer or decline.",
    "refs": [
      [
        "Freedom as Prevention · autonomy support in HPTN 073 (2022)",
        "#source-I62"
      ],
      [
        "Journey evidence and local measures",
        "#scope-8"
      ]
    ],
    "question": "Could you say no or ask to revisit this later?"
  },
  {
    "key": "scope-9",
    "title": "Getting the first PrEP fill",
    "group": "Deciding whether to start PrEP",
    "observe": "With permission, trace a wanted prescription to the chosen pharmacy. Ask whether it was available, affordable and still wanted. Keep an unknown pickup open.",
    "options": [
      {
        "id": "give-a-contact",
        "fit": "The patient did not know where to ask for help",
        "owner": "Prescriber",
        "action": "Give the person a discreet ‘if the pharmacy can’t fill it’ instruction in their chosen format with one number to call.",
        "needs": "A discreet card or chosen message",
        "measure": "Could the patient name the person to call?"
      },
      {
        "id": "resolve-barrier",
        "fit": "Nobody can resolve a price or approval problem",
        "owner": "Navigator",
        "action": "Assign one staff member to help resolve price, stock or coverage with the pharmacy and check whether the patient got the medication they wanted. Agree which questions they can resolve and who can act on the rest.",
        "needs": "Time for pharmacy checks and benefits work",
        "measure": "Among people asking for help, was the barrier resolved and pickup verified?"
      },
      {
        "id": "check-readiness",
        "fit": "The patient makes a wasted pharmacy trip",
        "owner": "Pharmacy liaison",
        "action": "Move pharmacy readiness upstream. Confirm a workable pharmacy and expected cost before the patient makes the trip, when feasible and with permission.",
        "needs": "A pharmacy contact before departure",
        "measure": "Count wasted trips and confirmed first pickups separately."
      }
    ],
    "signal": "Count pickups verified within an agreed period and identify unknowns.",
    "refs": [
      [
        "Goedel et al. Navigation for PrEP persistence (2022)",
        "#source-I3"
      ],
      [
        "Journey evidence and local measures",
        "#scope-9"
      ]
    ],
    "question": "What happened between receiving the prescription and deciding whether to start?"
  },
  {
    "key": "scope-10",
    "title": "Avoiding unnecessary trips before prescribing",
    "group": "Deciding whether to start PrEP",
    "observe": "Trace one interested patient from consultation to a prescribing decision. Record each separate journey and the dependency that caused it.",
    "options": [
      {
        "fit": "The sequence is unclear",
        "owner": "Navigator",
        "action": "Give the patient a single short plan that shows which steps can happen on the same day and whom to contact about an outstanding step.",
        "needs": "One shared visit plan",
        "measure": "Can the patient explain the next step and required trip?"
      },
      {
        "fit": "Clinic and lab appointments are poorly coordinated",
        "owner": "Scheduling lead",
        "action": "Put the appointment, lab work and preparation in one sequence with a named owner for pending work.",
        "needs": "Coordinated schedules and order readiness",
        "measure": "Count trips and days to a wanted prescriber visit."
      },
      {
        "fit": "People cannot reach the current prescribing site",
        "owner": "Clinical and partner leads",
        "action": "Explore a partner or pharmacist pathway that brings assessment closer to the point of testing. Start by walking one fictional referral through both services.",
        "needs": "Partner time to rehearse and agree responsibilities",
        "measure": "Can the receiving service accept and complete the fictional handoff?"
      }
    ],
    "signal": "Count trips required, time to a wanted prescription, and then first pickup as a separate signal.",
    "refs": [
      [
        "Mississippi pharmacist-led same-day PrEP program (2023)",
        "#source-B9"
      ],
      [
        "Journey evidence and local measures",
        "#scope-10"
      ]
    ],
    "question": "Which extra trip or wait disappeared?"
  },
  {
    "key": "scope-11",
    "title": "Choosing a PrEP option that fits daily life",
    "group": "Deciding whether to start PrEP",
    "observe": "Ask the patient what storing medication or attending repeat visits would mean in their week. Check the clinic can deliver the option they want.",
    "options": [
      {
        "fit": "The tradeoffs between options are unclear",
        "owner": "Prescriber",
        "action": "Use a side-by-side conversation aid showing what each clinically appropriate choice would mean in everyday life, including storage, travel and visit frequency.",
        "needs": "An up-to-date decision aid and clinical review",
        "measure": "Could the patient describe what their chosen option requires?"
      },
      {
        "fit": "Privacy or pickup is the immediate concern",
        "owner": "Pharmacist",
        "action": "Offer a pharmacist conversation about discreet pickup or practical barriers before the patient decides, if they want it.",
        "needs": "Private pharmacist time",
        "measure": "Did the agreed pickup plan meet the patient’s privacy preference?"
      },
      {
        "fit": "The clinic cannot reliably deliver the chosen option",
        "owner": "Service lead",
        "action": "Review actual injection appointment capacity, acquisition and coverage with the team and pilot a realistic delivery pathway for people choosing injections.",
        "needs": "Verified coverage, staffing and repeat slots",
        "measure": "Among people choosing the option, who could actually obtain it?"
      },
      {
        "fit": "Spoken explanations or printed PrEP information are inaccessible",
        "action": "Ask which communication format works. With a Deaf patient partner and the interpreter coordinator, trace how someone can obtain a private discussion in ASL and accessible information before choosing an option.",
        "owner": "Patient education lead and interpreter coordinator",
        "measure": "Could the patient ask questions and receive an answer in the format they chose?",
        "resource": [
          "US study of PrEP knowledge among Deaf gay, bisexual and queer men",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC6306671/"
        ]
      }
    ],
    "signal": "Count chosen options received and patient-reported barriers that remain.",
    "refs": [
      [
        "LeMasters et al. How Can We PrEP? (2021)",
        "#source-B3"
      ],
      [
        "Journey evidence and local measures",
        "#scope-11"
      ]
    ],
    "question": "Was the option you preferred actually available to you?"
  },
  {
    "key": "scope-12",
    "title": "Keeping PrEP refills, labs and visits in sync",
    "group": "Continuing or restarting PrEP",
    "observe": "With the patient, put the next lab, supply and appointment dates on one calendar. Ask which step could leave a gap even if every reminder arrives.",
    "options": [
      {
        "fit": "The person wants a cue and can use it privately",
        "owner": "Navigator",
        "action": "Give an optional reminder at the patient’s chosen time that names the next action and allows an easy reply or reschedule.",
        "needs": "An opt-in channel with a staffed reply",
        "measure": "Could a patient easily reply or rebook?"
      },
      {
        "fit": "Instructions conflict or are hard to remember",
        "owner": "Checkout team",
        "action": "Put the relevant lab, visit and supply dates together on one privacy-safe Next Steps Card and check it with teach-back.",
        "needs": "One patient-held plan and checkout time",
        "measure": "Can the patient explain their next visit, lab and refill dates?",
        "resource": [
          "Open the illustrative Next Steps Card",
          "#explore-checkout-card"
        ]
      },
      {
        "fit": "Dates create extra trips or a supply gap",
        "owner": "Scheduler and pharmacist",
        "action": "Schedule the necessary steps together where feasible and route an at-risk supply to a named clinic or pharmacy owner before it is due.",
        "needs": "Access to lab, scheduling and refill dates",
        "measure": "Count unwanted gaps and trips required for each renewal."
      }
    ],
    "signal": "Track wanted renewals on time, along with additional travel and time spent.",
    "refs": [
      [
        "PrEPmate · EPIC randomized trial (2019)",
        "#source-I23"
      ],
      [
        "Journey evidence and local measures",
        "#scope-12"
      ]
    ],
    "question": "What still makes the next refill hard?"
  },
  {
    "key": "scope-13",
    "title": "Pausing or returning to PrEP",
    "group": "Continuing or restarting PrEP",
    "observe": "Trace a fictional return after a chosen pause. Count calls and visits needed to reach reassessment. Ask separately whether contact is wanted during a pause.",
    "options": [
      {
        "fit": "The person wants to return on their own terms",
        "owner": "PrEP navigator",
        "action": "Offer a discreet, reusable way back that the person can keep when they pause, with follow-up only if they choose it.",
        "needs": "A safe way to retain the return contact",
        "measure": "Could the person use the return route without unwanted contact?"
      },
      {
        "fit": "Someone ready to restart faces a new intake queue",
        "owner": "Scheduler and prescriber",
        "action": "Give people requesting restart a direct clinical reassessment route and reuse stable information where feasible.",
        "needs": "Reassessment slots and scheduling access",
        "measure": "Track time from request to completed reassessment."
      },
      {
        "fit": "Coverage or pharmacy access changed during the pause",
        "owner": "Benefits navigator",
        "action": "Offer one navigator to help someone whose pharmacy, coverage or appointment needs changed during the pause.",
        "needs": "Navigation time and pharmacy or benefits contact",
        "measure": "Was the access problem resolved for someone wanting to restart?"
      }
    ],
    "signal": "Track time to reassessment among people asking to restart. Record whether the delay was a patient choice or an unwanted obstacle.",
    "refs": [
      [
        "Serota et al. Atlanta PrEP uptake and discontinuation cohort (2020)",
        "#source-B7"
      ],
      [
        "Journey evidence and local measures",
        "#scope-13"
      ]
    ],
    "question": "Was the gap your choice, and could you return when ready?"
  },
  {
    "key": "scope-14",
    "title": "Keeping prevention accessible during interruptions",
    "group": "Continuing or restarting PrEP",
    "observe": "Ask privately which issue the person wants help with now. Follow one requested connection to a receiving person and check whether help arrived.",
    "options": [
      {
        "fit": "Sensitive barriers remain unspoken",
        "owner": "Care team",
        "action": "Give people a private way to name one practical obstacle they want help with, including an easy option to skip the question.",
        "needs": "A private invitation the patient may skip",
        "measure": "Did the person feel able to name a need or skip the question?"
      },
      {
        "fit": "A patient wants help from someone they trust",
        "owner": "Peer navigator",
        "action": "Offer a warm introduction to a peer, counselor or benefits worker depending on the obstacle the patient names.",
        "needs": "A receiving person available for introductions",
        "measure": "Was the introduction accepted and the requested help received?"
      },
      {
        "fit": "A list of services rarely produces a connection",
        "owner": "Partner liaison",
        "action": "Agree one receiving route with a partner that can deliver the service, including what happens when it has no capacity and who verifies receipt.",
        "needs": "A partner agreement and follow-up capacity",
        "measure": "Track waiting, unavailable services and received support separately."
      }
    ],
    "signal": "Ask whether the help was received and whether it made the intended prevention plan easier.",
    "refs": [
      [
        "HPTN 073 implementation of client-centered care coordination",
        "#source-I21"
      ],
      [
        "Journey evidence and local measures",
        "#scope-14"
      ]
    ],
    "question": "Did the support change your ability to use PrEP?"
  },
  {
    "key": "scope-15",
    "title": "From a positive HIV test to a first care visit",
    "worksheet": [
      "First HIV care handoff",
      "Result clinician: Explain the result privately and make room for questions. If the screening test is reactive, arrange follow-up testing and name who will share the result.",
      "Linkage coordinator: After a confirmed diagnosis, ask which clinic the patient wants and whether they want an introduction now, later or on their own.",
      "Receiving contact: With permission, connect the patient directly with a named person at the chosen clinic and agree on an appointment or a callback time.",
      "Follow-through: The linkage coordinator checks whether the first visit happened. If the patient wants a different plan or the connection is still open, agree on the next action and who will take it.",
      "Clinic worksheet · Owner and backup: ____   Receiving contact: ____   Agreed next action and date: ____   Safe contact preference: ____   First visit confirmed, plan changed or still unknown: ____"
    ],
    "group": "Finding care after an HIV diagnosis",
    "observe": "Trace a fictional accepted referral from testing site to receiving visit. Identify who can book it and how the referring team learns what happened.",
    "options": [
      {
        "id": "name-receiving-contact",
        "fit": "People leave unsure whom to contact",
        "owner": "Testing staff",
        "action": "Use a discreet handoff card that names the receiving contact and makes the next action obvious in the person’s preferred format.",
        "needs": "A reachable contact and discreet format",
        "measure": "Does the person know whom to contact next?"
      },
      {
        "id": "plan-with-coordinator",
        "fit": "Someone wants personal help arranging a first visit",
        "owner": "Linkage coordinator",
        "action": "Offer a named linkage coordinator to build a strengths-based plan, with an optional peer accompaniment when wanted.",
        "needs": "Linkage staff time and optional peer support",
        "measure": "Was the patient’s chosen first appointment completed?",
        "resource": [
          "CDC session plan",
          "https://stacks.cdc.gov/view/cdc/159854"
        ]
      },
      {
        "id": "confirm-first-visit",
        "fit": "An introduction is accepted but attendance stays unknown",
        "owner": "Referral and receiving teams",
        "action": "Offer booking during the first conversation and send the referral with permission. Keep someone responsible until the receiving visit is confirmed or the person chooses another plan.",
        "needs": "Receiving-team slots and a way to confirm attendance",
        "measure": "Of accepted referrals, how many have a known disposition?"
      }
    ],
    "signal": "Verify first visits among accepted referrals.",
    "refs": [
      [
        "Young Black MSM on getting into HIV care after diagnosis",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC9383690/"
      ],
      [
        "Gardner et al. ARTAS brief linkage case management (2005)",
        "#source-I6"
      ],
      [
        "Journey evidence and local measures",
        "#scope-15"
      ]
    ],
    "question": "Who helped you get from the result to the appointment?"
  },
  {
    "key": "scope-16",
    "title": "Starting or resuming HIV treatment",
    "group": "Finding care after an HIV diagnosis",
    "observe": "Ask someone who wanted treatment to walk through the first visit and first supply. Identify time spent waiting for a decision, coverage or medication.",
    "options": [
      {
        "fit": "People leave unsure what is pending",
        "owner": "Clinical team",
        "action": "Give the patient one plan for what will happen today and what is still needed, reviewed in an approved plain-language conversation.",
        "needs": "An approved plan in plain language",
        "measure": "Does the patient know what is ready and what remains pending?"
      },
      {
        "fit": "Medication access stalls after a decision",
        "owner": "Benefits and pharmacy leads",
        "action": "Arrange for benefits and pharmacy staff to join the treatment-start handoff so one person can help resolve a supply problem.",
        "needs": "Benefits and pharmacy staff availability",
        "measure": "Was the initial wanted supply obtained?"
      },
      {
        "fit": "Separate required handoffs delay assessment",
        "owner": "Clinical lead",
        "action": "Rehearse an approved rapid-start pathway with coordinated clinical review, first supply and follow-up when clinically appropriate.",
        "needs": "Clinical oversight and a way to verify supply",
        "measure": "Track time to clinical review and whether the next supply was available."
      }
    ],
    "signal": "Track time to clinical review, first access to treatment, and a next-supply plan separately.",
    "refs": [
      [
        "NIH initiation of antiretroviral therapy",
        "#source-G3"
      ],
      [
        "Journey evidence and local measures",
        "#scope-16"
      ]
    ],
    "question": "What made getting or taking the first supply easier?"
  },
  {
    "key": "scope-17",
    "title": "Making space for questions after a diagnosis",
    "group": "Finding care after an HIV diagnosis",
    "observe": "Ask what the person wanted answered first and who they wanted present. Trace one question deferred until another visit.",
    "options": [
      {
        "fit": "Too much information arrives at once",
        "owner": "Clinician",
        "action": "Let the person choose which question to discuss today and use teach-back to check whether the explanation made sense.",
        "needs": "Private time for the patient’s question",
        "measure": "Could the person explain the answer in their own words?"
      },
      {
        "fit": "The person wants another trusted voice",
        "owner": "Peer coordinator",
        "action": "Offer a trained peer or patient-chosen supporter with agreed boundaries if the patient wants one.",
        "needs": "An available supporter the patient chooses",
        "measure": "Did the patient feel boundaries around sharing were honored?"
      },
      {
        "fit": "Questions arise later or require more privacy",
        "owner": "Scheduler and counselor",
        "action": "Offer a private follow-up slot and send only the information the patient agreed to share so they can continue the conversation without starting over.",
        "needs": "A safe follow-up slot and permission to share",
        "measure": "Did the deferred question reach the follow-up conversation?"
      }
    ],
    "signal": "Ask which questions were answered and what the patient would like to discuss next.",
    "refs": [
      [
        "PARTNER2 · Rodger et al. (2019)",
        "#source-B18"
      ],
      [
        "Journey evidence and local measures",
        "#scope-17"
      ]
    ],
    "question": "What could you discuss or decide after that conversation?"
  },
  {
    "key": "scope-18",
    "title": "Connecting a patient to wanted practical support",
    "group": "Staying on HIV treatment",
    "observe": "Follow one accepted request for food, housing, transport or coverage. Ask whether the receiving service could help and how the patient knew what happened.",
    "options": [
      {
        "fit": "Staff have yet to hear what matters most",
        "owner": "Rooming staff",
        "action": "Ask one private question about which obstacle is getting in the way today, with the option to answer later.",
        "needs": "A private moment in the visit",
        "measure": "Ask whether the question felt private and optional."
      },
      {
        "fit": "Someone wants an introduction to a service",
        "owner": "Case manager",
        "action": "Assign a case manager or navigator to make a warm introduction for the one service the patient wants.",
        "needs": "A case manager and willing receiving partner",
        "measure": "Did the wanted introduction lead to a received service?"
      },
      {
        "fit": "Availability or follow-through is uncertain",
        "owner": "Partner liaison",
        "action": "Arrange with a partner how staff can verify receipt, handle a full service and escalate unmet need. Keep an alternate route for people who choose it.",
        "needs": "A way to learn partner capacity and disposition",
        "measure": "Count unavailable services and successful connections separately."
      },
      {
        "fit": "Depression or substance use makes a care plan hard to carry out",
        "action": "Ask privately what has been hardest this week and whether the person wants support. If wanted, offer an introduction during the visit and agree who will follow up if the service is unavailable.",
        "owner": "Navigator and behavioral health partner",
        "measure": "Of people who wanted an introduction, who reached the service they chose?",
        "resource": [
          "Care engagement and unmet needs in Washington, DC",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC8085070/"
        ]
      }
    ],
    "signal": "Track requested help received and later connection to care separately.",
    "refs": [
      [
        "What keeps patients with unsuppressed HIV from getting care (2026)",
        "#source-B21"
      ],
      [
        "Journey evidence and local measures",
        "#scope-18"
      ]
    ],
    "question": "Which requirement still risks interrupting your care?"
  },
  {
    "key": "scope-19",
    "title": "Involving a supporter on the patient’s terms",
    "group": "Staying on HIV treatment",
    "observe": "Rehearse a visit with a supporter present. Identify where the patient can privately choose what to share, with whom and when that can change.",
    "options": [
      {
        "fit": "Boundaries are unclear",
        "owner": "Clinician",
        "action": "Ask the patient to name what may be shared and where they would like a private conversation.",
        "needs": "Private time without the supporter",
        "measure": "Could the person choose or revise what may be shared?"
      },
      {
        "fit": "Someone wants help but family involvement feels unsafe",
        "owner": "Peer navigator",
        "action": "Offer a patient-chosen supporter, trained peer or private staff contact according to what kind of support the person wants.",
        "needs": "Access to peers or staff as alternatives",
        "measure": "Did the chosen support help without unwanted disclosure?",
        "resource": [
          "Project nGage manual · form required",
          "https://cfar.emory.edu/hiv-resources/project-ngage-intervention-manual-1199/"
        ]
      },
      {
        "fit": "The preference is lost between staff",
        "owner": "Care coordinator",
        "action": "Record the agreed boundary in the approved handoff and make it easy to change or withdraw permission across visits.",
        "needs": "An authorized way to update and honor preferences",
        "measure": "Was the preference honored across handoffs?"
      }
    ],
    "signal": "Ask whether support helped and whether boundaries were honored.",
    "refs": [
      [
        "Project nGage dyadic support (2017)",
        "#source-I8"
      ],
      [
        "Journey evidence and local measures",
        "#scope-19"
      ]
    ],
    "question": "Did the support make attending easier while preserving your privacy?"
  },
  {
    "key": "scope-20",
    "title": "Making ongoing HIV treatment workable",
    "group": "Staying on HIV treatment",
    "observe": "Ask what happened on a difficult day. Separate side effects, privacy, supply and competing demands, then ask which issue the person wants to address.",
    "options": [
      {
        "fit": "The patient has had little room to name the difficulty",
        "owner": "Nurse or clinician",
        "action": "Give the patient a private prompt to name one thing making treatment difficult and agree which problem to work on together.",
        "needs": "A quiet moment in the visit",
        "measure": "Did the patient get to name the obstacle that matters most?"
      },
      {
        "fit": "A specific obstacle needs expertise or trust",
        "owner": "Pharmacist or counselor",
        "action": "Offer the right person for the barrier, such as a culturally congruent counselor, pharmacist or prescribing clinician.",
        "needs": "Time from a counselor, pharmacist or prescriber",
        "measure": "Ask whether the specialist helped resolve that obstacle."
      },
      {
        "fit": "A desired service is difficult to attend separately",
        "owner": "Care coordinator",
        "action": "Coordinate a behavioral-health, pharmacy or low-barrier visit with HIV care when fragmented services are the reason the patient keeps missing a step.",
        "needs": "Appointment capacity across the two services",
        "measure": "Was the wanted combined visit completed and workable?"
      }
    ],
    "signal": "Check whether the agreed barrier was resolved and whether treatment was available.",
    "refs": [
      [
        "STYLE 2.0 · integrated HIV and mental health services (2022)",
        "#source-I25"
      ],
      [
        "Journey evidence and local measures",
        "#scope-20"
      ]
    ],
    "question": "Which agreed change made treatment more manageable?"
  },
  {
    "key": "scope-21",
    "title": "Staying in touch safely",
    "group": "Staying on HIV treatment",
    "observe": "Ask privately who can see a lock screen, hear voicemail or see a portal notice. Walk the preference from clinic to pharmacy and check how to change it.",
    "options": [
      {
        "fit": "The patient wants a safe, neutral cue",
        "owner": "Navigator",
        "action": "Let the patient preview and opt into a neutral cue only when they say the channel and wording are safe.",
        "needs": "Permission and time to preview the wording",
        "measure": "Could someone else infer sensitive information from the cue?",
        "resource": [
          "Patient preferences for privacy, voice and tone",
          "#source-B16"
        ]
      },
      {
        "fit": "No phone or portal channel is private",
        "owner": "Front desk",
        "action": "Give the patient a non-digital choice or a direct, patient-initiated check-in route they can use privately.",
        "needs": "A staffed alternative to phone or portal",
        "measure": "Was the chosen alternative workable when help was needed?"
      },
      {
        "fit": "Different teams use conflicting permissions",
        "owner": "Clinic privacy lead",
        "action": "Carry safe contact preferences across approved systems and handoffs, including how to update or withdraw permission and what staff should do if it is absent.",
        "needs": "A preference update that reaches all relevant staff",
        "measure": "Did the chosen channel and wording survive the handoff?"
      },
      {
        "fit": "A video visit requires data, a device or a private room the patient lacks",
        "action": "Ask which visit formats the person can use privately. Test whether a scheduler can arrange an available alternative with the care team when video fails.",
        "owner": "Scheduling lead",
        "measure": "Could the person reach the team through the agreed alternative?",
        "resource": [
          "South Carolina interviews about choosing telehealth or in-person HIV care",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC11977962/"
        ]
      }
    ],
    "signal": "Run a fictional handoff across all roles and check whether the choice was honored. A weCare randomized trial found no significant between-arm difference in attendance or suppression.",
    "refs": [
      [
        "weCare randomized evaluation (2022 online)",
        "#source-I18"
      ],
      [
        "Journey evidence and local measures",
        "#scope-21"
      ]
    ],
    "question": "What could someone else see or hear if we contacted you this way?"
  },
  {
    "key": "scope-22",
    "title": "Completing lab follow-up",
    "group": "Staying on HIV treatment",
    "observe": "Review a small group of overdue tests and results awaiting clinical action. Distinguish an order, completed draw, reviewed result and agreed next step.",
    "options": [
      {
        "fit": "A result is ready but review is overdue",
        "owner": "Designated reviewer",
        "action": "Give the authorized reviewer a private, timely cue for a result still awaiting action. Test whether the cue gets to the right person.",
        "needs": "An authorized results queue and reviewer",
        "measure": "How long did reviewed results wait for the agreed next action?"
      },
      {
        "fit": "The patient wants a draw but cannot attend",
        "owner": "Lab and scheduling team",
        "action": "Ask whether one catch-up lab block would help people who want testing but cannot use the usual slots.",
        "needs": "Draw capacity and a reachable appointment",
        "measure": "How many wanted draws were completed in the agreed window?"
      },
      {
        "fit": "Responsibility is lost after review",
        "owner": "Clinical lead",
        "action": "Give overdue testing and detectable results distinct next steps, named owners and a way to verify that each action closed.",
        "needs": "Clinical oversight, backup and a handoff review",
        "measure": "Check overdue draws and completed follow-up of results separately."
      }
    ],
    "signal": "Track testing completion and follow-up closure alongside later suppression.",
    "refs": [
      [
        "NIH adherence to the HIV care continuum",
        "#source-G4"
      ],
      [
        "Journey evidence and local measures",
        "#scope-22"
      ]
    ],
    "question": "Did you understand the result and the plan?"
  },
  {
    "key": "scope-23",
    "title": "Reconnecting or continuing care elsewhere",
    "group": "Returning or changing clinics",
    "observe": "Check a small group flagged for outreach through authorized records. Separate transfers, care elsewhere, unknown status and people asking to return.",
    "options": [
      {
        "fit": "A verified gap remains and contact is wanted",
        "owner": "Care coordinator",
        "action": "Assign a designated staff member to offer a welcome-back contact through a safe channel only after the care gap is verified.",
        "needs": "Verified local status and a safe contact route",
        "measure": "Count wanted contacts and patient-approved next steps."
      },
      {
        "fit": "Returning feels like starting over",
        "owner": "Scheduler",
        "action": "Give a returning patient a direct way to book without retelling why care stopped to multiple people.",
        "needs": "Direct scheduling access",
        "measure": "Track time from a wanted return to an attended visit."
      },
      {
        "fit": "Outside care is missing from the clinic list",
        "owner": "Authorized data lead",
        "action": "Agree how authorized clinic and partner teams reconcile records and close transfers so that confirmed outside care does not produce repeat outreach.",
        "needs": "Authorized information exchange and reconciliation",
        "measure": "Separate verified transfers, unresolved status and actual gaps."
      },
      {
        "fit": "A return visit feels unnecessary when someone feels well",
        "action": "Ask what made the last visit useful and what, if anything, would make another visit worthwhile. Offer a conversation with a familiar team member and agree on any next contact.",
        "owner": "Care coordinator",
        "measure": "Did the person identify a reason to reconnect or choose when to hear from the team?",
        "resource": [
          "Washington, DC study of people in and out of HIV care",
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC8085070/"
        ]
      }
    ],
    "signal": "Record verified disposition, unresolved status and completed returns.",
    "refs": [
      [
        "Check the out-of-care list before outreach",
        "#source-C9"
      ],
      [
        "Journey evidence and local measures",
        "#scope-23"
      ]
    ],
    "question": "What made returning easier or harder this time?"
  },
  {
    "key": "scope-24",
    "title": "Making the next visit after a return workable",
    "group": "Returning or changing clinics",
    "observe": "Trace a return visit through to the next appointment. Ask what changed after the first return and which original barrier is still there.",
    "options": [
      {
        "id": "offer-private-cue",
        "fit": "The appointment works but a private cue would help",
        "owner": "Navigator",
        "action": "Offer a chosen cue shortly before the next workable visit, with a straightforward way to rebook.",
        "needs": "Permission for the chosen contact and timing",
        "measure": "Did the cue lead to a workable next appointment?"
      },
      {
        "id": "keep-contact-owner",
        "fit": "A continuing relationship would make follow-up easier",
        "owner": "Care coordinator",
        "action": "Have the same staff member offer an optional follow-up and carry forward the issue the patient wants help with.",
        "needs": "Staff time between visits",
        "measure": "Ask whether the original barrier was addressed after return."
      },
      {
        "id": "offer-flexible-slot",
        "fit": "Standard slots remain hard to use",
        "owner": "Scheduling lead",
        "action": "Try a protected flexible return slot or a small drop-in session when ordinary scheduled visits keep failing. Watch impact on other patients.",
        "needs": "A short block of flexible visits and coverage",
        "measure": "Compare second visits completed and displacement of routine slots."
      }
    ],
    "signal": "Count completed second visits, time between visits, and effect on routine scheduling.",
    "refs": [
      [
        "Gardner et al. Enhanced personal contact and retention",
        "#source-I14"
      ],
      [
        "Journey evidence and local measures",
        "#scope-24"
      ]
    ],
    "question": "What could interrupt care again, and who owns the next step?"
  },
  {
    "key": "scope-25",
    "title": "Keeping care connected after release",
    "group": "Returning or changing clinics",
    "observe": "With authorized partners, trace a fictional release with little notice. Check the receiving appointment, medication handoff and a safe contact plan.",
    "options": [
      {
        "fit": "The person wants a familiar connection before release",
        "owner": "Peer navigator",
        "action": "With permission, name a peer or clinic contact before release and offer accompaniment at the receiving visit.",
        "needs": "Permission and a reachable receiving contact",
        "measure": "Could the patient reach the chosen receiving contact?"
      },
      {
        "fit": "Supply may run out during transition",
        "owner": "Clinical and pharmacy leads",
        "action": "Have authorized clinical and pharmacy staff agree who verifies access to the next planned medicine supply.",
        "needs": "Clinical oversight and pharmacy coordination",
        "measure": "Was the next supply available through the transition?"
      },
      {
        "fit": "The expected release or booking time changes",
        "owner": "Release and receiving teams",
        "action": "Agree with the release partner on a flexible booking and rebooking protocol that can respond to changes in date or location.",
        "needs": "A partner agreement and flexible appointment capacity",
        "measure": "Was a wanted visit completed even when the release date moved?"
      }
    ],
    "signal": "Count medicine access and completed first and subsequent visits separately. LINK LA is comparative evidence in a mixed population leaving jail.",
    "refs": [
      [
        "LINK LA peer navigation after jail release (2018)",
        "#source-I19"
      ],
      [
        "Journey evidence and local measures",
        "#scope-25"
      ]
    ],
    "question": "Who could you reach and what supply or appointment might be interrupted if plans change?"
  }
];
