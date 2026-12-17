const DOMAIN_DATA = {
  rlhf: {
    title: 'RLHF & Supervised Fine-Tuning',
    desc: 'Structured preference ranking, golden prompt authoring, and multi-turn trajectory verification.',
    tasks: [
      { name: 'Preference Ranking (A/B)', tag: 'Human Judge' },
      { name: 'Golden Reasoning Traces', tag: 'SFT Data' },
      { name: 'Policy & Safety Alignment', tag: 'Rubric QA' },
    ],
  },
  eval: {
    title: 'AI Model Evaluation & Benchmarking',
    desc: 'Rigorous factuality, instruction-following, and response quality scoring across model releases.',
    tasks: [
      { name: 'Factuality & Hallucination Audit', tag: 'Verification' },
      { name: 'Multi-Criteria Rubric Grading', tag: 'Calibration' },
      { name: 'Regression Benchmark Checks', tag: 'Pre-Release' },
    ],
  },
  multimodal: {
    title: 'Vision, Audio & Multilingual Data',
    desc: 'Image/video assessment alongside speech collection and verbatim transcription across languages.',
    tasks: [
      { name: 'Image & Video Prompt Alignment', tag: 'Multimodal' },
      { name: 'Clean Audio & Verbatim ASR', tag: 'Hindi / English+' },
      { name: 'Structured Entity Labelling', tag: 'Taxonomy' },
    ],
  },
  research: {
    title: 'Software & AI Research Workflows',
    desc: 'Code review, technical reasoning validation, and QA workflows executed by vetted specialists.',
    tasks: [
      { name: 'Code Generation & Bug Checks', tag: 'Engineering' },
      { name: 'Edge-Case Stress Testing', tag: 'AI QA' },
      { name: 'Research Synthesis & Verification', tag: 'Analysis' },
    ],
  },
};

function renderDomain(domainKey) {
  const panel = document.getElementById('domainPanel');
  const data = DOMAIN_DATA[domainKey];
  if (!panel || !data) return;

  const listItems = data.tasks
    .map(
      (task) =>
        `<li><span>${task.name}</span><span class="task-pill">${task.tag}</span></li>`
    )
    .join('');

  panel.innerHTML = `
    <h3>${data.title}</h3>
    <p>${data.desc}</p>
    <ul class="task-list">${listItems}</ul>
  `;
}

function initDomainTabs() {
  const tabs = document.querySelectorAll('.pipe-tab');
  if (!tabs.length) return;

  renderDomain('rlhf');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderDomain(tab.dataset.domain);
    });
  });
}

function initCapabilityFilters() {
  const chips = document.querySelectorAll('.filter-chip');
  const grid = document.getElementById('capabilitiesGrid');
  const cards = document.querySelectorAll('#capabilitiesGrid .cap-card');
  if (!chips.length || !grid || !cards.length) return;

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      let visibleCount = 0;
      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visibleCount++;
      });

      grid.classList.toggle('is-filtered', filter !== 'all');
      grid.classList.toggle('is-filtered-two', filter !== 'all' && visibleCount === 2);
    });
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const isHidden = drawer.hasAttribute('hidden');
    if (isHidden) {
      drawer.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      drawer.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initDomainTabs();
  initCapabilityFilters();
  initMobileMenu();
});
