/* Render pathway navigation and evidence panels from the active model edition. */
(() => {
  'use strict';

  function create(model, {esc, evidenceHtml, status}) {
    const {health} = model;
    const nodes = new Map(model.nodes.map(node => [node.id, node]));
    const edges = new Map(model.edges.map(edge => [edge.id, edge]));
    const paths = new Map(health.paths.map(path => [path.id, path]));
    const loops = new Map(model.loops.map(loop => [loop.id, loop]));
    const outcomeFor = path => health.outcomes.find(outcome => outcome.paths.includes(path.id));
    const label = id => nodes.get(id).label;
    const count = (n, term) => n + ' ' + term + (n === 1 ? '' : 's');

    function pathButton(path, activeId, showCount = true) {
      return `<button type="button" class="health-path-option" data-select-path="${esc(path.id)}" aria-pressed="${path.id === activeId}">
        <span class="health-path-name">${esc(path.label)}</span>
        ${showCount ? `<small>${count(path.edges.length, 'link')}</small>` : ''}
        <span class="health-path-arrow" aria-hidden="true">→</span>
      </button>`;
    }

    function list(query = '', activeId = '') {
      const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const sections = health.outcomes.map(outcome => {
        const candidates = outcome.paths.map(id => paths.get(id)).filter(path => {
          const words = [outcome.label, outcome.id, outcome.kind, path.label, path.id, path.mechanism,
            ...path.nodes, ...path.nodes.map(label)].join(' ').toLowerCase();
          return tokens.every(token => words.includes(token));
        });
        if (!candidates.length) return '';
        const isGap = outcome.node === health.equity.health;
        return `<section class="health-outcome-group${isGap ? ' health-gap-group' : ''}">
          <h3>${esc(outcome.label)}</h3>
          ${isGap ? '<p class="health-group-type">Between-group indicator</p>' : ''}
          <div class="health-path-options">${candidates.map(path => pathButton(path, activeId)).join('')}</div>
        </section>`;
      });
      const guide = tokens.length ? '' : '<button type="button" class="health-equity-open" data-equity-guide>Compare equity measures <span aria-hidden="true">→</span></button>';
      return guide + (sections.join('') || '<p class="empty-result">No matching health paths. Try a variable or an outcome.</p>');
    }

    function nodeButton(id) {
      return `<button type="button" class="health-trace-node" data-select-node="${esc(id)}" aria-label="Inspect variable: ${esc(label(id))}">
        <span class="health-node-dot" aria-hidden="true"></span><span>${esc(label(id))}</span>
      </button>`;
    }

    function traceStep(id) {
      const edge = edges.get(id);
      const polarity = edge.polarity === 1 ? '+' : '−';
      const qualifier = edge.polarity === 1 ? 'positive' : 'negative';
      const delay = edge.delay ? '<span class="health-step-delay" title="Expected delay of unspecified duration">∥ Delay</span>' : '';
      return `<li><button type="button" class="health-trace-link" data-select-edge="${esc(id)}"
        aria-label="Inspect ${esc(id)}, ${esc(label(edge.source))} to ${esc(label(edge.target))}, ${qualifier} relationship">
        <span class="health-step-sign ${qualifier}" aria-hidden="true">${polarity}</span>
        <span class="health-step-info"><b>${esc(id)}</b> · ${esc(status(edge))} ${delay}</span>
        <span class="health-open" aria-hidden="true">↗</span>
      </button>${nodeButton(edge.target)}</li>`;
    }

    function detail(id) {
      const path = paths.get(id);
      if (!path) return '';
      const outcome = outcomeFor(path);
      const linked = [...loops.values()].filter(loop => health.loops[loop.id]?.paths.includes(id));
      const netSign = path.sign === 1 ? '+' : '−';
      const change = path.sign === 1 ? 'rise' : 'fall';
      const loopLinks = linked.map(loop => `<button type="button" class="related-button" data-select-loop="${esc(loop.id)}">
          <strong>${esc(loop.id)}</strong> · ${esc(loop.name)} <span aria-hidden="true">↗</span></button>`).join('');
      const gap = outcome.node === health.equity.health;
      return `<section class="inspector-section health-path-detail">
        <button type="button" class="health-list-back" data-health-home>← All health paths</button>
        <div class="detail-kicker">${esc(outcome.kind)}</div>
        <h2>${esc(path.label)}</h2><p class="lead">${esc(path.mechanism)}</p>
        <button type="button" class="health-map-return" data-view-health-map>View path on map <span aria-hidden="true">→</span></button>
        <div class="health-conditional"><h3>When this pathway applies</h3><p>${esc(path.condition)}</p></div>
      </section>
      <section class="inspector-section health-trace"><h3>Follow the signed links</h3>
        <p>Choose an arrow for its mechanism and evidence, or a variable for its definition.</p>
        <div class="health-trace-start">${nodeButton(path.nodes[0])}</div>
        <ol>${path.edges.map(traceStep).join('')}</ol>
        <p class="health-net-sign"><b>Net sign ${netSign}</b> · Along this path, as ${esc(label(path.nodes[0]).toLowerCase())} increases, ${esc(label(path.nodes[path.nodes.length - 1]).toLowerCase())} is expected to ${change}, other things equal.</p>
      </section>
      <section class="inspector-section health-outcome-reading"><h3>${gap ? 'How to read the health gap' : 'Who is counted?'}</h3>
        <p><strong>${esc(outcome.label)}</strong> · ${esc(outcome.definition)}</p>
        <p>${esc(outcome.population)}</p><p class="mechanism-note">${esc(outcome.interpretation)}</p>
        ${gap ? `<details class="health-indicator-compare"><summary>Compare with unmet needs</summary><p>${esc(nodes.get(health.equity.needs).definition)}</p></details>` : ''}
      </section>
      ${linked.length ? `<section class="inspector-section"><h3>Related feedback loops</h3>${loopLinks}</section>` : ''}
      ${path.evidence.length ? `<section class="inspector-section health-citations"><details>
        <summary>Source passages <span class="count-pill">${path.evidence.length}</span></summary>
        ${evidenceHtml(path.evidence)}</details></section>` : ''}`;
    }

    function back(pathId) {
      const path = paths.get(pathId);
      return path ? `<button type="button" class="back-to-loop health-path-back" data-select-path="${esc(path.id)}">← Back to ${esc(path.label)}</button>` : '';
    }

    function loopContext(loopId) {
      const context = health.loops[loopId];
      if (!context) return '';
      return `<section class="inspector-section health-loop-context"><h3>${esc(context.relation)}</h3>
        <p>${esc(context.explanation)}</p><p class="mechanism-note">${esc(context.equity)}</p>
        ${context.paths.map(id => pathButton(paths.get(id), null, false)).join('')}</section>`;
    }

    function equityGuide() {
      function indicator(id, prompt, interpretation, coreEdges, loopId) {
        const influences = coreEdges.map(coreId => {
          const route = model.edition.corePaths[coreId];
          const edge = edges.get(route[route.length - 1]);
          const sign = edge.polarity === 1 ? '+' : '−';
          return `<button type="button" class="related-button" data-select-edge="${esc(edge.id)}" aria-label="Inspect ${esc(label(edge.source))} to ${esc(label(id))}">
            <strong>${sign}</strong> · ${esc(label(edge.source))} <span aria-hidden="true">↗</span></button>`;
        }).join('');
        const loop = loops.get(loopId);
        return `<section class="inspector-section health-indicator-section"><div class="detail-kicker">${esc(id)}</div>
          <h3>${esc(label(id))}</h3><p><strong>${esc(prompt)}</strong></p><p>${esc(interpretation)}</p>
          <div class="health-guide-actions">${influences}</div>
          <button type="button" class="related-button" data-select-loop="${esc(loopId)}"><strong>${esc(loopId)}</strong> · ${esc(loop.name)} ↗</button>
        </section>`;
      }

      return `<section class="inspector-section health-equity-guide">
        <button type="button" class="health-list-back" data-health-home>← All health paths</button>
        <h2>Compare equity measures</h2>
        <p class="lead">Both indicators subtract the reference group’s prevalence from the prevalence among residents facing disadvantage. The difference is measured in percentage points.</p>
        <p>Compare the same eligible groups, place and period. When both percentages fall and the first stays higher, a larger fall in that group narrows the gap. Report both percentages to show how each group fared. Assess whether the difference is unfair and avoidable.</p>
      </section>
      ${indicator(health.equity.needs,'Whose built-environment needs are unmet?',
        'Use the same threshold for each need in both groups. Count each resident with one or more unmet needs once, including residents with several. Compare how housing conditions, barriers to using local services and heat exposure affect that count.',
        ['E70','E71','E75'],'B1')}
      ${indicator(health.equity.health,'Who rates their health as poor?',
        'Use the same self-rated-health question and response threshold in both groups. Physical and mental ill health can influence how people rate their health. A housing intervention can reduce the gap if it improves self-rated health more in the group facing disadvantage.',
        ['E77','E78'],'B4')}`;
    }

    return Object.freeze({list, detail, back, loopContext, equityGuide});
  }

  window.CLD_HEALTH_UI = Object.freeze({create});
})();
