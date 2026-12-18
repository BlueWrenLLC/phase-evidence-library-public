// The clinic workflow and the existing detailed reference pages share one hash router.
function createClinicLibrary(guidance, root) {
  const {
    legacy,
    refs,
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
  } = guidance;

  const main = root.querySelector("#clinic-main");
  const mast = root.querySelector(".mast");
  const legacyMain = document.getElementById("library-main");
  const legacyFooter = document.querySelector("body > .pe-footer");
  const live = root.querySelector("[role=status]");
  const absoluteURL = (url) =>
    url.startsWith("#") && location.protocol === "file:"
      ? "https://phase-evidence-library.nearbyjewel6.chatgpt.site/" + url
      : new URL(url, location.href).href;
  function referenceLink(label, url) {
    const internal = url.startsWith("#");
    if (!internal && !/^https?:/.test(url)) return safe(label);
    return (
      '<a class="link" href="' +
      safe(url) +
      '" ' +
      (internal ? "" : 'target="_blank" rel="noopener noreferrer"') +
      ">" +
      safe(label) +
      "</a>"
    );
  }

  const paths = {
    arrow: "M3 12h17m-7-7 7 7-7 7",
    back: "M21 12H4m7-7-7 7 7 7",
    next: "m9 6 6 6-6 6",
    out: "M5 19 19 5M7 5h12v12",
    book: "M2 5q5-2 10 1 5-3 10-1v15q-5-2-10 1-5-3-10-1ZM12 6v15",
    search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
    copy: "M9 9h12v13H9zM15 6V2H3v14h3",
    print: "M6 9V3h12v6M5 18H2V9h20v9h-3M6 15h12v7H6zM17 12h1",
    calendar: "M3 5h18v16H3zM8 2v6m8-6v6M3 11h18m-13 5 2 2 5-5",
    talk: "M5 4h14q3 0 3 3v8q0 3-3 3h-8l-6 4v-4q-3 0-3-3V7q0-3 3-3ZM7 9h10M7 13h6",
    user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-1a8 6 0 0 1 16 0v1",
    team: "M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-1q0-6 7-6t7 6v1M17 4q5 3 0 7m1 4q4 1 4 6",
    pin: "M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    form: "M8 4H4v18h16V4h-4M8 2h8v5H8ZM8 12h8M8 16h6",
    phone: "M6 3H3q-1 1 0 5 3 10 13 13 4 1 5 0v-5l-5-2-2 2q-5-2-6-6l2-2-2-5z",
    return: "M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v6l4 2",
    door: "M10 3h10v18H10M2 12h13M9 6l6 6-6 6",
    tick: "m4 12 5 5L20 6",
    down: "m6 9 6 6 6-6",
    folder: "M3 5h7l2 3h9v12H3ZM3 10h18",
    reset: "M4 5l16 15M20 5 4 20",
    clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 3",
    list: "M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1",
    heart: "M12 21C-8 8 7-3 12 7c5-10 20 1 0 14ZM4 12h5l2-3 2 6 2-3h5",
    map: "M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17",
  };
  const icon = (id, n = 17) =>
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="' +
    n +
    '" height="' +
    n +
    '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    paths[id] +
    '"/></svg>';
  const safe = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const b = (body, act, cls = "link", aria = "", more = "") =>
    '<button type="button" class="' +
    cls +
    '" data-go="' +
    act +
    '" ' +
    (aria ? 'aria-label="' + safe(aria) + '"' : "") +
    " " +
    more +
    ">" +
    body +
    "</button>";
  const link = referenceLink;
  const pill = (name, act, on) => b(name, act, "pill", "", 'aria-pressed="' + on + '"');
  const actionButton = (label, act, style = "link") => b(label, act, style);
  const sub = (s) => '<p class="upper">' + safe(s) + "</p>";
  const headline = (a, t, p = "") =>
    '<div class="title">' +
    sub(a) +
    "<h1>" +
    safe(t) +
    "</h1>" +
    (p ? '<p class="lede">' + safe(p) + "</p>" : "") +
    "</div>";
  const field = (h, p) => '<div class="field"><h3>' + safe(h) + "</h3><p>" + safe(p) + "</p></div>";
  const disclosure = (name, content) =>
    "<details><summary >" + name + icon("down") + "</summary>" + content + "</details>";
  const choose = (lab, key, items, n) =>
    '<label class="choose"><span>' +
    safe(lab) +
    '</span><select  data-set="' +
    key +
    '">' +
    items
      .map((o, k) => '<option value="' + k + '"' + (k === n ? " selected" : "") + ">" + safe(o) + "</option>")
      .join("") +
    "</select></label>";
  function header(active) {
    const choices = [
      ["home", "Library home", "#scope-overview"],
      ["journey", "Care journey", "#care-map"],
      ["practices", "Practice checks", "#practice-checks"],
      ["sources", "Evidence", "#study-notes"],
      ["compare", "Compare", "#compare"],
    ];
    return (
      '<header class="wrap"><a class="clinic-brand" href="#scope-overview" aria-label="PHASE Studio Evidence Library home"><span class="st-wordmark"><span class="st-phase">PHASE</span><span class="st-studio">Studio</span></span><span class="st-study">HPTN 096</span></a>' +
      '<nav id="clinic-menu" aria-label="Evidence Library">' +
      choices
        .map(
          ([k, t, hash]) =>
            '<a href="' +
            hash +
            '" class="navitem" ' +
            (k === active ? 'aria-current="page"' : "") +
            ">" +
            t +
            "</a>",
        )
        .join("") +
      "</nav>" +
      '<a class="planlink" href="#my-plan" ' +
      (active === "plans" ? 'aria-current="page"' : "") +
      ">" +
      icon("folder", 18) +
      "My plan" +
      (s.plan ? '<span class="dot" aria-hidden="true"></span>' : "") +
      "</a>" +
      '<button type="button" data-go="menu" aria-label="Library menu" aria-controls="clinic-menu" aria-expanded="false" class="hamburger">' +
      icon("list", 24) +
      "</button></header>"
    );
  }
  function foot() {
    return (
      '<footer><div class="wrap"><span>PHASE Evidence Library · HPTN 096</span>' +
      referenceLink("All tools and studies", "#resources") +
      referenceLink("Use with ALL", "#coach") +
      referenceLink("All outcomes", "#care-outcomes") +
      referenceLink("Suggest a topic", "#suggest-topic") +
      referenceLink("About HPTN 096", "#protocol") +
      "</div></footer>"
    );
  }

  const searchBox = (which, q, ph) =>
    '<form data-search="' +
    which +
    '" class="searchbar">' +
    icon("search", 21) +
    '<input type="search" aria-label="' +
    (which === "evidence" ? "Search evidence" : "Search clinic problems") +
    '" autocomplete="off" placeholder="' +
    safe(ph) +
    '" maxlength="100" value="' +
    safe(q) +
    '"><button  aria-label="Search" type="submit">' +
    "Search" +
    "</button></form>";
  const picture = () =>
    '<img src="./assets/clinic-welcome.jpg" width="1050" height="700" alt="A patient and a staff member talking at a clinic reception desk">';
  function motif(i) {
    const drawings = [
      "M12 34q2-11 14-11t14 11M32 14a6 6 0 1 1-12 0 6 6 0 1 1 12 0M38 11q9 4 8 14t-12 14l-7 1m5-6-5 6 7 4M12 30q-6-12 4-18",
      "M7 39V15l15-7 15 7v8M16 40V24h10v15M4 40h25M11 19h2m13 0h2M32 32h16m-6-6 6 6-6 6",
      "M9 8h30q4 0 4 4v17q0 4-4 4H25l-10 8v-8H9q-4 0-4-4V12q0-4 4-4ZM14 17h20m-20 7h9M35 41l4 4 8-10",
    ];
    return (
      '<svg class="mot m' +
      i +
      '" viewBox="0 0 53 50" width="54" height="50" aria-hidden="true"><path fill="var(--tint)" d="M6 21Q12-1 30 4T46 31Q39 50 17 43T6 21"/><path d="' +
      drawings[i] +
      '" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    );
  }
  const mainExamples = () =>
    '<div class="examples">' +
    special
      .map((id, i) =>
        b(
          '<span class="exTop">' +
            motif(i) +
            "</span><strong>" +
            person(id) +
            '</strong><span class="meta">' +
            names[features[id].l] +
            "</span>",
          "open:" + id,
          "case",
          "Open guide · " + nice(id),
        ),
      )
      .join("") +
    "</div>";
  const startCheck = () =>
    '<div class="checklist">' +
    [1, 2, 3]
      .map((j) =>
        b(
          '<span class="sq">' +
            icon(["", "pin", "heart", "form"][j], 20) +
            "</span><span><strong>" +
            names[j] +
            "</strong><small>" +
            tagline[j] +
            "</small></span>" +
            icon("next", 20),
          "check:" + j,
          "checkrow",
        ),
      )
      .join("") +
    "</div>";
  function home() {
    return (
      '<div class="hero st-hero"><div class="welcome"><div class="intro">' +
      sub("Evidence Library") +
      "<h1>What’s getting in <br>the way of <em>care?</em></h1><p>Explore barriers to HIV prevention and care for Black MSM in the South. Find a change your clinic can test.</p>" +
      searchBox("start", "", "Try “same doctor”") +
      '<div class="quick">' +
      actionButton("Browse all 53 problems", "journey") +
      '</div></div><div class="photo">' +
      picture() +
      "</div></div></div>" +
      '<div class="wrap lower">' +
      (s.plan
        ? '<div class="resume">' +
          icon("form") +
          "<span>Continue your plan</span>" +
          actionButton(s.plan.label, "plans") +
          "</div>"
        : "") +
      '<div class="split"><h2>Does this sound familiar?</h2><span class="muted">Illustrative patient questions</span></div>' +
      mainExamples() +
      '<section class="start"><div>' +
      sub("Practice checks") +
      "<h2>Start with an outcome</h2><p>Bring four questions to your next huddle. Find one step your team wants to improve.</p></div>" +
      startCheck() +
      "</section>" +
      '<section class="last"><div class="split"><h2>Follow the care journey</h2>' +
      actionButton("See both perspectives", "journey") +
      "</div>" +
      rail(-1, "stage") +
      "</section></div>"
    );
  }
  const rail = (current, cmd) =>
    '<div class="rail">' +
    steps
      .map((st, i) =>
        b(
          "<span>" + icon(journeyIcons[i], 20) + "</span>" + st,
          cmd + ":" + i,
          "stop",
          st,
          'aria-pressed="' + (i === current) + '"',
        ),
      )
      .join("") +
    "</div>";
  function crumbs() {
    if (!s.prev.length) return "";
    const last = s.prev.at(-1),
      title =
        {
          home: "Home",
          journey: "Care journey",
          guide: "Problem guide",
          sources: "Evidence",
          check: "Practice check",
          practices: "Practice checks",
          plan: "Test plan",
          ready: "Huddle brief",
          review: "Review",
          plans: "My plan",
          study: "Study notes",
        }[last.v] || "Back";
    return '<div class="crumbs">' + b("Back to " + title, "back") + "</div>";
  }
  const term = (v) =>
    v
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .split(" ")
      .filter(
        (t) =>
          t.length > 1 &&
          ![
            "the",
            "in",
            "how",
            "to",
            "can",
            "my",
            "get",
            "me",
            "an",
            "again",
            "we",
            "have",
            "they",
            "our",
            "see",
            "who",
            "and",
            "want",
            "for",
            "is",
            "would",
            "don",
            "about",
            "was",
            "but",
            "you",
            "it",
            "are",
            "do",
            "be",
          ].includes(t),
      );
  const hits = (txt, q) => term(q).every((k) => txt.toLowerCase().includes(k));
  function filtered() {
    return all.filter(
      (e) =>
        (s.step < 0 || e.stage === s.step) &&
        (!s.out || e.outcomes.includes(s.out)) &&
        hits(
          [
            nice(e.key),
            e.title,
            e.description,
            stems[e.key],
            stages[e.stage],
            guides[e.group].aliases,
            guides[e.group].options.map((option) => option.owner).join(" "),
          ].join(" "),
          query,
        ),
    );
  }
  const noMatches = (type) =>
    '<div class="blank"><h2>No matches here</h2><p>Try fewer words or clear your filters.</p>' +
    b("Clear search and filters", type, "secondary") +
    " " +
    (type === "ereset" ? link("Search all clinic tools", "#resources") : "") +
    "</div>";
  function listings() {
    const list = filtered(),
      n = list.length;
    return (
      '<div class="split resultline"><strong>' +
      n +
      " problem" +
      (n === 1 ? "" : "s") +
      "</strong>" +
      (query || s.out || s.step !== -1
        ? b("Show all 53", "clear")
        : "<span>Grouped by stage, without ranking</span>") +
      "</div>" +
      (n
        ? stages
            .map((stage, i) => {
              const a = list.filter((x) => x.stage === i);
              if (!a.length) return "";
              return (
                '<section class="station"><h2>' +
                icon(journeyIcons[i], 22) +
                stage +
                '</h2><div class="lanes">' +
                [true, false]
                  .map((pt) => {
                    const side = a.filter((e) => e.patient === pt);
                    return (
                      "<div><h3>" +
                      icon(pt ? "user" : "team") +
                      (pt ? "Patient experience" : "Clinic workflow") +
                      "</h3>" +
                      (side.length
                        ? side
                            .map((e) => b(safe(person(e.key)) + icon("next", 15), "open:" + e.key, "entry"))
                            .join("")
                        : '<p class="none">No matching examples on this side.</p>') +
                      "</div>"
                    );
                  })
                  .join("") +
                "</div></section>"
              );
            })
            .join("")
        : noMatches("clear"))
    );
  }
  function journey() {
    return (
      headline(
        "Care journey",
        "Where does care get harder?",
        "See the same visit from both sides. Select a step to focus on it, or explore all seven. Outcomes help you find examples and do not rank their impact.",
      ) +
      rail(s.step, "stage") +
      '<div class="filters">' +
      searchBox("find", query, "Find a problem") +
      choose("Outcome", "out", names, s.out) +
      '</div><div class="results">' +
      listings() +
      '</div><div class="alt">' +
      link("Explore the detailed care journey", "#care-journey") +
      link("Search all clinic tools", "#resources") +
      "</div>"
    );
  }
  function practice() {
    return (
      headline(
        "Practice checks",
        "What are you trying to improve?",
        "Review four practices together. Use recent examples and a patient partner’s perspective to choose where to start.",
      ) +
      startCheck() +
      '<div class="alt">' +
      actionButton("Start with a patient or clinic problem instead", "journey") +
      link("All study outcomes", "#care-outcomes") +
      "</div>"
    );
  }
  const status = ["Choose an answer", "Reliably", "Sometimes", "Rarely", "Unsure", "Not applicable"];
  function check() {
    const l = s.lens,
      vals = s.answers[l - 1];
    return (
      headline("Practice check  /  Four questions", names[l], tagline[l]) +
      '<p class="briefhint">Think about ten recent cases, including ones that stalled. Keep patient details out of the library. There’s no score.</p>' +
      '<div class="qrows">' +
      qsets[l]
        .map(
          ([q, localCheck], i) =>
            '<div class="qrow"><span class="num">' +
            (i + 1) +
            "</span><div><h3>" +
            safe(q) +
            "</h3>" +
            disclosure("What to look for", "<p>" + safe(localCheck) + "</p>") +
            "</div><div>" +
            choose("How often?", "ans" + i, status, vals[i]) +
            b("Explore this step", "focus:" + i, "link", "Explore this step · " + checkNames[l][i]) +
            "</div></div>",
        )
        .join("") +
      "</div>" +
      '<div class="decide">' +
      decision() +
      "</div>" +
      endpoint(l) +
      sourceShort(l) +
      '<div class="alt">' +
      actionButton("Browse related problems", "relate:" + l) +
      link("Compare approaches in the library", "#compare-" + topics[l]) +
      "</div>"
    );
  }
  function decision() {
    const l = s.lens,
      vals = s.answers[l - 1],
      gaps = vals.map((v, i) => ([2, 3, 4].includes(v) ? i : -1)).filter((i) => i !== -1);
    return (
      "<h3>" +
      (gaps.length ? "Which step should we work on?" : "What does the team want to understand?") +
      "</h3><p>" +
      (gaps.length
        ? "These are the steps you marked sometimes, rarely or unsure. Choose one to explore together."
        : "Choose any step above, or ask a patient partner what these questions missed.") +
      '</p><div class="choices">' +
      gaps.map((i) => actionButton(checkNames[l][i], "focus:" + i, "secondary")).join("") +
      (l === 2 ? actionButton("Seeing a familiar clinician", "open:returning3", "secondary") : "") +
      actionButton("Other barriers", "relate:" + l) +
      "</div>"
    );
  }
  const endpoint = (l) =>
    disclosure(
      "How HPTN 096 measures " +
        names[l].replace("HIV care retention", "retention in HIV care").replace("Facility", "facility"),
      "<p>" + safe(metric(l)) + "</p><p>" + terms + "</p>" + link("Study protocol · Table 5", legacy.src[3]),
    );
  const sourceShort = (l) =>
    '<div class="sourceShort">' +
    icon("book") +
    b("Evidence behind these questions", "studies:" + l) +
    "</div>";
  const brief = (t, k) => b(safe(t), "detail:" + k, "citation");
  function responsePanel(a, id) {
    const k = guides[get(id)?.group],
      r = a.related?.[0];
    let text = "";
    if (a.why.length) text = a.why.map(([p, t, i]) => "<p>" + safe(p) + " " + brief(t, i) + "</p>").join("");
    else if (k) {
      text =
        "<p>" +
        safe(a.basis || r?.[2] || a.observation) +
        "</p>" +
        b(
          a.basis || r?.[2] ? "Evidence and limits" : "Inspect the supporting guide",
          "studies:0",
          "citation",
        );
    } else {
      text =
        "<p>" +
        {
          1: "Referral studies suggest that active introductions and follow-up can help some people get to a visit.",
          2: "In a six-clinic trial, people offered a package of personal contacts attended more consistently. The effect of this one step is unknown.",
          3:
            id === "invite"
              ? "CDC guidance supports making information about PrEP routine. Check locally how a private invitation feels."
              : "A trial that combined remote access, testing and support suggests there is value in checking the number of trips.",
        }[a.l] +
        "</p>" +
        brief("Read the evidence", id === "invite" ? 8 : id === "trips" ? 6 : citations[a.l][0]);
    }
    return (
      '<aside class="reason"><h3>' +
      icon("book", 18) +
      (!a.why.length && k && !a.basis && !r?.[2] ? "What to look for locally" : "Why this might matter") +
      "</h3>" +
      text +
      "</aside>"
    );
  }
  function guide() {
    const a = optionsFor(s.id),
      e = get(s.id),
      l = topicFor(s.id);
    return (
      '<div class="guide">' +
      headline(
        e
          ? stages[e.stage] +
              "  /  " +
              (special.includes(s.id)
                ? "Patient example"
                : e.patient
                  ? "Patient experience"
                  : "Clinic workflow")
          : names[l] + "  /  Practice example",
        person(s.id),
      ) +
      '<div class="understand"><div>' +
      field("Observation", a.desc) +
      field("Possible unmet need", a.need) +
      "</div>" +
      responsePanel(a, s.id) +
      "</div>" +
      '<div class="ask"><div>' +
      icon("talk", 23) +
      "</div><section><h3>Ask together</h3><h2>“" +
      safe(a.ask) +
      "”</h2><p>" +
      safe(a.prompt) +
      "</p></section></div>" +
      '<div class="split"><h2>Changes to try</h2><span>Choose a local test based on what you hear.</span></div><div class="versions v' +
      a.versions.length +
      '">' +
      a.versions
        .map(
          (p, i) =>
            '<div class="opt"><div><h3>' +
            safe(p.heading) +
            "</h3><p><b>" +
            safe(p.owner) +
            "</b> · " +
            safe(p.act) +
            "</p></div>" +
            field("What to check", "“" + p.check + "”") +
            field("What to measure", p.short) +
            b("Plan this test", "pick:" + i, "primary", "Plan this test · " + p.owner + " · " + p.heading) +
            "</div>",
        )
        .join("") +
      "</div>" +
      '<div class="alt">' +
      b("Something else or unsure?", "pick:9") +
      b(icon("book") + "Evidence and limits", "studies:0") +
      "</div>" +
      (e
        ? '<div class="more">' +
          actionButton("See this point in the care journey", "context:" + e.stage) +
          link("Original clinic guide", e.guide) +
          "</div>"
        : "") +
      "</div>"
    );
  }
  function sourceCard(r, flag = false) {
    return (
      '<article class="source' +
      (flag ? " chosen" : "") +
      '">' +
      sub(r[1] || "Study") +
      "<h3>" +
      safe(r[0]) +
      "</h3>" +
      (r[2] ? "<p>" + safe(r[2]) + "</p>" : "") +
      link("Read source", r[3]) +
      (r[4] ? '<details class="study-authors"><summary>Authors include</summary><p>' + safe(r[4].replaceAll("; ", ", ")) + "</p></details>" : "") +
      "</article>"
    );
  }
  function studies() {
    const l = s.study,
      context = s.origin ? optionsFor(s.origin) : null;
    const order = [...new Set([...(s.highlight >= 0 ? [s.highlight] : []), ...citations[l]])];
    const group = context?.related || [];
    return (
      headline(
        names[l] + "  /  Evidence",
        "What does the research tell us?",
        s.origin && special.includes(s.origin)
          ? "These studies suggest questions to ask. The exact changes in this guide are proposals for local testing."
          : "Consider who took part, what was tested and which result was measured.",
      ) +
      (group.length
        ? "<h2>Related to this problem</h2>" +
          group.map((r) => sourceCard(r)).join("") +
          '<h2 class="mt">Wider outcome evidence</h2>'
        : "") +
      order.map((i) => sourceCard(evidence[i], s.highlight === i)).join("") +
      endpoint(l) +
      b("Return to previous page", "back", "secondary")
    );
  }
  function entries() {
    const allRefs = s.filter
      ? citations[s.filter].map((i) => evidence[i])
      : [...evidence, ...refs.filter((r) => !evidence.some((v) => v[3] === r[3]))];
    const matches = allRefs.filter((r) => hits([...r.slice(0, 3), r[4] || ""].join(" "), refQuery)),
      n = matches.length;
    return (
      '<div class="split resultline"><b>' +
      n +
      " source" +
      (n === 1 ? "" : "s") +
      "</b><span>" +
      (s.filter ? "Selected reading for this outcome" : "Study notes and guidance") +
      "</span></div>" +
      (n
        ? matches
            .slice(0, s.limit)
            .map((r) => sourceCard(r))
            .join("") + (s.limit < n ? b("Show more sources" + icon("down"), "more", "secondary") : "")
        : noMatches("ereset"))
    );
  }
  function sources() {
    return (
      headline(
        "Evidence",
        "Look up a study or a topic",
        "Check the setting, the finding and its limits before choosing a local change.",
      ) +
      '<div class="filters">' +
      searchBox("evidence", refQuery, "Find a study") +
      choose("Selected reading", "filter", ["All sources", ...names.slice(1)], s.filter) +
      '</div><div class="results">' +
      entries() +
      '</div><div class="alt">' +
      link("Full library and methods", "#resources") +
      actionButton("Review a practice", "practices") +
      "</div>"
    );
  }

  const initial = () => ({
    v: "home",
    prev: [],
    id: "returning3",
    lens: 2,
    step: -1,
    out: 0,
    filter: 0,
    limit: 8,
    answers: Array.from({ length: 3 }, () => [0, 0, 0, 0]),
    origin: "",
    study: 2,
    highlight: -1,
    plan: null,
    draft: null,
  });
  let s = initial(),
    query = "",
    refQuery = "";
  const topicFor = (id) => (s.out && get(id)?.outcomes.includes(s.out) ? s.out : optionsFor(id).l);
  const selected = (id, j) => (j === 9 ? unknown : optionsFor(id).versions[j]);
  const teams = [
    "Clinic Champion",
    "Scheduling lead",
    "Care coordinator",
    "Referral coordinator",
    "Clinical lead",
    "Front desk lead",
    "Patient partner and Champion",
  ];
  const times = ["Next team huddle", "In one week", "In two weeks", "In four weeks"];
  const places = ["One clinic session", "One care team", "One referral partner", "One service location"];
  const ownerOptions = (d) => [...new Set([selected(d.id, d.j).owner, ...teams])];
  const unitText = (d) => "The next five " + selected(d.id, d.j).unit + " · " + places[d.place].toLowerCase();
  function draft(id, j) {
    const p = selected(id, j);
    return { id, j, label: p.title, owner: 0, time: 0, place: 0, l: topicFor(id), learn: -1, next: -1 };
  }
  function worksheet(d) {
    const a = optionsFor(d.id),
      p = selected(d.id, d.j);
    return [
      ["Problem", a.desc],
      ["Possible need", d.j === 9 ? "Confirm what matters before choosing a change." : a.need],
      ["Ask together", a.ask],
      ["Change to try", p.act],
      ["Who will lead", ownerOptions(d)[d.owner]],
      ["Where to start", unitText(d)],
      ["At the point of care", p.tool],
      ["Check with the patient", p.check],
      ["Measure locally", p.measure],
      ["Watch for", p.watch],
      [
        "When to review",
        times[d.time] + ". Use aggregate counts only. Separate declined, pending and unknown outcomes.",
      ],
      [
        "Connection to " + names[d.l],
        metric(d.l) + " This small test does not establish impact on the study outcome.",
      ],
    ];
  }
  function plan() {
    const d = s.draft,
      p = selected(d.id, d.j);
    return (
      headline(
        "Plan a local test  /  " + names[d.l],
        d.label,
        "Agree who will try this, where to start and when to review it.",
      ) +
      '<div class="planfields">' +
      choose("Who will lead", "owner", ownerOptions(d), d.owner) +
      choose("Where to start", "place", places, d.place) +
      choose("When to review", "time", times, d.time) +
      "</div>" +
      '<div class="ask compact"><div>' +
      icon("form", 22) +
      "</div><section><h3>The next five " +
      safe(p.unit) +
      "</h3><p>" +
      safe(p.act) +
      "</p></section></div>" +
      '<div class="planparts">' +
      field("What to do", p.tool) +
      field("Check with the patient", p.check) +
      field("How to measure", p.measure) +
      field("Watch for", p.watch) +
      "</div>" +
      '<div class="alt">' +
      b("Evidence and limits", "studies:0") +
      actionButton("Prepare huddle brief", "save", "primary") +
      '</div><p class="muted">' +
      (s.plan && (s.plan.id !== d.id || s.plan.j !== d.j)
        ? "Preparing this brief will replace your current plan in this tab. "
        : "") +
      "Plans are for your team. Keep all personal details in approved clinic systems.</p>"
    );
  }
  function emptyPlan() {
    return (
      headline(
        "My plan",
        "Choose a change with your team",
        "Open a problem and select “Plan this test” to bring a question, an owner and a measure to your huddle.",
      ) +
      mainExamples() +
      '<div class="alt">' +
      actionButton("All 53 problems", "journey") +
      actionButton("Check our practices", "practices") +
      "</div>"
    );
  }
  function clipboardText(d) {
    const a = optionsFor(d.id),
      links = [...(a.related || []), ...citations[d.l].map((i) => evidence[i]), evidence[9]];
    return [
      "PHASE  /  Action Learning Launch",
      d.label,
      ...worksheet(d).map(([k, t]) => k + " — " + t),
      ...(d.learn >= 0 && d.next >= 0
        ? ["Huddle reflection — " + learning[d.learn], "Next decision — " + decisions[d.next], advice(d)]
        : []),
      "Supporting sources",
      ...links.map((r) => r[0] + " · " + absoluteURL(r[3])),
    ].join(String.fromCharCode(10, 10));
  }
  function ready() {
    const d = s.plan;
    if (!d) return emptyPlan();
    const p = selected(d.id, d.j),
      w = worksheet(d);
    return (
      '<section class="brief">' +
      headline("Team huddle brief  /  " + names[d.l], d.label) +
      '<p class="storage" role="status">' +
      storageMessage +
      '</p><div class="actions">' +
      b(icon("copy") + "Copy for ALL", "copy", "primary") +
      b(icon("print") + "Print brief", "print", "secondary") +
      b("Edit plan", "edit", "secondary") +
      actionButton("Review the test", "review", "link push") +
      "</div>" +
      '<div class="copytext" hidden><p role="status"></p><textarea aria-label="Huddle brief for Action Learning Launch" rows="5" readonly>' +
      safe(clipboardText(d)) +
      "</textarea></div>" +
      '<div class="lineup">' +
      [w[4], w[5], w[10]].map(([l, v], i) => field(l, i === 2 ? times[d.time] : v)).join("") +
      "</div>" +
      '<div class="ask"><div>' +
      icon("talk", 21) +
      "</div><section><h3>Ask together</h3><h2>“" +
      safe(w[2][1]) +
      "”</h2><p>" +
      safe(w[0][1]) +
      "</p></section></div>" +
      '<div class="planparts">' +
      [
        w[3],
        w[6],
        w[7],
        w[8],
        w[9],
        [
          "At the next huddle",
          "How many wanted the change? How many received it? What happened next? Keep pending, declined and unknown outcomes separate.",
        ],
      ]
        .map((r) => field(...r))
        .join("") +
      "</div>" +
      (d.next >= 0
        ? '<div class="decide">' +
          sub("Your huddle decision") +
          "<h2>" +
          safe(decisions[d.next]) +
          "</h2><p>" +
          safe(learning[d.learn]) +
          " " +
          safe(advice(d)) +
          "</p></div>"
        : "") +
      '<div class="printonly">' +
      field(...w[11]) +
      "<p>" +
      [...(optionsFor(d.id).related || []), ...citations[d.l].map((i) => evidence[i]), evidence[9]]
        .map((v) => safe(v[0] + " · " + absoluteURL(v[3])))
        .join("<br>") +
      "</p></div>" +
      '<div class="alt">' +
      b(icon("book") + "Evidence and limits", "studies:0") +
      b("Revisit the problem", "revisit") +
      "</div>" +
      endpoint(d.l) +
      '<div class="endnote">' +
      icon("folder", 22) +
      "<div><h3>Take this to Action Learning Launch (ALL)</h3><p>Copy the brief into your team’s Develop Snapshot or Pilot Planning Summary. Nothing has been sent to PHASE Studio.</p>" +
      link("Open the ALL Develop guide", "#all-develop") +
      " · " +
      link("Pilot planning", "#all-deliver") +
      "</div></div></section>"
    );
  }
  const learning = [
    "It helped, with no concerns reported",
    "There was a trade-off or a new problem",
    "Some outcomes are still unknown",
    "The change did not meet the need",
  ];
  const decisions = ["Try another round", "Adapt the test", "Pause and listen"];
  const advice = (d) => {
    const p = selected(d.id, d.j);
    const why = [
      "Check whether the result holds for other shifts and patients.",
      "Ask who carried the extra burden. " + p.watch,
      "Follow up on missing feedback before drawing a conclusion.",
      "Revisit the need with a patient partner.",
    ][d.learn];
    return (
      why +
      " " +
      [
        "Repeat the same measure with another five relevant cases.",
        "Change one part of the plan with your team and keep the same measure where appropriate.",
        "Ask what would make the next step more useful.",
      ][d.next]
    );
  };
  function review() {
    const d = s.plan,
      p = selected(d.id, d.j);
    const story =
      d.id === "returning3" && d.j === 0
        ? [
            "Five people chose the requested clinician.",
            "Three saw that clinician, one chose an earlier alternative and one visit is still pending. One of the three said the extra wait was difficult.",
            "Would we still call that a success if seeing the right person meant waiting too long?",
          ]
        : d.id === "returning3" && d.j === 1
          ? [
              "Five people wanted a handoff.",
              "Three said it saved retelling, one still repeated their history and one has not replied.",
              "What did the clinician need to know, and was it shared with permission?",
            ]
          : d.id === "book4" && d.j !== 9
            ? [
                "Five people accepted a referral.",
                "Four requests reached scheduling. Three people booked a visit. Two attended here and one visit is still ahead.",
                "Which step do we understand least?",
              ]
            : d.id === "consult8" && d.j !== 9
              ? [
                  "Five people wanted to discuss PrEP.",
                  "Two received a prescription, one chose to wait, one is awaiting review and one outcome is unknown.",
                  "Which requests still need a response?",
                ]
              : [
                  "Five opportunities to try the change.",
                  "The team tried the change three times, one person declined and one outcome is unknown.",
                  "What else would we need to hear from patients?",
                ];
    return (
      headline(
        "Next huddle  /  " + d.label,
        "What did your team learn?",
        "Use your team’s own approved records. Keep names, notes and individual results out of the library.",
      ) +
      '<div class="planparts">' +
      field("Review the measure", p.measure) +
      field("Check for unintended effects", p.watch) +
      "</div>" +
      disclosure(
        "Rehearse with a fictional example",
        '<div class="scenario">' + field(story[0], story[1]) + "<p><b>" + story[2] + "</b></p></div>",
      ) +
      '<h2 class="mt">What best describes the result?</h2><div class="learning">' +
      learning.map((o, i) => pill(o, "learn:" + i, d.learn === i)).join("") +
      "</div>" +
      (d.learn < 0
        ? ""
        : '<h2 class="mt">What will the team do?</h2><div class="choices">' +
          decisions.map((o, i) => pill(o, "next:" + i, d.next === i)).join("") +
          "</div>") +
      (d.next < 0
        ? ""
        : '<div class="decide"><h3>' +
          decisions[d.next] +
          "</h3><p>" +
          safe(advice(d)) +
          '</p><div class="choices">' +
          actionButton("See updated brief", "ready", "primary") +
          actionButton("Revisit the options", "revisit", "secondary") +
          "</div></div>") +
      '<div class="alt">' +
      b("Back to my plan", "ready") +
      b("Find another problem", "journey") +
      "</div>"
    );
  }
  const screens = {
    home,
    journey,
    practices: practice,
    check,
    guide,
    plan,
    ready,
    plans: ready,
    review,
    sources,
    study: studies,
  };

  // Only stable public catalogue IDs enter URLs. Search terms and practice answers stay in memory.
  const savedKey = "phase-clinic-plan-v1";
  let storageMessage = "Your plan is saved for this tab. Closing the tab ends the session.";
  const memory = new Map();
  let currentKey = 0,
    currentRoute = "",
    serial = Date.now();
  const say = (t) => {
    live.textContent = t;
  };
  function validOption(id, j) {
    return (get(id) || Object.hasOwn(features, id)) && Number.isInteger(j) && !!selected(id, j);
  }
  function readPlan() {
    try {
      const d = JSON.parse(sessionStorage.getItem(savedKey));
      if (!d || !validOption(d.id, d.j)) return null;
      const p = draft(d.id, d.j);
      for (const [key, set] of Object.entries({
        place: places,
        time: times,
        owner: ownerOptions(d),
        l: names,
        learn: learning,
        next: decisions,
      })) {
        if (Number.isInteger(d[key]) && set[d[key]]) p[key] = d[key];
      }
      if (p.learn < 0) p.next = -1;
      return p;
    } catch {
      return null;
    }
  }
  function cache() {
    try {
      sessionStorage.setItem(savedKey, JSON.stringify(s.plan));
      if (sessionStorage.getItem(savedKey) !== JSON.stringify(s.plan)) throw Error();
      storageMessage = "Saved in this tab. To keep the plan, copy or print it before closing the tab.";
    } catch {
      storageMessage = "Tab storage is unavailable. Copy or print this plan before reloading.";
    }
  }
  s.plan = readPlan();
  const simple = {
    home: "scope-overview",
    journey: "care-map",
    practices: "practice-checks",
    sources: "study-notes",
    plans: "my-plan",
    ready: "my-plan",
    review: "review-test",
  };
  function address(v, a) {
    if (v === "guide") return "problem-" + a.id;
    if (v === "plan") return "test-" + a.draft.id + "-" + a.draft.j;
    if (v === "study")
      return (
        "research-" + a.study + "-" + (a.origin || "topic") + "-" + (a.highlight >= 0 ? a.highlight : "all")
      );
    if (v === "check") return "practice-" + topics[a.lens];
    return simple[v];
  }
  function readAddress(route) {
    if (!route) return { v: "home" };
    for (const [v, u] of Object.entries(simple))
      if (u === route) return { v: v === "review" && !s.plan ? "plans" : v };
    let m = route.match(/^problem-([a-z0-9]+)$/);
    if (m && validOption(m[1], 0)) return { v: "guide", id: m[1] };
    m = route.match(/^practice-(reach|ret|rx)$/);
    if (m) return { v: "check", lens: topics.indexOf(m[1]) };
    m = route.match(/^test-([a-z0-9]+)-([0-9])$/);
    if (m && validOption(m[1], +m[2])) return { v: "plan", id: m[1], draft: draft(m[1], +m[2]) };
    m = route.match(/^research-([123])-([a-z0-9]+)-(all|[0-9])$/);
    if (m && (m[2] === "topic" || validOption(m[2], 0)))
      return {
        v: "study",
        study: +m[1],
        origin: m[2] === "topic" ? "" : m[2],
        highlight: m[3] === "all" ? -1 : +m[3],
      };
    return null;
  }
  const remember = () => {
    if (!currentKey) return;
    const { prev, id, lens, step, out, filter, origin, study, highlight, limit, draft } = s;
    memory.set(currentKey, {
      route: currentRoute,
      query,
      refQuery,
      view: {
        prev,
        id,
        lens,
        step,
        out,
        filter,
        origin,
        study,
        highlight,
        limit,
        draft: draft ? { ...draft } : null,
      },
    });
    if (memory.size > 50) memory.delete(memory.keys().next().value);
  };
  function render(scroll) {
    const content = screens[s.v]();
    const tab =
      {
        journey: "journey",
        check: "practices",
        practices: "practices",
        guide: s.prev.at(-1)?.v === "check" ? "practices" : "journey",
        sources: "sources",
        study: "sources",
        home: "home",
      }[s.v] || "plans";
    mast.innerHTML = header(tab);
    main.innerHTML =
      (s.v === "home" ? content : '<div class="wrap inner">' + crumbs() + content + "</div>") + foot();
    const h = main.querySelector("h1");
    document.title = s.v === "home" ? "PHASE Evidence Library" : h.textContent + " · PHASE Evidence Library";
    if (scroll) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }
  function show(requested, scroll) {
    const point = readAddress(requested);
    mast.classList.remove("expanded");
    if (!point) {
      currentKey = 0;
      currentRoute = "";
      main.hidden = true;
      legacyMain.hidden = false;
      legacyFooter.hidden = false;
      mast.innerHTML = header(
        requested.startsWith("compare")
          ? "compare"
          : requested.startsWith("journey-") || requested === "care-journey"
            ? "journey"
            : "sources",
      );
      document.title = "PHASE Evidence Library";
      return false;
    }
    main.hidden = false;
    legacyMain.hidden = true;
    legacyFooter.hidden = true;
    const state = history.state?.clinic;
    const record = state && memory.get(state.key);
    const snapshot = record?.route === requested ? record : null;
    currentRoute = requested;
    currentKey = snapshot ? state.key : ++serial;
    if (!snapshot) history.replaceState({ clinic: { key: currentKey } }, "");
    query = snapshot?.query || "";
    refQuery = snapshot?.refQuery || "";
    s = { ...initial(), answers: s.answers, plan: s.plan, ...point, ...snapshot?.view };
    if (!snapshot && point.v === "plan" && s.plan?.id === s.id && s.plan.j === s.draft.j)
      s.draft = { ...s.plan };
    render(scroll && (!!requested || !!snapshot));
    remember();
    return true;
  }
  function into(v, extra = {}) {
    mast.classList.remove("expanded");
    remember();
    const url = address(v, extra);
    const previous = s.v;
    const old = { ...s };
    const key = ++serial;
    currentKey = key;
    currentRoute = url;
    history.pushState({ clinic: { key } }, "", "#" + url);
    s = { ...initial(), answers: old.answers, plan: old.plan, prev: [{ v: previous }], v, ...extra };
    if (v === "journey") query = extra.search || "";
    if (v === "sources") refQuery = "";
    remember();
    render(true);
  }
  function updateResults() {
    const isRef = s.v === "sources";
    main.querySelector(".results").innerHTML = isRef ? entries() : listings();
    say(main.querySelector(".resultline").textContent);
    remember();
  }
  function navigate(cmd) {
    const [k, n] = cmd.split(":"),
      i = Number(n);
    if (k === "menu") {
      const ctrl = mast.querySelector(".hamburger"),
        open = ctrl.getAttribute("aria-expanded") === "false";
      ctrl.setAttribute("aria-expanded", String(open));
      mast.classList.toggle("expanded", open);
      return;
    }
    mast.classList.remove("expanded");
    if (k === "back") {
      if (s.prev.length) history.back();
      else into("home");
      return;
    }
    if (k === "journey" || k === "clear" || k === "stage" || k === "context" || k === "relate") {
      if ((k === "stage" || k === "clear") && s.v === "journey") {
        s.step = k === "clear" || s.step === i ? -1 : i;
        if (k === "clear") {
          query = "";
          s.out = 0;
        }
        render(false);
        remember();
        say(main.querySelector(".resultline").textContent);
        main
          .querySelector(k === "clear" ? "input" : '[data-go="stage:' + i + '"]')
          .focus({ preventScroll: true });
        return;
      }
      into("journey", { step: ["stage", "context"].includes(k) ? i : -1, out: k === "relate" ? i : 0 });
      return;
    }
    if (k === "open") {
      into("guide", { id: n, out: s.out });
      return;
    }
    if (k === "check") {
      into("check", { lens: i });
      return;
    }
    if (k === "focus") {
      into("guide", { id: checkRoutes[s.lens][i], out: s.lens });
      return;
    }
    if (k === "pick") {
      into("plan", {
        id: s.id,
        draft: s.plan && s.plan.id === s.id && s.plan.j === i ? { ...s.plan } : draft(s.id, i),
      });
      return;
    }
    if (k === "studies" || k === "detail") {
      const id =
        s.v === "guide"
          ? s.id
          : s.v === "plan"
            ? s.draft.id
            : ["ready", "plans"].includes(s.v)
              ? s.plan.id
              : "";
      into("study", {
        study: id ? (s.v === "plan" ? s.draft.l : s.v === "guide" ? topicFor(id) : s.plan.l) : i,
        origin: id,
        highlight: k === "detail" ? i : -1,
      });
      return;
    }
    if (k === "ereset") {
      refQuery = "";
      s.filter = 0;
      s.limit = 8;
      render(false);
      remember();
      main.querySelector("input").focus();
      return;
    }
    if (k === "more") {
      s.limit += 10;
      updateResults();
      main.querySelectorAll(".source a")[s.limit - 10]?.focus();
      return;
    }
    if (k === "save") {
      s.plan = { ...s.draft };
      cache();
      into("ready");
      return;
    }
    if (k === "edit") {
      into("plan", { draft: { ...s.plan }, id: s.plan.id });
      return;
    }
    if (k === "revisit") {
      into("guide", { id: s.plan.id, out: s.plan.l });
      return;
    }
    if (k === "learn" || k === "next") {
      if (k === "learn") {
        s.plan.learn = i;
        s.plan.next = -1;
      } else {
        s.plan.next = i;
      }
      cache();
      render(false);
      main.querySelector('[data-go="' + cmd + '"]').focus({ preventScroll: true });
      say(k === "learn" ? "Choose the next action." : "Huddle decision updated.");
      return;
    }
    if (k === "print") {
      window.print();
      return;
    }
    if (k === "copy") {
      const box = main.querySelector(".copytext"),
        target = box.querySelector("textarea"),
        hint = box.querySelector("p");
      box.hidden = false;
      const fallback = () => {
        target.focus();
        target.select();
        hint.textContent = "Brief selected. Use Copy to put it on your clipboard.";
      };
      if (navigator.clipboard?.writeText)
        navigator.clipboard
          .writeText(target.value)
          .then(() => {
            hint.textContent = "Copied. Paste into your Action Learning Launch worksheet.";
          })
          .catch(fallback);
      else fallback();
      return;
    }
    if (Object.hasOwn(screens, k)) into(k);
  }
  root.addEventListener("click", (event) => {
    const x = event.target.closest("[data-go]");
    if (x) navigate(x.dataset.go);
    if (event.target.closest("a")) {
      mast.classList.remove("expanded");
      mast.querySelector(".hamburger").setAttribute("aria-expanded", "false");
    }
  });
  root.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mast.classList.contains("expanded")) {
      navigate("menu");
      mast.querySelector(".hamburger").focus();
    }
  });
  root.addEventListener("change", (event) => {
    const k = event.target.dataset.set;
    if (!k) return;
    const i = +event.target.value;
    if (k === "out" || k === "filter") {
      s[k] = i;
      s.limit = 8;
      updateResults();
    } else if (k.startsWith("ans")) {
      s.answers[s.lens - 1][+k.slice(3)] = i;
      main.querySelector(".decide").innerHTML = decision();
    } else if (s.draft) s.draft[k] = i;
    remember();
  });
  root.addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.dataset.search === "start")
      into("journey", { search: event.target.querySelector("input").value });
    else {
      updateResults();
      main.querySelector(".results button,.results a")?.focus();
    }
  });
  root.addEventListener("input", (event) => {
    if (event.target.type !== "search") return;
    if (s.v === "sources") {
      refQuery = event.target.value;
      s.limit = 8;
      updateResults();
    }
    if (s.v === "journey") {
      query = event.target.value;
      updateResults();
    }
  });
  return { show };
}
function mountClinicLibrary() {
  const records = {};
  for (const a of document.querySelectorAll('article[id^="source-"]')) {
    const label = a.querySelector(".label"),
      summary = a.querySelector("p:not(.label)"),
      url = a.querySelector('a[href^="https:"]')?.href;
    if (url && summary)
      records["#" + a.id] = [
        a.querySelector("h3")?.textContent || a.id,
        label?.textContent || "Source",
        summary.textContent,
        url,
        a.dataset.authors || "",
      ];
  }
  const data = clinicGuidance(
    clinicContent,
    siteDesign.frictions,
    [...journeyGuides, ...experienceGuides, ...clinicGuides],
    records,
  );
  for (const key of ["reach", "ret", "rx"]) {
    const heading = document.querySelector("#endpoint-" + key + " h2");
    if (!heading) continue;
    const link = document.createElement("a");
    link.className = "clinic-practice-link st-button st-secondary";
    link.href = "#practice-" + key;
    link.textContent = "Check four clinic practices";
    heading.after(link);
  }
  const old = document.querySelector("body > .pe-header");
  const root = document.createElement("div");
  root.id = "clinic-desk";
  root.innerHTML =
    '<div class="phs"><div class="mast"></div><main id="clinic-main" tabindex="-1"></main><div class="reading" role="status" aria-live="polite"></div></div>';
  const desk = createClinicLibrary(data, root);
  document.body.classList.add("studio");
  old.hidden = true;
  old.before(root);
  return desk;
}
