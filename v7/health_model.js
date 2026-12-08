/* Resolve the health question against the signed arrows in the selected edition. */
(() => {
  'use strict';
  const model = window.CLD_MODEL;
  if (!model) return;
  // An incomplete health edition must not silently open the earlier graph under the new brief.
  window.CLD_MODEL = null;
  const version = '2026-12-08.1';
  const questions = [
    'Which factors cause inequity in the built environment and what are their effects on health outcomes?',
    'Which reinforcing or balancing feedback mechanisms created by those factors increase or decrease equity?'
  ];
  const nodes = new Map(model.nodes.map(node => [node.id, node]));
  const links = new Map(model.edges.map(edge => [edge.id, edge]));
  const anchors = new Set(model.anchors.map(anchor => anchor.id));

  function resolve(coreEdges) {
    const edges = coreEdges.flatMap(id => {
      const path = model.edition.corePaths[id];
      if (!path?.length) throw new Error('Missing core relationship: ' + id);
      return path;
    }).map(id => links.get(id));
    if (!edges.every((edge, i) => edge && (i === 0 || edges[i - 1].target === edge.source))) {
      throw new Error('Disconnected health pathway: ' + coreEdges.join(', '));
    }
    const evidence = [...new Set(edges.flatMap(edge => edge.evidence || []))];
    if (!evidence.length || evidence.some(id => !anchors.has(id))) {
      throw new Error('Missing evidence in health pathway: ' + coreEdges.join(', '));
    }
    return {
      edges:edges.map(edge => edge.id), nodes:[edges[0].source, ...edges.map(edge => edge.target)],
      sign:edges.reduce((product, edge) => product * edge.polarity, 1),
      delay:edges.some(edge => edge.delay), evidence
    };
  }

  function pathway(id, label, outcome, start, sign, coreEdges, mechanism, condition) {
    const route = resolve(coreEdges);
    if (route.nodes[0] !== start || route.nodes.at(-1) !== outcome || route.sign !== sign ||
        new Set(route.nodes).size !== route.nodes.length) throw new Error('Invalid health path ' + id);
    return {id, label, outcome, coreEdges, ...route, mechanism, condition};
  }

  const paths = [
    pathway('P01','Green-space quality and heat','V30','V14',-1,['E45','E62'],
      'Where better green space provides usable shade, residents may experience less harmful heat and less heat-related illness.',
      'Shade must reach places people actually use during hot periods. Cooling, hydration and individual susceptibility modify the health response.'),
    pathway('P02','Household resources and housing quality','V30','V01',-1,['E34','E35'],
      'Households with more disposable income may obtain healthier housing and reduce residents’ exposure to damp and other indoor hazards.',
      'Suitable housing must be available and affordable. In R5, follow the same residents employed at baseline and the households in which they live.'),
    pathway('P03','Road traffic and air pollution','V30','V20',1,['E57','E60'],
      'Traffic can raise residents’ exposure to air pollutants associated with respiratory and cardiovascular morbidity.',
      'Emissions, dispersion, where residents spend time and their underlying health affect the relationship.'),
    pathway('P04','Housing protection and psychological strain','V31','V05',-1,['E18','E30','E65'],
      'Delivered tenure protections may reduce housing insecurity and persistent stress, with possible benefits for mental health.',
      'Track eligible residents, including people who move. The final step from persistent stress to adverse mental health is a model inference.'),
    pathway('P05','Green-space access and recovery from stress','V31','V36',-1,['E82','E65'],
      'Removing barriers to reaching green space can create opportunities for restorative visits and reduce persistent stress.',
      'Access enables visits; residents must also have the time and a welcoming, usable place. Stress and mental health require distinct measures.'),
    pathway('P06','Transport access and social support','V31','V16',-1,['E51','E66','E65'],
      'Affordable, accessible transport can sustain social contact. Support networks may buffer persistent stress and protect mental health.',
      'Service must reach residents’ destinations at the times they need it. Benefits depend on the support available through those contacts.'),
    pathway('P07','Protective street design and injuries','V22','V17',-1,['E53'],
      'Safer crossings, protected routes or speed management can reduce walking and cycling injuries per resident.',
      'Assess the streets that residents actually use. Track travel exposure and reporting alongside resident injury incidence.'),
    pathway('P08','Time spent travelling actively and injuries','V22','V21',1,['E54'],
      'At a fixed positive injury hazard per hour, more time walking or cycling for transport increases the expected injuries per resident.',
      'Hold route mix, injury reporting and hazard per hour constant. Safer conditions can change that hazard when the amount of travel changes.'),
    pathway('P09','Housing investment and the health gap','V34','V04',-1,['E12','E09','E35','E77'],
      'An equity response may fund healthy-home improvements. If residents benefit and fewer report poor health, a positive gap can narrow.',
      'Housing funds must reach the original residents. With the same health question and period in both groups, poor self-rated health must fall more in percentage points in the group facing disadvantage.'),
    pathway('P10','Housing costs and the health gap','V34','V08',1,['E29','E65','E78'],
      'Housing cost pressure can sustain stress. Worsening mental health may increase the share of residents who rate their health as poor.',
      'A positive gap widens only if the share reporting poor health rises more in the study group than in the reference group. Changes in self-rating and group composition matter.'),
    pathway('P11','Active travel and physical morbidity','V30','V21',-1,['E63'],
      'Physical activity accumulated through walking and cycling for transport may reduce chronic disease risk.',
      'The additional travel must increase relevant total physical activity. Injury exposure during travel is traced separately in P08.')
  ];

  function outcome(id, kind, definition, population, interpretation) {
    const node = nodes.get(id);
    const selected = paths.filter(path => path.outcome === id);
    if (!node || !selected.length) throw new Error('Incomplete outcome entry: ' + id);
    return {id, node:id, label:node.label, kind, definition, population, interpretation, paths:selected.map(path => path.id)};
  }
  const outcomes = [
    outcome('V30','Health outcome','Physical morbidity or functional limitations, measured with a prespecified population indicator.',
      'Follow the defined residents facing disadvantage over a stated period. R5 restricts this group to residents employed at baseline.',
      'A reduction can indicate better physical health within the group. Comparing the same indicator in the reference group is a separate step.'),
    outcome('V31','Health outcome','Adverse mental health, assessed with a prespecified mental-health measure.',
      'Apply the same measure over the same period to the defined study population and, for comparisons, to the reference population.',
      'Persistent stress is an intermediate experience. A change in the mental-health measure requires an additional link.'),
    outcome('V22','Health outcome','Road-traffic injuries sustained while walking or cycling for transport per 100,000 residents per year.',
      'Use all residents in the defined study group as the denominator, including people who make no walking or cycling trips.',
      'Resident injury incidence reflects both time exposed and the hazard of travel. Compare rates using comparable reporting and periods in both groups.'),
    outcome('V34','Between-group health indicator','Percentage reporting poor self-rated health among residents facing disadvantage minus the percentage in the reference group.',
      'Estimate each percentage within its own prespecified population, using the same survey question, cut-off and period. Report the difference in percentage points.',
      'A positive gap means the study group reports poor health more often. Interpret a difference as inequity in light of its fairness and avoidability.')
  ];

  // This circuit already exists in the source graph. The revised question motivates tracing it.
  const feedback = resolve(['E15','E12','E09','E35','E77']);
  if (feedback.nodes[0] !== 'V34' || feedback.nodes.at(-1) !== 'V34' || feedback.sign !== -1 ||
      feedback.nodes.slice(1,-1).includes('V34')) throw new Error('Invalid health-gap feedback');
  const newLoop = {
    id:'B4', name:'Health-responsive housing investment', type:'B', nodes:feedback.nodes.slice(0,-1),
    edges:feedback.edges, negativeLinks:feedback.edges.filter(id => links.get(id).polarity < 0).length,
    polarityProduct:feedback.sign, delay:feedback.delay,
    mechanism:'If a widening positive poor-health gap is recognised as unfair and avoidable, an authority may direct resources to unhealthy housing. Improvements can reduce physical morbidity and, if self-rated health improves more among residents facing disadvantage, counter the gap that prompted action.',
    equityEffect:'Housing quality can improve in both groups. An initially positive poor-self-rated-health gap narrows towards zero only where the study group gains more in percentage points. Check both group prevalences and any reversal of the signed gap.',
    assumptions:[
      'A responsible authority monitors both groups, regards the gap as actionable and has the mandate and funding to respond.',
      'Marginal funds reach healthy-housing improvements and improve the homes of the residents being followed. Allow time for implementation and health change.',
      'Physical health changes are reflected in self-rated health. Keep cohort membership and survey definitions comparable, including residents who move.'
    ],
    basis:'The articles inform the policy, housing and health steps; the complete response is a modelled feedback hypothesis.',
    scope:'Trace a monitored, initially positive self-rated-health gap in a defined study population and reference group. A gap need not activate a policy response.',
    evidenceCategory:'Conditional policy feedback',
    reviewNote:'The five sources do not establish that authorities activate this complete cycle or that it dominates health outcomes.'
  };
  const loops = [...model.loops];
  if (loops.some(loop => loop.id === 'B4')) throw new Error('Duplicate health-gap feedback');
  const next = loops.findIndex(loop => loop.id === 'B5');
  loops.splice(next < 0 ? loops.length : next,0,newLoop);

  const loopHealth = {
    R5:{relation:'Health outcome within the loop', outcomes:['V30'], paths:['P02'],
      explanation:'Physical ill health lies on the closed route. The income and housing branch can feed back through health, employment retention and the same households’ resources.',
      equity:'Compare identically defined baseline-worker cohorts. Reinforcement within a cohort can compound gains or losses; its sign alone gives no direction for a between-group gap.'},
    B1:{relation:'Health outcome downstream', outcomes:['V31'], paths:['P04'],
      explanation:'The closed route tracks the unmet-needs gap. Housing protection also connects to mental health through housing insecurity and chronic stress.',
      equity:'A positive unmet-needs gap can narrow if protection reaches residents facing disadvantage and resolves their last remaining unmet need more often than in the reference group. Mental health has a separate measure.'},
    B2:{relation:'Health outcome downstream', outcomes:['V31'], paths:['P06'],
      explanation:'The feedback closes through unmet mobility needs. Transport access also enables social contact, which may buffer stress and benefit mental health.',
      equity:'A positive unmet-needs gap can narrow where access improvements remove residents’ remaining unmet needs disproportionately in the study group. Compare mental-health outcomes separately.'},
    B3:{relation:'Health outcome within the loop', outcomes:['V22'], paths:['P07'],
      explanation:'Injuries can trigger safety investment. Safer infrastructure can reduce injuries per resident, countering the signal that prompted the investment.',
      equity:'A fall in injury incidence in the study group can narrow a positive between-group injury difference if its rate falls more than the reference rate. Use the same resident denominator and period.'},
    B4:{relation:'Health gap within the loop', outcomes:['V34','V30'], paths:['P09'],
      explanation:'Housing quality, physical ill health and the poor-self-rated-health gap lie on this policy response. A survey signal, an authorised response and differential gains are all required to close it.',
      equity:'Track both group prevalences before interpreting any change in their difference. An unfair, avoidable positive health gap is the signal in this proposed loop.'},
    B5:{relation:'Injuries within the loop; physical morbidity downstream', outcomes:['V22','V30'], paths:['P08','P11'],
      explanation:'At fixed hazard per hour, more active travel can raise injuries per resident. Perceived danger can then discourage travel. A separate branch links activity to chronic physical morbidity.',
      equity:'Reduced travel can lower injury exposure while restricting mobility and physical activity. Compare access, travel time and injury hazard across both groups before interpreting an equity effect.'}
  };
  const pathIds = new Set(paths.map(path => path.id));
  const outcomeIds = new Set(outcomes.map(item => item.id));
  if (pathIds.size !== paths.length || loops.length !== Object.keys(loopHealth).length ||
      loops.some(loop => !loopHealth[loop.id] || loopHealth[loop.id].paths.some(id => !pathIds.has(id)) ||
        loopHealth[loop.id].outcomes.some(id => !outcomeIds.has(id)))) throw new Error('Invalid health feedback register');

  const health = {questions,outcomes,paths,loops:loopHealth,equity:{needs:'V33',health:'V34',
    interpretation:'V33 compares the prevalence of at least one unmet built-environment need. V34 compares poor self-rated health. For each, report both group percentages alongside their signed difference and assess whether the disparity is unfair and avoidable.'}};
  const provenance = {...model.provenance,originalProblem:model.meta.problem,
    slides:'Slide 1 supplied the original question about effects on people, the 30–35-variable brief and the needs-based equity definition. A subsequent project brief specified health outcomes.',
    note:'The health-focused revision traces pathways across the same five papers. It adds B4 to the five feedback loops highlighted in v6 by tracing an existing closed path; the policy response and its effect on the health gap are hypotheses.'};
  window.CLD_MODEL = {...model,version:version+'-size-'+model.edition.size,loops,health,provenance,
    meta:{...model.meta,title:'Built Environment Equity and Health',subtitle:'Health outcomes and feedback in the built environment',
      problem:questions.join(' '),counts:{...model.meta.counts,loops:loops.length},
      readingGuide:'Choose a health outcome to trace signed pathways in the selected model. Select a feedback loop to see its closure, assumptions and conditions for changing equity.',
      validationStatus:'Each displayed health path follows connected, signed links in the selected edition. The feedback paths close and retain their stated polarity. Sources and assumptions can be inspected one link at a time.'}};
})();
