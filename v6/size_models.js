/* Build every edition from the same five-paper, 35-variable core. */
(() => {
  'use strict';
  const requested = new URLSearchParams(location.search).get('size');
  const size = ['35','60','unlimited'].includes(requested) ? requested : '35';
  const context = document.getElementById('sizeContext');
  document.querySelector(`[data-size="${size}"]`).setAttribute('aria-current','page');
  try {
    const model = build(window.CLD_MODEL, window.CLD_SIZE_MEDIATORS);
    window.CLD_MODEL = model;
    context.textContent = size === 'unlimited' ? `${model.nodes.length} variables · AI-selected`
      : size === '35' ? 'Core equity mechanisms' : 'Detailed pathways';
  } catch (error) {
    window.CLD_MODEL = null;
    context.textContent = 'Could not load this edition. Open the original model or choose another size.';
    console.error('Cannot open CLD',error);
  }

  function build(base, catalogue) {
    if (base.version !== '2026-12-07.1' || base.nodes.length !== 35) throw new Error('Unexpected base model');
    const chosen = catalogue.filter(item => size === 'unlimited' || (size === '60' && item.tier === 'detailed'));
    const coreEdges = new Map(base.edges.map(edge => [edge.id,edge]));
    const anchorIds = new Set(base.anchors.map(a => a.id));
    const groups = new Set(base.groups.map(g => g.id));
    const nodes = base.nodes.map(node => ({...node}));
    const statuses = ['reported','association','synthesis','policy','definition'];
    const edges = new Map(coreEdges);
    const paths = new Map(base.edges.map(e => [e.id,[e.id]]));
    const decisions = catalogue.map(item => ({
      node:'M'+item.edge.slice(1), parentLink:item.edge, label:item.label, tier:item.tier, reason:item.selectionReason,
      firstBasis:item.firstBasis, secondBasis:item.secondBasis, firstEvidence:item.firstEvidence, secondEvidence:item.secondEvidence
    }));
    const detailed = decisions.filter(d => d.tier === 'detailed').length;
    if (detailed !== 25 || new Set(decisions.map(d => d.node)).size !== decisions.length) throw new Error('Invalid candidate register');
    for (const item of chosen) {
      const parent = coreEdges.get(item.edge);
      if (!parent || !groups.has(item.group) || !item.selectionReason || !['detailed','open'].includes(item.tier)
        || ![item.firstBasis,item.secondBasis].every(basis => statuses.includes(basis))
        || ![item.firstSign,item.secondSign].every(sign => [1,-1].includes(sign))
        || item.firstSign * item.secondSign !== parent.polarity) throw new Error('Invalid mechanism: '+item.edge);
      const id = 'M'+parent.id.slice(1);
      nodes.push({id,label:item.label,group:item.group,domains:item.domains,definition:item.definition,
        parentLink:parent.id,selectionReason:item.selectionReason,
        evidence:[...new Set([...item.firstEvidence,...item.secondEvidence])]});
      edges.delete(parent.id);
      const common = {parentLink:parent.id,parentStatus:parent.status,scope:parent.scope || ''};
      const first = {...common,id:parent.id+'a',source:parent.source,target:id,polarity:item.firstSign,
        status:item.firstBasis,rationale:item.first,evidence:item.firstEvidence,delay:Boolean(item.firstDelay)};
      const second = {...common,id:parent.id+'b',source:id,target:parent.target,polarity:item.secondSign,
        status:item.secondBasis,rationale:item.second,evidence:item.secondEvidence,delay:Boolean(item.secondDelay)};
      if (parent.delay && !first.delay && !second.delay) {
        const scope = [common.scope,'The combined pathway may be delayed; the timing of the separate steps is unspecified.'].filter(Boolean).join(' ');
        first.scope=scope; second.scope=scope;
      }
      edges.set(first.id,first); edges.set(second.id,second); paths.set(parent.id,[first.id,second.id]);
    }
    const accounting = {
      E24b:'For the same renter and period, housing cost burden = (rent paid + mandatory tenure charges) / disposable income. With fixed charges and fixed positive income, paying more rent increases the ratio.',
      E29a:'For fixed positive disposable income Y and tenure payments C, the burden B equals C/Y. Remaining disposable income after tenure payments is Y(1 − B), which decreases as B rises.'
    };
    for (const [id,derivation] of Object.entries(accounting)) {
      if (edges.has(id)) Object.assign(edges.get(id),{status:'definition',derivation,
        evidenceBasis:'The sign follows from the budget identity. The literature gives its housing context.'});
    }

    // Reaching a park and experiencing its quality are distinct upstream factors.
    // Share the downstream encounter/visit arrow once when the intermediate is present.
    const shared = [
      {core:'E81',through:'E38', rationale:'A reachable entrance and usable route can enable more encounters with neighbours when residents visit and others are present.',delay:false},
      {core:'E82',through:'E44', rationale:'Removing travel or entrance barriers can enable restorative park visits when the setting is usable, welcoming and safe.',delay:false}
    ];
    for (const {core,through,rationale,delay} of shared) {
      const downstream = edges.get(through+'b');
      if (!downstream) continue;
      const parent=coreEdges.get(core), first={...parent,id:core+'a',target:downstream.source,
        parentLink:core,parentStatus:parent.status,status:'synthesis',polarity:1,rationale,delay};
      edges.delete(core); edges.set(first.id,first); paths.set(core,[first.id,downstream.id]);
    }

    const nodeIds = new Set(nodes.map(n => n.id)), links = [...edges.values()];
    if (size !== 'unlimited' && nodes.length !== Number(size)) throw new Error('Size mismatch');
    if (nodeIds.size!==nodes.length || new Set(nodes.map(n=>n.label.toLowerCase())).size!==nodes.length
      || new Set(links.map(e=>e.source+'/'+e.target)).size!==links.length
      || links.some(e=>!nodeIds.has(e.source)||!nodeIds.has(e.target)||![-1,1].includes(e.polarity)
        || !(e.evidence?.length||e.derivation)||!(e.evidence||[]).every(id=>anchorIds.has(id)))) throw new Error('Invalid links or evidence');
    const continuous = path => path.slice(1).every((e,i)=>path[i].target===e.source);
    const product = path => path.reduce((p,e)=>p*e.polarity,1);
    for(const original of coreEdges.values()){
      const path=paths.get(original.id).map(id=>edges.get(id));
      if(!continuous(path)||path[0].source!==original.source||path[path.length-1].target!==original.target
        ||product(path)!==original.polarity) throw new Error('Inconsistent expanded path: '+original.id);
    }
    const loops = base.loops.map(loop=>{
      const path=loop.edges.flatMap(id=>paths.get(id)).map(id=>edges.get(id));
      const polarityProduct=product(path), type=polarityProduct===1?'R':'B';
      if(!continuous(path)||path[path.length-1].target!==path[0].source||type!==loop.type) throw new Error('Invalid loop '+loop.id);
      return {...loop,edges:path.map(e=>e.id),nodes:path.map(e=>e.source),polarityProduct,
        negativeLinks:path.filter(e=>e.polarity<0).length,delay:loop.delay||path.some(e=>e.delay)};
    });
    placeNodes(nodes,base,coreEdges);
    const selection = size==='35'?'The core distinguishes access to green space, its physical quality and residents’ influence on planning decisions.'
      : size==='60'?'The detailed edition adds 25 intermediates selected for equity relevance, link-specific evidence and additional explanatory value.'
      : `The uncapped edition includes all ${chosen.length} retained intermediate mechanisms in the register.`;
    return {...base,version:base.version+'-size-'+size,nodes,edges:links,loops,
      edition:{size,coreVersion:base.version,selection,expandedLinks:chosen.map(i=>i.edge),corePaths:Object.fromEntries(paths),
        candidates:decisions,deferred:window.CLD_SIZE_DEFERRED||[]},
      provenance:{...base.provenance,targetVariables:selection},
      meta:{...base.meta,counts:{...base.meta.counts,variables:nodes.length,links:links.length,loops:loops.length}}};
  }

  function placeNodes(nodes,base,coreEdges) {
    const order = new Map(base.nodes.map((n,i)=>[n.id,i]));
    function rank(node) {
      if(!node.parentLink) return order.get(node.id);
      const edge=coreEdges.get(node.parentLink);
      if(base.nodes[order.get(edge.source)].group===node.group) return order.get(edge.source)+0.3;
      if(base.nodes[order.get(edge.target)].group===node.group) return order.get(edge.target)-0.3;
      return base.nodes.length;
    }
    for(const group of base.groups){
      nodes.filter(n=>n.group===group.id).sort((a,b)=>rank(a)-rank(b)||a.id.localeCompare(b.id)).forEach((n,i)=>{
        const equity=group.id==='equity';
        n.x=equity?2220:150+(i%6)*320;
        n.y=equity?160+i*230:160+Math.floor(i/6)*220;
      });
    }
  }
})();
