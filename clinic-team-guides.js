// Local quality-improvement worksheets offered at specific care journey steps.
const clinicTeamGuides = {
  'first-fill': {
    title: 'Staff and fund a first PrEP fill',
    moments: ['follow'],
    summary: 'Who has time to help when someone wants to start PrEP and their first prescription stalls?',
    aliases: 'budget staffing capacity funded navigator pharmacy benefits rejection time minutes first pickup',
    sections: [
      ['Trace ten delayed first fills', 'Start with ten recent oral PrEP prescriptions that patients wanted to fill and that were delayed. Work in the approved clinic system. For each, record the reason for the delay, who accepted the next task, active staff minutes by role and elapsed days to pickup or the last check. A sample of delayed fills can reveal work the clinic needs to fund. Estimating a clinic-wide delay rate also requires the count of all eligible first prescriptions.'],
      ['Give the next task an owner and a backup', 'A navigator can check the patient’s preferred contact method and what help they want. A pharmacy contact can verify the rejection or pickup. The prescriber can resolve an order change. Agree who covers each role during absences and when an unresolved case comes back for review. Record confirmed pickup, patient chose to pause, still open or status unknown. Pickup alone cannot tell you whether someone took a dose.'],
      ['Put the work on the schedule and in the budget', 'The clinic lead and finance partner compare the minutes each role needs with the time actually protected on its schedule. Name the work that would be displaced. Estimate weekly labor cost using hours by role multiplied by the clinic’s own loaded hourly rates. Check the operating budget, a permitted prevention grant or a payer agreement for that specific work. Record the amount and period confirmed, any unfunded hours, and who can authorize the gap. Check the patient’s medication, visit and lab costs separately.']
    ],
    example: 'In a fictional week, ten delayed prescriptions each take 20 navigator minutes, five pharmacy minutes and five prescriber minutes. That is five staff-hours altogether. If the navigator has two funded hours and the other roles each have their full 50 minutes, the uncovered work is 80 navigator minutes. The clinic lead can use that figure to request coverage and check the next week’s queue.',
    tool: ['First-fill staffing and funding worksheet', 'Review week and number of delayed prescriptions: ____', 'Delay and task owner / backup / next check: ____', 'Minutes by role × expected weekly cases: ____', 'Protected minutes by role / uncovered minutes / work displaced: ____', 'Weekly labor cost / confirmed funding source and period / finance decision owner and date: ____', 'Patient costs or access issue / next action: ____', 'Pickup confirmed / chose to pause / open / unknown, and days to pickup or last check: ____'],
    evidence: 'A randomized pilot among 60 young Black MSM in Jackson, Mississippi, found that participants offered navigation were more likely to pick up their initial PrEP prescription. Each clinic needs its own time and cost observations to budget for that work.',
    links: [['Jackson PrEP navigation pilot', 'https://pubmed.ncbi.nlm.nih.gov/35312652/'], ['How US providers organized and financed PrEP work', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4909282/'], ['Work through a first-fill delay', '#explore-scope-9'], ['HPTN 096 PrEP initiation definition', '#endpoint-start']]
  },
  'viral-load-list': {
    title: 'Who is missing from the viral-load list?',
    moments: ['follow','returning'],
    summary: 'Before outreach, check whether an overdue flag reflects a missing test, a result elsewhere or a transfer.',
    aliases: 'overdue worklist denominator suppression outside results transfer missing labs reconciliation data completeness coverage',
    sections: [
      ['Agree who belongs on the list', 'The clinic data lead and care team agree on the local cohort, look-back dates, accepted result sources and transfer rule. Start from the eligible roster as well as the overdue list. Someone with no lab order may never appear on the overdue list. Check records only in approved systems.'],
      ['Resolve the flag before contacting someone', 'Match clinic results, check authorized outside results and verify whether a receiving clinic accepted a transfer and when. Keep an in-window result, a confirmed overdue test and an unresolved status distinct. For each unresolved record, name the staff member who will check and by when. Use the patient’s safe contact preferences for any agreed outreach.'],
      ['Show two denominators', 'For local review, show how many people in the cohort have a verified result, then how many of those measured have a most recent result below 200 copies/mL. Report missing results separately. For formal HPTN 096 reporting, follow the study’s population, facility measurement and 12-month window rules.']
    ],
    example: 'A fictional local roster has ten people initially flagged. Two transferred before the window and meet this clinic’s exclusion rule. Of the eight remaining, five have valid results: three clinic records matched on review and two verified outside results accepted locally. Two tests are confirmed overdue and one status is unknown. Local measurement coverage is 5/8. Four of the five measured have a most recent result below 200 copies/mL, so suppression among those measured is 4/5. The other three have no verified result for this window.',
    tool: ['Viral-load list review', 'Cohort / window / accepted sources / transfer rule: ____', 'Starting roster / eligible people absent from flags / verified exclusions with dates: ____', 'Eligible after reconciliation / valid results / below 200 among measured: ____', 'Measured ÷ eligible: ____   Below 200 ÷ measured: ____', 'Confirmed overdue / unresolved status / owner and next check: ____'],
    evidence: 'In CoRECT, clinics and health departments reconciled data and offered active help returning to care. The trial found better early re-engagement across its study population. This worksheet adapts its reconciliation approach for local review.',
    links: [['CoRECT randomized trial', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9903939/'], ['Check incomplete clinic data', '#study-data-readiness'], ['HPTN 096 viral suppression definition', '#endpoint-vl']]
  },
  'patient-experience': {
    title: 'Did Black MSM patients experience the improvement?',
    moments: ['consult','checkout'],
    summary: 'Pair the clinic’s count of completed tasks with a question Black MSM patient partners choose.',
    aliases: 'patient experience feedback autonomy respect preferences wanted referral patient voice improvement',
    sections: [
      ['Choose what a better visit would feel like', 'Ask Black MSM patient partners to choose one change that matters to them and the words to ask about it. During a visit, that might mean being able to decline PrEP comfortably. At checkout, it might mean leaving with a time, place and contact method the person actually wants.'],
      ['Invite private, voluntary feedback', 'Offer a private way to respond, including an option outside the treating team. Ask whether the person wants to give feedback. Care continues however they answer. Use voluntary self-description if subgroup review is appropriate. Staff should never guess race, sexuality or partners from appearance or the chart.'],
      ['Review the two answers together', 'Count the task completed and who chose to respond to the experience question. Record declines and nonresponse separately where known. Review aggregate themes with Black MSM partners, protect small groups from identification and agree on one change. Tell patients what changed and ask the question again.']
    ],
    example: 'In a fictional checkout test, 40 people wanted a referral and 30 left with a booking. Of the 40, 25 chose to answer “Did you leave with a plan that works for you?” Eighteen said yes. Record 30/40 booked and 18/25 respondents with a workable plan. The experience of the other 15 is unknown. Ask partners what would make the plan workable before interpreting more bookings as an improvement.',
    tool: ['Patient experience check', 'Change / journey step / what patients want to improve: ____', 'Patient partners’ question / private response option: ____', 'Task completed ÷ eligible or wanted: ____', 'People invited / responded / declined / no response: ____', 'Favorable experience ÷ respondents / what people wanted changed: ____', 'Small-group privacy check / agreed change / owner / how we will report back: ____'],
    evidence: 'In Texas interviews, Black sexual minority men living with HIV described how supportive, engaged clinicians shaped their experience of care. The suggested questions are local learning tools. HPTN 096 uses a specified healthcare-climate measure for autonomy support.',
    links: [['Texas patient interviews', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11313489/'], ['HPTN 096 autonomy support definition', '#endpoint-auto'], ['Try a checkout card', '#explore-checkout-card']]
  }
};
