/* The original records carry the content and fragment IDs. The browse views link to those same nodes. */
const library = (() => {
  const main = document.querySelector('main');
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const link = (id, title, className) => {
    const node = element('a', title, className);
    node.href = '#' + id;
    return node;
  };
  function row(id, title, description) {
    const node = link(id, '', 'library-row');
    node.append(element('strong', title));
    if (description) node.append(element('span', description));
    return node;
  }
  function disclosure(title) {
    const node = element('details', '', 'library-disclosure');
    node.append(element('summary', title));
    return node;
  }
  function insertGroup(first, className, id) {
    const group = element('div', '', className);
    if (id) group.id = id;
    first.before(group);
    while (group.nextSibling) group.append(group.nextSibling);
    return group;
  }

  const names = {
    'privacy-vitals': 'Privacy at vitals',
    'scope-1': 'Finding and booking a first visit',
    'scope-2': 'Feeling respected at intake',
    'coverage-changes': 'Losing or changing insurance',
    'immigration-fear': 'Immigration concerns and access to care',
    'scope-3': 'Getting to a visit',
    'scope-4': 'Reaching people without a regular clinic',
    'scope-5': 'Testing privately',
    'scope-6': 'Understanding the next step after a test',
    'scope-7': 'Connecting to prevention after testing',
    'scope-8': 'Making space for a PrEP conversation',
    'scope-9': 'Getting the first PrEP fill',
    'scope-10': 'Coordinating visits and lab work',
    'scope-11': 'Choosing a workable PrEP option',
    'scope-12': 'Keeping refills and visits in sync',
    'scope-13': 'Restarting PrEP after a pause',
    'scope-14': 'Supporting prevention through interruptions',
    'scope-15': 'Connecting to HIV care after diagnosis',
    'scope-16': 'Reducing delays before HIV treatment',
    'scope-17': 'Support after an HIV diagnosis',
    'scope-18': 'Keeping HIV care accessible',
    'scope-19': 'Involving trusted people with permission',
    'scope-20': 'Finding a workable HIV treatment routine',
    'scope-21': 'Following up safely between visits',
    'scope-22': 'Acting on a detectable viral load',
    'scope-23': 'Checking whether someone is still out of care',
    'scope-24': 'Returning to HIV care',
    'scope-25': 'Continuity after leaving custody',
  };

  const recordContexts = {
    topic: ['map', 'patient-topics', 'Browse topics'],
    handoff: ['clinic-journey', 'clinic-journey', 'Clinic journey'],
    phase: ['coach', 'coach', 'Use with ALL'],
    source: ['resources', 'sources', 'Research & practice guidance'],
    tool: ['resources', 'resources', 'Evidence & tools'],
  };
  const topicLinks = new Map();
  const detail = element('section', '', 'section library-detail');
  detail.id = 'library-detail';
  const back = link('scope-overview', 'Back', 'library-back');
  const recordHeading = element('h2', '', 'library-record-title');
  detail.append(back, recordHeading);
  let focusedRecord;
  let recordMarker;
  let patientOverview;
  let patientTopics;
  let patientStageTitle;
  let homeExamples;
  let matrixList;
  let compareBack;

  function home() {
    const start = document.getElementById('scope-overview');
    const heading = start.querySelector('h2');
    heading.textContent = 'Find an idea to test.';
    heading.after(element('p', 'Start with a clinic problem or an HPTN 096 study outcome.', 'intro library-lede'));
    const choices = start.querySelector('.start-options');
    const [problem, outcome] = choices.children;
    const label = problem.querySelector('label');
    label.textContent = 'Search by clinic problem';
    problem.querySelector('h3').replaceChildren(label);
    problem.querySelector('input').placeholder = 'Try pharmacy, privacy, or missed visits';
    const privacy = document.getElementById('privacy-example');
    privacy.textContent = 'Privacy at vitals';
    homeExamples = element('div', '', 'library-actions library-examples');
    homeExamples.append(privacy, link('scope-9', 'Pharmacy delays'), link('scope-24', 'Returning to care'));
    problem.append(homeExamples, document.getElementById('problem-matches'));
    problem.classList.add('library-feature');
    outcome.querySelector('h3').textContent = 'Browse study outcomes';
    const outcomes = element('section', '', 'section');
    outcomes.id = 'study-outcomes';
    const outcomeTitle = document.getElementById('outcome-list');
    outcomeTitle.textContent = 'Study outcomes';
    while (outcomeTitle.nextSibling) outcomes.append(outcomeTitle.nextSibling);
    outcomes.prepend(outcomeTitle);
    start.after(outcomes);
    const tiles = [...outcomes.querySelectorAll('.outcome-tiles a')];
    const list = element('div', '', 'library-list');
    for (const tile of tiles.slice(0, 3)) list.append(row(tile.hash.slice(1), tile.querySelector('strong').textContent));
    outcome.replaceChildren(outcome.firstElementChild, list, link('outcome-list', 'All study outcomes', 'library-inline'));
    outcomes.querySelector('h2').after(link('scope-overview', 'Back to Start here', 'library-back'));

    const masthead = document.querySelector('body > header');
    const description = masthead.querySelector('.wrap > p:last-child');
    const about = disclosure('About the library');
    about.append(description);
    const suggestion = start.querySelector(':scope > p > a[href="#suggest-topic"]');
    if (suggestion) about.append(suggestion.parentElement);
    start.append(about);
    const title = masthead.querySelector('h1');
    title.textContent = 'Evidence Library';
    masthead.querySelector('.brand').textContent = 'PHASE';
    masthead.classList.add('library-masthead');
    document.querySelector('.skip').href = '#library-main';
    document.querySelector('.skip').textContent = 'Skip to the main content';
    main.id = 'library-main';
    main.tabIndex = -1;
    main.classList.add('library-content');
  }

  function patient() {
    const map = document.getElementById('map');
    patientTopics = insertGroup(map.querySelector('.explore'), 'library-topics', 'patient-topics');
    patientStageTitle = element('h2', 'Topics to explore');
    const intro = patientTopics.querySelector('p.intro');
    const guidance = disclosure('How to choose an idea');
    guidance.append(intro, patientTopics.querySelector('.priority-guide'));
    patientTopics.querySelector('.explore').remove();
    patientTopics.prepend(link('map', 'Back to patient journey', 'library-back'), patientStageTitle, guidance);
    patientOverview = element('div', '', 'library-journey-overview');
    patientTopics.before(patientOverview);
    while (map.firstChild !== patientOverview) patientOverview.append(map.firstChild);
    const overviewIntro = patientOverview.querySelector('.intro');
    overviewIntro.textContent = 'Choose the step that fits what patients are telling you.';
    const terms = patientOverview.querySelector('.terms');
    patientOverview.append(link('patient-topics', 'Browse or search all topics', 'library-inline'), terms);
    const stageLabels = ['Access & trust', 'Getting tested', 'Deciding whether to start PrEP', 'Continuing or restarting PrEP', 'Finding care after an HIV diagnosis', 'Staying on HIV treatment', 'Retention in care'];
    for (const [index, stop] of [...patientOverview.querySelectorAll('.stage-link')].entries()) {
      stop.querySelector('b').textContent = stageLabels[index];
    }

    for (const stage of patientTopics.querySelectorAll('.stage')) {
      const list = stage.querySelector('.matrix');
      list.classList.add('library-list');
      for (const article of list.querySelectorAll('.maprow')) {
        const name = topicName(article);
        const problem = article.querySelector('.friction');
        const summary = problem.querySelector('p').textContent;
        const browse = row(article.id, name, summary);
        topicLinks.set(article, browse);
        article.before(browse);
        article.dataset.libraryRecord = 'topic';
        article.prepend(element('h2', name, 'library-record-title'));
        const options = article.querySelector('.alternative');
        const evidence = article.querySelector('.case-detail');
        const impact = article.querySelector('.impact-panel');
        const change = article.querySelector('.action');
        const changeTitle = element('h3', 'Change to test');
        change.prepend(changeTitle);
        change.classList.add('library-feature');
        const localPrompt = problem.querySelector('.local-prompt');
        if (localPrompt) {
          const check = disclosure('What to ask locally');
          check.append(localPrompt);
          change.after(check);
        }
        if (evidence) {
          evidence.classList.add('library-disclosure');
          if (article.dataset.priority === 'early') {
            evidence.querySelector('summary').append(element('span', 'First idea with comparison evidence', 'library-summary-meta'));
          }
          article.append(evidence);
        }
        if (impact) {
          const impactDetails = disclosure('Impact & effort');
          impactDetails.append(impact);
          article.append(impactDetails);
        }
        if (options) {
          options.classList.add('library-disclosure');
          article.append(options);
        }
      }
    }
  }

  function clinic() {
    const page = document.getElementById('clinic-journey');
    page.querySelector('.intro').firstChild.textContent = 'Find one handoff your team can improve. ';
    const search = page.querySelector('.clinic-search');
    const inputLabel = search.querySelector('label');
    inputLabel.textContent = 'Search handoffs';
    const tools = element('div', '', 'library-clinic-controls');
    const searchField = element('div', '', 'library-field');
    const pathField = element('label', 'Care pathway', 'library-field');
    const select = element('select');
    select.id = 'clinic-pathway-filter';
    for (const [value, label] of [['', 'All pathways'], ['shared', 'Shared steps'], ['prevention', 'HIV prevention'], ['treatment', 'HIV treatment']]) {
      const option = element('option', label);
      option.value = value;
      select.append(option);
    }
    pathField.append(select);
    searchField.append(inputLabel, document.getElementById('clinic-search'));
    tools.append(searchField, pathField);
    search.prepend(tools);
    const flow = page.querySelector('.clinician-flow');
    const flowView = disclosure('How the clinic team delivers care');
    flowView.id = 'clinic-workflow';
    flowView.dataset.libraryRecord = 'handoff';
    flowView.querySelector('summary').textContent = 'Full clinic workflow';
    const rows = element('div', '', 'library-list library-handoff-list');
    const workflowLink = link(flowView.id, 'See the full clinic workflow', 'library-inline');
    flow.before(rows, workflowLink, flowView);
    flowView.append(flow);
    const entries = [...page.querySelectorAll('.clinic-example')].map(article => {
      const browse = row(article.id, article.querySelector('h3').textContent, article.querySelector('p').textContent);
      rows.append(browse);
      article.dataset.libraryRecord = 'handoff';
      const steps = article.querySelector('.handoff-steps');
      const first = steps.querySelector('li');
      const owner = element('div', '', 'library-feature library-owner');
      owner.append(element('h3', 'Who owns the next step?'), element('p', `${first.querySelector('h4').textContent} · ${first.querySelector('.label').textContent}`));
      steps.before(owner);
      for (const step of steps.querySelectorAll(':scope > li')) {
        const heading = step.querySelector('h4');
        const stepDetails = disclosure(heading.textContent);
        const stepLabel = step.querySelector('.label');
        stepDetails.querySelector('summary').append(element('span', stepLabel.textContent, 'library-summary-meta'));
        stepLabel.remove();
        heading.remove();
        while (step.firstChild) stepDetails.append(step.firstChild);
        step.append(stepDetails);
      }
      const measurement = [...article.querySelectorAll(':scope > p')].find(p => p.querySelector('strong')?.textContent === 'In an ALL test');
      if (measurement) {
        const measure = disclosure('What to measure in an ALL test');
        measurement.before(measure);
        measure.append(measurement);
      }
      return { article, browse };
    });
    return { select, rows, entries };
  }

  function coach() {
    const page = document.getElementById('coach');
    page.querySelector('h2').textContent = 'Use evidence with ALL';
    page.querySelector('.intro').textContent = 'Find the question and deliverable for your Action Learning Launch phase.';
    const phases = [...page.querySelectorAll('details[id^="all-"]')];
    const list = element('div', '', 'library-list');
    phases[0].before(list);
    for (const phase of phases) {
      phase.dataset.libraryRecord = 'phase';
      const summary = phase.querySelector('summary');
      const [title, question] = summary.textContent.trim().split(/\s+·\s+/);
      phase.dataset.phaseTitle = title;
      if (question) summary.replaceChildren(element('span', `${title} · `, 'library-phase-prefix'), question);
      list.append(row(phase.id, title, question));
    }
    const examplesTitle = page.querySelector(':scope > h3');
    const examples = disclosure(examplesTitle.textContent);
    const examplesGrid = examplesTitle.nextElementSibling;
    examplesTitle.replaceWith(examples);
    examples.append(examplesGrid);
  }

  function resources() {
    const page = document.getElementById('resources');
    const title = page.querySelector('h2');
    const tiles = element('div', '', 'library-resource-grid');
    const entries = [
      ['sources', 'Research & practice guidance', 'Find studies, documented practices, and program materials.'],
      ['planning-tools', 'Planning & measurement', 'Choose a local measure or plan a small test.'],
      ['protocol', 'Protocol & client survey', 'Check what HPTN 096 measures.'],
    ];
    entries.forEach(([id, name, description]) => {
      const tile = row(id, name, description);
      tile.classList.add('library-resource-tile');
      tiles.append(tile);
    });
    title.after(element('p', 'Read the research, check a study definition, or plan a clinic test.', 'intro library-lede'), tiles);
    const requestHeading = page.querySelector(':scope > h3');
    const requestList = requestHeading.nextElementSibling;
    const requests = disclosure(requestHeading.textContent);
    requestHeading.replaceWith(requests);
    requests.append(requestList);
    const planningHeading = page.querySelector(':scope > h3');
    const planning = insertGroup(planningHeading, 'library-planning', 'planning-tools');
    planning.dataset.libraryRecord = 'tool';
    const suggest = document.getElementById('suggest-topic');
    suggest.dataset.libraryRecord = 'tool';
    planning.after(link('suggest-topic', 'Suggest a topic', 'library-inline'), suggest);
    planningHeading.textContent = 'Planning & measurement';
    requests.id = 'clinic-requested-topics';
    requests.classList.add('library-requested-topics');
  }

  function sourceCatalog() {
    const page = document.getElementById('sources');
    const heading = page.querySelector('h2');
    heading.textContent = 'Research & practice guidance';
    const grid = page.querySelector(':scope > .grid');
    const articles = [...grid.querySelectorAll('article[id^="source-"]')];
    const featured = ['source-I3','source-Q1','source-B20','source-I23','source-C12','source-Q2'];
    const order = new Map(featured.map((id, index) => [id, index]));
    articles.sort((a, b) => (order.get(a.id) ?? featured.length) - (order.get(b.id) ?? featured.length));
    const input = element('input');
    input.id = 'source-search';
    input.type = 'search';
    input.placeholder = 'Try navigation or run chart';
    const label = element('label', 'Search sources', 'library-field library-source-search');
    label.append(input);
    const list = element('div', '', 'library-list');
    const status = element('p', '', 'library-results-status');
    status.role = 'status';
    const more = element('button', 'Show more sources', 'library-inline');
    more.type = 'button';
    heading.after(element('p', 'Search the source library by topic, study title, or author.', 'intro library-lede'), label, status, list, more, link('study-interventions', 'Browse featured intervention results', 'library-inline'));
    const index = articles.map(article => {
      article.dataset.libraryRecord = 'source';
      const title = article.querySelector('h3').textContent;
      const label = article.querySelector('.label')?.textContent.replace(/^[^·]+·\s*/, '');
      return { title, label, terms: article.textContent.toLowerCase(), id: article.id };
    });
    let limit = 6;
    function update() {
      const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const matches = index.filter(entry => terms.every(term => entry.terms.includes(term)));
      list.replaceChildren(...matches.slice(0, limit).map(entry => row(entry.id, entry.title, entry.label)));
      more.hidden = matches.length <= limit;
      status.textContent = terms.length ? (matches.length ? `${matches.length} matching ${matches.length === 1 ? 'source' : 'sources'}` : 'No matching sources. Try a different topic or author.') : '';
    }
    input.addEventListener('input', () => { limit = 6; update(); });
    more.addEventListener('click', () => {
      const next = list.childElementCount;
      limit += 10;
      update();
      list.children[next]?.focus();
    });
    const notes = [...page.querySelectorAll(':scope > details, :scope > p.intro')].filter(node => !node.classList.contains('library-lede'));
    const guide = disclosure('How to read the source library');
    guide.append(...notes);
    grid.before(guide);
    update();
  }

  function outcomes() {
    for (const page of main.querySelectorAll('.endpoint-focus')) {
      const label = page.querySelector(':scope > .label');
      const title = page.querySelector('h2');
      const [links, definition] = [...page.querySelectorAll(':scope > p')].filter(p => p !== label);
      const titleLink = page.firstElementChild;
      titleLink.href = '#outcome-list';
      titleLink.classList.add('library-back');
      const feature = element('section', '', 'library-feature library-definition');
      definition.before(feature);
      feature.append(element('h3', 'What the study measures'), definition);
      links.classList.add('library-outcome-actions');
      const headings = [...page.querySelectorAll(':scope > h3')];
      for (const heading of headings) {
        if (heading.textContent.startsWith('Explore a barrier')) {
          heading.nextElementSibling.classList.add('library-outcome-topics');
          continue;
        }
        const detail = disclosure(heading.textContent);
        let next = heading.nextElementSibling;
        while (next && !next.matches('h3')) {
          const node = next;
          next = node.nextElementSibling;
          detail.append(node);
        }
        heading.replaceWith(detail);
      }
      const topicHeading = page.querySelector(':scope > h3');
      if (topicHeading) feature.after(topicHeading, topicHeading.nextElementSibling);
      page.prepend(titleLink, label, title);
    }
  }

  function comparison() {
    const page = document.getElementById('compare');
    page.querySelector('.intro').textContent = 'Choose an outcome and see where your team could start.';
    page.querySelector('.matrix-toggle').setAttribute('aria-label', 'Compare barriers or changes');
    compareBack = link('scope-overview', 'Back', 'library-back');
    compareBack.hidden = true;
    page.querySelector('h2').before(compareBack);
    const matrixBoard = page.querySelector('.matrix-layout > div');
    matrixList = element('div', '', 'library-comparison-list');
    matrixList.id = 'comparison-list';
    matrixBoard.id = 'comparison-board';
    matrixBoard.before(matrixList);
    const matrixToggle = element('button', 'View as list', 'library-inline');
    matrixToggle.type = 'button';
    matrixToggle.setAttribute('aria-controls', 'comparison-list comparison-board');
    page.querySelector('.matrix-controls').append(matrixToggle);
    function showList(list) {
      matrixBoard.hidden = list;
      matrixList.hidden = !list;
      matrixToggle.textContent = list ? 'Show chart' : 'Show list';
    }
    const narrow = matchMedia('(max-width: 690px)');
    showList(narrow.matches);
    narrow.addEventListener('change', event => showList(event.matches));
    matrixToggle.addEventListener('click', () => showList(matrixList.hidden));
  }

  function comparisonRows(entries, select) {
    matrixList.replaceChildren(...entries.map(([title, impact, effort], index) => {
      const button = element('button', '', 'library-row');
      button.type = 'button';
      button.dataset.entry = index;
      button.setAttribute('aria-controls', 'matrix-selection');
      const rating = (impact === 'higher' ? 'Higher potential impact' : 'Impact depends on local conditions') + ' · ' + (effort === 'less' ? 'Less effort' : 'More effort');
      button.append(element('strong', title), element('span', rating));
      button.addEventListener('click', () => select(entries[index], index, true));
      return button;
    }));
  }

  function restoreRecord() {
    if (!focusedRecord) return;
    recordMarker.replaceWith(focusedRecord);
    focusedRecord = null;
    recordMarker = null;
  }

  function recordView(record, origin, current) {
    const [owner, fallback, label] = recordContexts[record.dataset.libraryRecord];
    recordMarker = document.createComment('Library record position');
    record.before(recordMarker);
    focusedRecord = record;
    detail.dataset.recordType = record.dataset.libraryRecord;
    recordHeading.hidden = !record.dataset.phaseTitle;
    recordHeading.textContent = record.dataset.phaseTitle || '';
    detail.append(record);
    record.hidden = false;
    routeBack(back, origin, current, fallback, label);
    return { section: detail, owner };
  }

  function routeBack(node, origin, current, fallback, label) {
    const hasOrigin = Boolean(origin && origin !== current);
    node.href = '#' + (hasOrigin ? origin : fallback);
    node.textContent = hasOrigin ? 'Back' : label;
    if (hasOrigin) node.setAttribute('data-library-history-back', '');
    else node.removeAttribute('data-library-history-back');
  }

  function patientView(destination, selectedStage) {
    const overview = !patientTopics.contains(destination);
    patientOverview.hidden = !overview;
    patientTopics.hidden = overview;
    patientStageTitle.textContent = selectedStage?.querySelector('h3')?.textContent || 'Topics to explore';
    for (const stage of patientTopics.querySelectorAll('.stage')) {
      stage.classList.toggle('library-current-stage', stage === selectedStage);
    }
  }

  function topicName(article) { return names[article.id] || article.querySelector('.friction p').textContent; }
  function topicVisibility(article, visible) { topicLinks.get(article).hidden = !visible; }

  home();
  patient();
  const clinicBrowse = clinic();
  coach();
  resources();
  sourceCatalog();
  outcomes();
  comparison();
  main.append(detail);
  document.documentElement.classList.add('has-library-layout');

  return {
    clinicBrowse, comparisonRows, patientView, recordView, restoreRecord, routeBack, topicName, topicVisibility,
    homeExamplesVisible(visible) { homeExamples.hidden = !visible; },
    comparisonReturn(origin, current) {
      compareBack.hidden = !origin || origin === current || !origin.startsWith('endpoint-');
      routeBack(compareBack, origin, current, 'scope-overview', 'Start here');
    },
  };
})();
