/* The five-paper comparison is prepared locally. Opening an edition sends no documents to a service. */
(() => {
  'use strict';
  const requestedSize = new URLSearchParams(location.search).get('size');
  const choice = ['35', '60', 'unlimited'].includes(requestedSize) ? requestedSize : '35';
  const context = document.getElementById('sizeContext');
  document.querySelector(`[data-size="${choice}"]`).setAttribute('aria-current', 'page');
  try {
    const model = buildModel(window.CLD_MODEL, window.CLD_SIZE_MEDIATORS, choice);
    window.CLD_MODEL = model;
    context.textContent = choice === 'unlimited'
      ? `AI-selected scope · ${model.nodes.length} variables · no preset count.`
      : `${model.nodes.length} variables · five-paper comparison.`;
  } catch (error) {
    window.CLD_MODEL = null;
    context.textContent = 'This comparison model could not be loaded. Choose another size or open the original.';
    console.error('Cannot open CLD comparison', error);
  }

  function buildModel(base, catalogue, size) {
    if (base.version !== '2026-11-23.1' || !Array.isArray(catalogue) || !catalogue.length) {
      throw new Error('The comparison requires the matching five-paper model and evidence catalogue.');
    }
    const chosen = catalogue.filter(item => size === 'unlimited' || item.tier === 'compact'
      || (size === '60' && item.tier === 'detailed'));
    const nodes = base.nodes.map(n => ({...n}));
    const qualifications = {
      E14: 'The policy response concerns a positive unmet-needs gap for residents facing disadvantage. An increase in a negative signed gap need not indicate greater disadvantage.',
      E15: 'This response assumes a monitored, positive poor-health gap for residents facing disadvantage and an institution that acts on a worsening shortfall.',
      E59: 'Compare similar road design, traffic speeds, injury reporting and nonzero walking or cycling exposure. Slower traffic under congestion can offset the effect of traffic volume.'
    };
    const baselineEdges = base.edges.map(edge => qualifications[edge.id]
      ? {...edge, scope: [edge.scope, qualifications[edge.id]].filter(Boolean).join(' ')} : edge);
    const parentEdges = new Map(baselineEdges.map(e => [e.id, e]));
    const anchors = new Set(base.anchors.map(a => a.id));
    const groups = new Set(base.groups.map(g => g.id));
    const split = new Map();
    for (const item of chosen) {
      const parent = parentEdges.get(item.edge);
      if (!parent || split.has(parent.id) || !groups.has(item.group) || ![1, -1].includes(item.firstSign)
        || ![item.firstEvidence, item.secondEvidence].every(refs => refs?.length && refs.every(id => anchors.has(id)))) {
        throw new Error(`Invalid pathway specification: ${item.edge}`);
      }
      const id = 'M' + parent.id.slice(1);
      nodes.push({id, label: item.label, group: item.group, domains: item.domains, definition: item.definition,
        parentLink: parent.id, note: `AI-proposed intermediate variable in the pathway represented by ${parent.id} in the original five-paper model.`});
      const common = {
        parentLink: parent.id,
        parentStatus: parent.status,
        status: parent.status === 'policy' ? 'policy' : 'synthesis',
        scope: [
          `This step is an AI-proposed interpretation of ${parent.id}. The cited passage provides its evidential basis; the specific intermediate step is a modelling hypothesis.`,
          parent.scope,
          parent.delay && !item.firstDelay && !item.secondDelay ? 'A delay is plausible over the combined pathway. Its location within these two steps is unspecified.' : ''
        ].filter(Boolean).join(' ')
      };
      split.set(parent.id, [
        {...common, id: parent.id + 'a', source: parent.source, target: id, polarity: item.firstSign,
          rationale: item.first, evidence: item.firstEvidence, delay: Boolean(item.firstDelay)},
        {...common, id: parent.id + 'b', source: id, target: parent.target, polarity: parent.polarity * item.firstSign,
          rationale: item.second, evidence: item.secondEvidence, delay: Boolean(item.secondDelay)}
      ]);
    }
    if (size !== 'unlimited' && nodes.length !== Number(size)) throw new Error('Incomplete fixed-size edition');
    const accounting = {
      E24b: {
        derivation: 'For the same renter and period, housing cost burden = (rent paid + mandatory tenure charges) / disposable income. With fixed charges and positive fixed income, paying more rent increases the ratio.',
        scope: 'Compare the same household before aggregating. Unpaid arrears are outside this payment measure.'
      },
      E29a: {
        derivation: 'Let Y be positive household disposable income, C tenure payments and B = C/Y. Remaining disposable income is Y − C = Y(1 − B). At fixed Y, a higher B leaves less income.',
        scope: 'Income and payments cover the same period. Savings, credit and transfers outside the defined income measure are excluded.'
      }
    };
    const edges = baselineEdges.flatMap(e => split.get(e.id) || [e]).map(edge => {
      const rule = accounting[edge.id];
      return rule ? {...edge, ...rule, status: 'definition',
        evidenceBasis: 'The sign follows from the model definitions. The cited literature gives the housing context.'} : edge;
    });
    const byId = new Map(edges.map(e => [e.id, e]));
    const nodeIds = new Set(nodes.map(n => n.id));
    if (nodeIds.size !== nodes.length || new Set(nodes.map(n => n.label.toLowerCase())).size !== nodes.length
      || byId.size !== edges.length || new Set(edges.map(e => e.source + '/' + e.target)).size !== edges.length
      || edges.some(e => !nodeIds.has(e.source) || !nodeIds.has(e.target) || ![1,-1].includes(e.polarity))) {
      throw new Error('Inconsistent comparison network');
    }
    const equityEffects = {
      B1: 'Effective housing protections can narrow a positive unmet-needs gap if they reach original residents facing disadvantage. Delays postpone the effect. A response that is never implemented leaves this loop inactive.',
      B3: 'Street protection may reduce resident injury incidence. A positive between-group injury gap narrows if incidence falls more in the group facing disadvantage than in the reference group, using comparable periods and denominators.'
    };
    const loops = base.loops.map(loop => {
      const path = loop.edges.flatMap(id => split.get(id) || [byId.get(id)]);
      const negatives = path.filter(e => e.polarity < 0).length;
      const product = negatives % 2 ? -1 : 1;
      if (!path.every((e, i) => e.target === path[(i + 1) % path.length].source)
        || (product === 1 ? 'R' : 'B') !== loop.type) throw new Error(`Invalid feedback loop: ${loop.id}`);
      return {...loop, equityEffect: equityEffects[loop.id] || loop.equityEffect, nodes: path.map(e => e.source), edges: path.map(e => e.id), negativeLinks: negatives,
        polarityProduct: product, delay: loop.delay || path.some(e => e.delay)};
    });

    // Keep an intermediate near its endpoint within the same thematic region.
    // Positions are drawing coordinates only; model IDs and signs are independent of layout.
    const baseOrder = new Map(base.nodes.map((n,i) => [n.id, i]));
    function order(node) {
      if (!node.parentLink) return baseOrder.get(node.id);
      const parent = parentEdges.get(node.parentLink);
      const source = base.nodes[baseOrder.get(parent.source)];
      const target = base.nodes[baseOrder.get(parent.target)];
      if (source.group === node.group) return baseOrder.get(source.id) + 0.3;
      if (target.group === node.group) return baseOrder.get(target.id) - 0.3;
      return base.nodes.length;
    }
    for (const group of base.groups) {
      const members = nodes.filter(n => n.group === group.id).sort((a,b) => order(a) - order(b) || a.id.localeCompare(b.id));
      members.forEach((node, i) => {
        const outcome = group.id === 'equity';
        node.x = outcome ? 2220 : 150 + (i % 6) * 320;
        node.y = outcome ? 160 + i * 230 : 160 + Math.floor(i / 6) * 220;
      });
    }
    const selection = size === 'unlimited'
      ? `AI selected all ${chosen.length} distinct intermediate mechanisms retained from the five-paper evidence register, without a numerical limit.`
      : `The fixed-size comparison adds ${chosen.length} explicitly defined intermediate mechanisms to the 33-variable original.`;
    const provenance = {
      ...base.provenance, targetVariables: selection,
      note: 'AI-prepared comparison. Each pair of steps represents one possible mechanism behind an original arrow. Other pathways may also contribute. Team review of the original model predates these additions.',
      review: {scope: 'The linked review and change ledger describe the original five-paper model. The expanded pathways are exploratory.'}
    };
    const edition = {size, originalVersion: base.version, selection, expandedLinks: [...split.keys()]};
    return {...base, version: base.version + '-size-' + size, edition, nodes, edges, loops, provenance,
      meta: {...base.meta, counts: {...base.meta.counts, variables: nodes.length, links: edges.length, loops: loops.length},
        validationStatus: 'Endpoint references, feedback closure and loop polarities have been checked. The expanded mechanisms are hypotheses for review.'}};
  }
})();
