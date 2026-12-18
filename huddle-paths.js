/* Older guide links open the corresponding combined topic or directory. */
const huddlePaths = (() => {
  const outcomes = {
    reach: ['private-arrival','asking-with-purpose','scope-1','scope-3','scope-4','outreach-booking'],
    ret: ['welcome-back','receiving-team','kept-promises','scope-23','scope-24','support-connection','callbacks','scope-25'],
    rx: ['prescribing-handoff','scope-8','peer-referral','scope-10','outreach-booking'],
    start: ['prescribing-handoff','scope-9','scope-11','scope-14'],
    repeat: ['scope-12','checkout-card','scope-13','scope-21'],
    vl: ['lab-queue','scope-22','art-refill','scope-20','support-connection'],
    auto: ['dismissed-concern','patient-facing-words','result-conversation','privacy-vitals','scope-2','scope-8','scope-19','scope-21']
  };
  const providerTopics = {
    'clinic-booking':'scope-1','clinic-welcome':'scope-2','clinic-rooming':'privacy-vitals',
    'clinic-intake-forms':'privacy-vitals','clinic-checkout':'checkout-card','clinic-between-visits':'callbacks',
    'clinic-decisions':'scope-8','clinic-return-transfer':'scope-23','clinic-first-visit':'scope-1',
    'clinic-privacy':'privacy-vitals','clinic-prep-prescription':'peer-referral','clinic-prep-fill':'scope-9',
    'clinic-prep-renewal':'scope-12','clinic-return-visit':'scope-24','clinic-viral-load':'scope-22'
  };
  const extra = {
    'scope-9': {
      basis:'A Jackson randomized pilot with 60 young Black MSM studied navigation after prescribing. A separate Washington, DC implementation guide describes a barrier interview and an estimated three to four staff hours per week at that site. Check local staffing and pharmacy data access.'
    },
    'scope-10': {basis:'In the Mississippi pharmacist-led program, 44% of 121 participants filled a prescription and never linked to ongoing clinical care. Follow the receiving appointment as well as dispensing.',refs:[['Mississippi program outcomes','#source-B9']]},
    'scope-21': {observe:'With a patient partner, trace a fictional appointment through texts, portal notifications, pharmacy messages and insurance statements. Ask which could disclose information and verify the clinic’s actual choices with its privacy or benefits lead.',refs:[['Youth confidentiality and prevention research','https://pmc.ncbi.nlm.nih.gov/articles/PMC9474568/']]},
    'scope-15': {refs:[['ARTAS session planning form','https://stacks.cdc.gov/view/cdc/159854'],['ARTAS linkage study','#source-I6']]},
    'scope-12': {basis:'In the PrEPmate trial the most common help requested by text was scheduling. If a patient replies that a slot is unworkable, give the reply to someone who can rebook it.',refs:[['Illustrative Next Steps Card','#explore-checkout-card'],['PrEPmate trial','#source-I23']]},
    'scope-18': {refs:[['Support referral huddle exercise','#explore-support-connection'],['Integrated mental-health services','#source-I25']]},
    'scope-19': {refs:[['Project nGage manual · download form required','https://cfar.emory.edu/hiv-resources/project-ngage-intervention-manual-1199/']]},
    'scope-6': {basis:'Use the clinic’s urgent clinical assessment pathway for a recent possible exposure or a time-sensitive result. The huddle exercise is for reviewing how the handoff works.',refs:[['CDC guidance for the clinical team','#source-G5']]},
    'scope-2': {basis:'Black sexual minority men interviewed in Texas described broken promises of support. Ask the patient whether the agreed follow-up actually happened.',refs:[['Texas patient interviews','#source-B20']]},
    'scope-8': {refs:[['Young Black MSM in Birmingham describe PrEP decisions','#source-B1']]},
    'scope-22': {refs:[['Investigate the blood-draw queue','#understand-lab-queue']]},
    'scope-4': {refs:[['Event-to-clinic booking exercise','#explore-outreach-booking']]}
  };
  const vocabulary = {
    'scope-1':'entrance address directions hours first contact cost',
    'scope-2':'welcome racism homophobia trust misgendered respect intake',
    'privacy-vitals':'private overheard confidentiality front desk vitals',
    'scope-3':'bus transportation travel time ride shift work copay two trips',
    'scope-4':'community mobile testing van outreach referrals partner',
    'scope-5':'self testing kit home test assistance private',
    'scope-8':'choice conversation assumptions offer decline PrEP',
    'scope-9':'pharmacy first fill stock cost copay prescription pickup',
    'scope-11':'pills storage private medication shared housing injectable injection formulation',
    'scope-12':'reminders appointment texting labs refill PrEP scheduling',
    'scope-13':'restart stopped chosen pause return PrEP',
    'scope-18':'housing transportation food coverage practical needs support',
    'scope-19':'trusted friend supporter wanted family confidentiality',
    'scope-20':'ART pills living together shared housing privacy storage adherence side effects',
    'scope-21':'shared phones voicemail text portal insurance statements privacy',
    'scope-22':'overdue blood work results labs detectable lab review',
    'scope-23':'transfers transferred outside care outreach list reconciliation',
    'scope-24':'coming back return visits rebook reminder missed appointment',
    'scope-25':'reentry jail prison transition release',
    'coverage-changes':'Medicaid insurance renewal coverage benefits',
    'immigration-fear':'immigration enforcement confidentiality interpreter'
  };
  const topics = [...journeyGuides, ...clinicGuides, ...experienceGuides].map(base => {
    const update = extra[base.key] || {};
    return {...base,...update,aliases:[base.aliases,vocabulary[base.key]].filter(Boolean).join(' '),refs:[...(update.refs || []),...base.refs]};
  });
  const byKey = new Map(topics.map(t => [t.key,t]));
  const routes = new Map();
  const byId = id => document.getElementById(id);
  const browseQueries = new Map();
  let page, body, title;
  function el(tag, text, css) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (css) node.className = css;
    return node;
  }
  function link(text, url, css) {
    const a = el('a',text,css); a.href = url; return a;
  }
  function routeId(mode,key) { return key ? mode+'-'+key : mode; }
  function actionRoute(topicKey, optionId) {
    return '#all-idea-' + topicKey + '-' + optionId;
  }
  function guideLink(key) {
    return link(byKey.get(key).title, '#explore-' + key, 'huddle-next');
  }
  function register(mode,key,optionId) {
    const anchor = el('span');
    anchor.id = optionId ? actionRoute(key,optionId).slice(1) : routeId(mode,key);
    anchor.hidden = true;
    page.append(anchor);
    routes.set(anchor.id,{key,optionId});
  }
  function mount() {
    page = el('section','','section huddle-page'); page.hidden = true; page.id = 'huddle-guides';
    for (const mode of ['explore', 'understand']) {
      register(mode,'');
      for (const t of topics) register(mode,t.key);
      for (const key of Object.keys(outcomes)) register(mode,'endpoint-'+key);
    }
    for (const [key, guide] of Object.entries(allGuideActions)) {
      for (const optionId of Object.keys(guide.actions)) register('all-idea',key,optionId);
    }
    for (const key of Object.keys(clinicTeamGuides)) register('team', key);
    register('study','data-readiness');
    title = el('h1'); body = el('div');
    page.append(title,body); byId('library-main').append(page);
    for (const t of journeyGuides) {
      byId(t.key).querySelector('.action')?.append(guideLink(t.key));
    }
    for (const key of Object.keys(outcomes)) {
      const id = 'endpoint-' + key;
      const links = el('div','','huddle-route-links');
      links.append(link('Browse care ideas for this outcome','#explore-' + id,'huddle-next'),link('Check incomplete clinic data','#study-data-readiness'));
      byId(id).querySelector('h2').after(links);
    }
    for (const record of document.querySelectorAll('[data-library-record]')) {
      if (providerTopics[record.id]) record.append(guideLink(providerTopics[record.id]));
    }
  }
  function provider(id) {
    const slot = byId('pe-detail-guide');
    const key = providerTopics[id];
    slot.replaceChildren(...(key ? [guideLink(key)] : []));
  }
  function listPanel(key) {
    const outcome = key && byId(key);
    const keys = outcome && outcomes[key.slice(9)];
    const items = keys ? keys.map(k => byKey.get(k)) : topics;
    title.textContent = outcome ? outcome.querySelector('h2').textContent : 'Care topics';
    body.append(el('p','Choose a topic for questions to ask, changes to try and ways to check progress.','huddle-intro'));
    const label = el('label','Find a topic','huddle-filter');
    const input = el('input');input.type='search';input.placeholder='Try pharmacy, waiting or checkout';input.value=browseQueries.get(key || '') || '';label.append(input);
    const results = el('div','','huddle-groups');
    const status = el('p','','huddle-status');status.setAttribute('role','status');
    function filter() {
      browseQueries.set(key || '',input.value);
      const common = new Set(['a','an','are','at','can','clinic','do','for','how','i','in','is','it','my','of','on','our','patient','patients','the','to','we','with']);
      const words = (input.value.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !common.has(w));
      const matches = items.filter(t => words.every(w => [t.title,t.aliases,t.group,t.observe,...t.options.map(o=>o.fit)].join(' ').toLowerCase().includes(w)));
      results.replaceChildren();
      for (const group of new Set(matches.map(t=>t.group))) {
        const block = el('section');
        block.append(el('h2',group));
        for (const topic of matches.filter(t=>t.group===group)) block.append(link(topic.title,'#'+routeId('explore',topic.key),'huddle-list-link'));
        results.append(block);
      }
      status.textContent = words.length ? matches.length+' matching topics' : '';
      if (!matches.length) results.append(el('p','Walk one recent visit with a patient partner. Identify the first step that did not go as they wanted.'),link('Browse the patient journey','#map'),link('Search evidence and tools','#resources'));
    }
    input.addEventListener('input',filter);filter();
    body.append(label,status,results);
  }
  function resourceLinks(refs) {
    const n = el('div','','huddle-sources');
    const urls = new Set();
    for(const [name,url] of refs) {
      if (urls.has(url)) continue;
      urls.add(url);
      n.append(link(name,url));
    }
    return n;
  }
  function checkoutCard(artifact) {
    const sample = el('aside', '', 'checkout-sample');
    const card = el('div', '', 'blank-card');
    card.append(el('h2', 'My next steps'), el('p', 'Illustrative blank card', 'pe-kicker'));
    const [, ...fields] = artifact;
    for (const field of fields) card.append(el('p', field.replace(/:\s*_+\s+(?=\S)/g, ' / ').replace(/:\s*_+$/, '').trim(), 'blank-field'));
    const copy = el('button', 'Copy blank card', 'pe-cta');
    const print = el('button', 'Print card', 'pe-text');
    copy.type = print.type = 'button';
    const status = el('span');
    status.setAttribute('role', 'status');
    const fallback = el('textarea');
    fallback.hidden = true;
    fallback.readOnly = true;
    fallback.setAttribute('aria-label', 'Blank card text to copy');
    copy.addEventListener('click', async () => {
      const text = ['My next steps', ...fields].join('\n\n');
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = 'Card copied.';
        fallback.hidden = true;
      } catch {
        fallback.value = text;
        fallback.hidden = false;
        fallback.focus();
        fallback.select();
        status.textContent = 'Use your device’s copy command.';
      }
    });
    print.addEventListener('click', () => {
      const printable = card.cloneNode(true);
      printable.id = 'print-blank-card';
      document.body.append(printable);
      window.addEventListener('afterprint', () => printable.remove(), {once:true});
      window.print();
    });
    sample.append(card, copy, print, status, fallback);
    return sample;
  }
  function measureBlock(guide, heading) {
    const block = el('section','','huddle-measure');
    block.append(el('h2',heading),el('p',guide.outcomeNote));
    const links = guide.outcomes.map(([label,key]) => [label,'#endpoint-' + key]);
    block.append(resourceLinks([...links,['Check incomplete clinic data','#study-data-readiness']]));
    return block;
  }
  function copyControl(label, value) {
    const control = el('div','','huddle-copy');
    const button = el('button',label,'huddle-control');
    button.type = 'button';
    const status = el('p','','huddle-copy-status');
    status.setAttribute('role','status');
    const fallback = el('textarea');
    fallback.setAttribute('aria-label',label + ' text');
    fallback.readOnly = true;
    fallback.hidden = true;
    button.addEventListener('click', async () => {
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(value);
        fallback.hidden = true;
        status.textContent = 'Copied.';
      } catch {
        fallback.value = value;
        fallback.hidden = false;
        fallback.focus();
        fallback.select();
        status.textContent = 'Text selected. Use your device’s copy command.';
      }
    });
    control.append(button,status,fallback);
    return control;
  }
  function showTool(tool, inline) {
    const [name,...steps] = tool;
    const block = el(inline ? 'details' : 'section','','huddle-tool');
    block.append(el(inline ? 'summary' : 'h3',name));
    const content = el('div','','huddle-tool-content');
    for (const step of steps) content.append(el('p',step));
    content.append(copyControl('Copy tool',tool.join('\n')));
    block.append(content);
    return block;
  }
  function term(label, value, css) {
    const paragraph = el('p','',css);
    paragraph.append(el('strong',label),document.createTextNode(' · ' + value));
    return paragraph;
  }
  function combinedAction(topic, action) {
    const details = allGuideActions[topic.key]?.actions[action.id];
    return details ? {...action,...details} : action;
  }
  function detailPanel(t) {
    title.textContent = t.title;
    const content = el('div', '', 'huddle-content');
    const guide = allGuideActions[t.key];
    if (t.worksheet) content.append(showTool(t.worksheet,false));
    content.append(el('h2', 'Ask locally'), el('p', t.question));
    content.append(el('h2', 'Follow one recent example'), el('p', t.observe));
    if (t.key === 'checkout-card') {
      const prompts = el('details', '', 'checkout-prompts');
      prompts.append(el('summary', 'Questions to ask at checkout'), ...content.children);
      content.append(checkoutCard(nextStepsCard), prompts);
    } else if(t.artifact){
      const [heading,...fields]=t.artifact;const sample=el('aside','','huddle-sample');sample.append(el('h2',heading));
      for(const field of fields) sample.append(el('p',field));
      content.append(sample);
    }
    content.append(el('h2','Which change fits what you see?'));
    const grid=el('div','','huddle-options');
    for(const option of t.options){
      const o = combinedAction(t,option);
      const card=el('article');
      card.append(el('h3',o.title || o.fit));
      if (o.tool) card.append(term('When it fits',o.fit));
      card.append(el('p',o.action),term('Who could act',o.owner,'huddle-owner'));
      if(o.needs) card.append(term('To try it',o.needs));
      if(o.measure) card.append(term('Check',o.measure));
      if(o.watch) card.append(term('Watch for',o.watch));
      if(o.resource) card.append(resourceLinks([o.resource]));
      if(o.tool) {
        card.append(showTool(o.tool,true));
        const cta = link('Use this in ALL',actionRoute(t.key,o.id),'huddle-action-link');
        cta.setAttribute('aria-label','Use this in ALL · ' + o.title);
        card.append(cta);
      }
      const choice = el('details', '', 'guide-choice');
      const summary = el('summary');
      const name = card.querySelector('h3');
      summary.append(el('strong', name.textContent), el('span', o.owner));
      name.remove();
      choice.append(summary, ...card.children);
      grid.append(choice);
    }
    content.append(grid);
    if(t.signal) content.append(el('h2','What to check in your test'),el('p',t.signal));
    if (guide) content.append(measureBlock(guide,'How this connects to HTPN 096'));
    if(t.basis || guide?.evidenceNote) content.append(el('h2','What the evidence contributes'),el('p',t.basis || guide.evidenceNote));
    const refs = guide ? [guide.evidence,...t.refs] : t.refs;
    const inlineSources = new Set(t.options.map(option => option.resource?.[1]));
    content.append(resourceLinks(refs.filter(([,url]) => !inlineSources.has(url))),link('Browse other topics','#explore','huddle-next'));
    body.append(content);
  }
  function actionPanel(topic, optionId) {
    const guide = allGuideActions[topic.key];
    const o = combinedAction(topic,topic.options.find(option => option.id === optionId));
    title.textContent = 'Plan this change in ALL';
    const content = el('div','','huddle-content huddle-all');
    content.append(link(topic.title,'#explore-' + topic.key,'huddle-next'));
    content.append(el('h2',o.title));
    const items = [
      ['When it fits',o.fit], ['Ask a patient partner',topic.question], ['Who could act',o.owner],
      ['Try first',o.action], ['What you need',o.needs], ['What to measure',o.measure], ['Watch for',o.watch]
    ].filter(([,value]) => value);
    const brief = el('dl','','huddle-brief');
    for (const [label,value] of items) brief.append(el('dt',label),el('dd',value));
    const evidenceByUrl = new Map();
    const references = [guide.evidence,o.resource,...topic.refs.filter(([,url]) => url.startsWith('#source-'))];
    for (const ref of references) {
      if (ref && !evidenceByUrl.has(ref[1])) evidenceByUrl.set(ref[1],ref);
    }
    const evidence = [...evidenceByUrl.values()];
    const copiedLinks = evidence.map(([name,url]) => name + ' · ' + new URL(url,location.href).href);
    const briefText = [topic.title, o.title, ...items.map(([label,value]) => label + ' · ' + value),
      'HPTN 096 · ' + guide.outcomeNote, ...copiedLinks, '', ...o.tool].join('\n');
    content.append(brief,copyControl('Copy ALL brief and tool',briefText),showTool(o.tool,false));
    content.append(measureBlock(guide,'How this connects to HTPN 096'),el('h2','Evidence for the discussion'));
    if (topic.basis || guide.evidenceNote) content.append(el('p',topic.basis || guide.evidenceNote));
    content.append(resourceLinks(evidence),resourceLinks([
      ['Develop Snapshot guidance','#all-develop'], ['Pilot Planning Summary guidance','#all-deliver']
    ]));
    body.append(content);
  }
  function teamGuidePanel(guide) {
    title.textContent = guide.title;
    body.append(el('p',guide.summary,'huddle-intro'));
    const content = el('div','','huddle-content');
    for (const [heading, text] of guide.sections) content.append(el('h2',heading),el('p',text));
    content.append(el('h2','Worked example'),el('p',guide.example),showTool(guide.tool,false),
      el('h2','Evidence and related guides'),el('p',guide.evidence),resourceLinks(guide.links));
    const steps = guide.moments.map(key => [
      byId('journey-' + key).querySelector('.label').textContent, '#journey-' + key
    ]);
    content.append(el('h2','On the care journey'),resourceLinks(steps));
    body.append(content);
  }
  function dataReadinessPanel() {
    title.textContent = 'Checking incomplete clinic data';
    const content = el('div','','huddle-content');
    content.append(el('h2','Start with the cohort and time window'),el('p','Choose the study outcome with the coach. Ask the clinic data lead which records and dates are available, how the cohort was defined, and where missing results or visits may have gone. Compare comparable dates on either side of an EHR change.'));
    content.append(el('h2','Trace a few authorized records'),el('p','Ask the data lead to reconcile a small sample in the approved system. Distinguish a known eligible person with a missing result, a person receiving care elsewhere, and status you cannot verify. Record unknowns in aggregate.'));
    content.append(el('h2','Choose a local learning measure'),el('p','While the data lead resolves gaps, observe one current handoff with staff and a patient partner. For a lab project, follow expected draws through draw completion and result review. Keep the local tally alongside its observation window and owner.'));
    content.append(showTool(['Clinic data check', 'Outcome, cohort and reporting dates: ____', 'Known eligible, verified complete and status unknown: ____', 'Potential source of gaps and data lead’s next check: ____', 'Local observation, owner, time window and review date: ____'],false));
    content.append(resourceLinks([['Study outcome definitions','#outcome-list'],['Observe the lab handoff','#explore-lab-queue'],['Bring the question to ALL Define','#all-define']]));
    body.append(content);
  }
  function render(id) {
    if (!routes.has(id)) return;
    const {key,optionId} = routes.get(id);
    body.replaceChildren();
    const t=byKey.get(key);
    if (optionId) actionPanel(t,optionId);
    else if (Object.hasOwn(clinicTeamGuides,key)) teamGuidePanel(clinicTeamGuides[key]);
    else if (key === 'data-readiness') dataReadinessPanel();
    else if (t) detailPanel(t);
    else listPanel(key);
  }
  return {mount, render, provider, topics, actionRoute, action: (key,id) => combinedAction(byKey.get(key),byKey.get(key).options.find(o => o.id === id))};
})();
