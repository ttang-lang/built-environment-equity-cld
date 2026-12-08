window.CLD_MODEL = {
  "schemaVersion": "1.1",
  "version": "2026-12-07.1",
  "meta": {
    "title": "Built Environment Equity",
    "subtitle": "An evidence-traceable causal loop atlas",
    "problem": "Which factors cause inequity in the built environment setting and what are their effects on people? Which reinforcing or balancing feedback mechanisms created by those factors increase or decrease equity?",
    "definition": "Equity is the extent to which the built environment meets the differing needs of all groups through planning, design, construction, operation, management, regulation, governance, participation and policy making.",
    "definitionSource": "Supplied PPT, slide 1; attributed there to Seyedrezaei et al. (2023).",
    "definitionSourceUrl": "https://doi.org/10.1016/j.buildenv.2023.110827",
    "scope": "Urban neighborhood systems, primarily high-income settings represented in these reviews. Follow a defined group of residents facing disadvantage and a locally defined reference group. Disadvantage here means barriers to adequate housing, accessible transport, safe public spaces or essential services. Age, disability, gender, ethnicity, tenure, climate and institutions can modify mechanisms; no universal group hierarchy is assumed. Rent-capitalization and payment-burden paths concern market-exposed renters. Owner housing-wealth effects are outside this model. Population membership and measurement periods must be defined locally before empirical use. R5 uses a nested, baseline-employed cohort. V13 enters as a background market driver and V37 as an institutional input.",
    "needs": [
      "Well-being",
      "Access",
      "Mobility",
      "Shelter",
      "Safety"
    ],
    "limitations": [
      "Conceptual hypotheses, not causal identification, effect sizes, fitted simulation or proof of loop dominance. Solid reported mechanisms include authors' conceptual interpretations; they are not established causal effects.",
      "For an initially positive disadvantage-minus-reference gap, a larger percentage-point improvement in the study group moves the signed gap downward. Check whether it approaches zero or reverses sign, and report both groups’ outcomes and the absolute disparity.",
      "The proposed unmet-needs indicator subtracts the reference-group prevalence of any unmet need from the prevalence among residents facing disadvantage, with locally agreed thresholds and separate domain reporting. It is not a validated scale. Poor-health prevalence uses a prespecified self-rated-health measure; disparity alone is not proof of inequity.",
      "R means amplification and B means counteraction; neither label determines whether equity improves. Highlighted loops are selected explanatory paths, not an exhaustive cycle inventory or a ranking of dominant dynamics.",
      "Policy loops require detection, mandate, political willingness, funding and delivery. Their response arrows are assumptions, and delays are qualitative modeling assumptions with no estimated duration.",
      "Contextual links can weaken, vanish or change sign. Density, displacement, noise inequity and active-travel injury exposure are not treated as universal effects.",
      "Food and diet, water and sanitation, climate drivers and discrimination are outside the explicit variable set or combined with service access and housing barriers.",
      "The five publications draw on overlapping research. Treat each evidence record as a passage supporting a particular interpretation. The number of citations does not measure the strength of a causal effect.",
      "The PPT says six need categories but lists five; this model retains the five stated categories and does not invent a sixth. This is an interpretation requiring future stakeholder confirmation.",
      "A definitional link derives its direction algebraically for the stated population and domain. For income-to-burden links, income must be positive and payments held fixed.",
      "Direct and mediated paths represent distinct proposed mechanisms, not independent effect sizes. Do not add or multiply paths to estimate total effects; no numerical equations, parameters or loop dominance are established."
    ],
    "readingGuide": "Start with a highlighted feedback loop, inspect each signed arrow, then compare the full network. A plus sign means same-direction change; a minus sign means opposite-direction change, with other relevant conditions held constant. Double bars mark plausible delays, not measured times.",
    "validationStatus": "The revised core was checked for evidence references, endpoint definitions and signed loop closure. New and revised mechanisms are available for substantive review.",
    "counts": {
      "variables": 35,
      "links": 72,
      "loops": 5,
      "sources": 5
    },
    "population": {
      "term": "Residents facing disadvantage",
      "definition": "Residents facing barriers to adequate housing, accessible transport, safe public spaces or essential services. These barriers describe circumstances, not an inherent characteristic of a person.",
      "studyGroup": "For a specific study, define the study group at the start using explicit local criteria. The phrase \"study group\" refers to those residents throughout the model.",
      "examples": [
        "Low-income renters facing housing-cost pressure.",
        "Residents with mobility limitations facing inaccessible streets or public transport.",
        "Residents with limited access to affordable essential services or safe public spaces."
      ],
      "exampleNote": "These are examples of possible study populations, not a claim that every pathway affects all of them equally. Choose and document the population; do not switch groups between variables.",
      "referenceTerm": "Reference group",
      "referenceDefinition": "A locally defined comparison group facing fewer of the relevant barriers. State who is included, why the comparison is appropriate and which outcome is being compared.",
      "cohortRule": "Define membership at the start and follow the same groups over time, including people who move away. Do not remove residents from the study group simply because their circumstances improve. Household variables refer to the households in which these residents live.",
      "gapInterpretation": "For both gap indicators, subtract the reference-group percentage from the study-group percentage. A positive gap indicates a worse outcome for the study group; zero means equal percentages, not that everyone has adequate conditions. A negative gap means the reference group has the higher percentage. Always report each group's outcome alongside the gap."
    }
  },
  "groups": [
    {
      "id": "governance",
      "label": "Resources & governance",
      "color": "#526b82"
    },
    {
      "id": "housing",
      "label": "Housing & displacement",
      "color": "#b77946"
    },
    {
      "id": "mobility",
      "label": "Access & mobility",
      "color": "#3e7b83"
    },
    {
      "id": "place",
      "label": "Shared places & safety",
      "color": "#708a56"
    },
    {
      "id": "health",
      "label": "Exposure & health",
      "color": "#8c6687"
    },
    {
      "id": "equity",
      "label": "Between-group outcomes",
      "color": "#9c6373"
    }
  ],
  "nodes": [
    {
      "id": "V01",
      "label": "Household disposable income",
      "group": "governance",
      "definition": "Income after taxes and transfers and before housing and energy payments, assessed for the same households facing disadvantage over time. Assets and borrowing may buffer hardship separately.",
      "domains": [
        "Shelter",
        "Access"
      ],
      "x": 150,
      "y": 160,
      "measurementNote": "Currency per household per month; compare the same households and household-size definition.",
      "note": "For R5, link each baseline-employed resident to their household and follow net household income over the same period. Count a household once when residents share it."
    },
    {
      "id": "V03",
      "label": "Local public investment",
      "group": "governance",
      "definition": "Realized public spending on the focal neighborhood's housing, infrastructure and services. Its equity effect depends on allocation and resident retention.",
      "domains": [
        "Access",
        "Mobility",
        "Shelter"
      ],
      "x": 670,
      "y": 160,
      "measurementNote": "Realized neighborhood public expenditure per period; hold sector allocation fixed for each intervention arrow."
    },
    {
      "id": "V04",
      "label": "Equity-focused policy effort",
      "group": "governance",
      "definition": "Institutional effort to prioritize and enact equity-oriented measures in response to monitored needs or health gaps. Distinct from realized spending (V03) and effective housing protections (V05). Detection, mandate, political willingness and implementation are required.",
      "domains": [
        "Well-being",
        "Access",
        "Mobility",
        "Shelter",
        "Safety"
      ],
      "x": 930,
      "y": 160,
      "measurementNote": "Institutional commitment and implementation effort; an ordinal construct requiring local stakeholder definition."
    },
    {
      "id": "V05",
      "label": "Affordable housing protection",
      "group": "governance",
      "definition": "Effective provision and preservation of affordable secure homes, tenant protections and anti-displacement measures for renters and other residents facing housing insecurity or affordability barriers.",
      "domains": [
        "Shelter"
      ],
      "x": 1190,
      "y": 160,
      "measurementNote": "Effective coverage and enforceability of protections for households facing disadvantage; assess provision and protection separately in an empirical model."
    },
    {
      "id": "V06",
      "label": "Healthy housing quality",
      "group": "housing",
      "definition": "Access for residents facing disadvantage to homes with adequate ventilation, moisture control, thermal comfort and safe materials; energy performance is separately represented.",
      "domains": [
        "Shelter",
        "Well-being",
        "Safety"
      ],
      "x": 150,
      "y": 430,
      "measurementNote": "Prespecified housing-condition assessment for homes occupied by residents facing disadvantage; higher means healthier conditions."
    },
    {
      "id": "V07",
      "label": "Housing energy efficiency",
      "group": "housing",
      "definition": "Energy performance of homes occupied by households facing disadvantage, with adequate ventilation and comfort maintained; implementation costs are not assumed away.",
      "domains": [
        "Shelter",
        "Well-being"
      ],
      "x": 410,
      "y": 430,
      "measurementNote": "Useful thermal service per unit of delivered energy, at fixed comfort, floor area and ventilation."
    },
    {
      "id": "V09",
      "label": "Energy cost burden",
      "group": "housing",
      "definition": "Required household energy expenditure divided by the same household's disposable income over the same period, excluding rent or mortgage payments. Household changes are evaluated before aggregation; zero or negative incomes require separate hardship reporting.",
      "domains": [
        "Shelter",
        "Well-being"
      ],
      "x": 670,
      "y": 430,
      "measurementNote": "Household required-energy-payment/income ratio, then a prespecified population summary; positive-income domain."
    },
    {
      "id": "V08",
      "label": "Housing cost burden",
      "group": "housing",
      "definition": "Rent or mortgage payments and mandatory tenure charges divided by the same household's disposable income over the same period; excludes household energy payments. Evaluate a prespecified household-level distribution, not the ratio of unrelated group averages.",
      "domains": [
        "Shelter",
        "Access"
      ],
      "x": 930,
      "y": 430,
      "measurementNote": "Household tenure-payment/income ratio, then a prespecified population summary; positive-income domain."
    },
    {
      "id": "V12",
      "label": "Local market rent level",
      "group": "housing",
      "definition": "Quality-adjusted monthly market rent for comparable dwellings in the focal neighborhood. Actual payments change only for market-exposed tenancies or on a move or renewal. This variable does not represent property asset values or existing fixed mortgage payments.",
      "domains": [
        "Shelter"
      ],
      "x": 1190,
      "y": 430,
      "measurementNote": "Currency per month for a comparable rental dwelling; a market measure, not incumbent rent for every tenure."
    },
    {
      "id": "V13",
      "label": "Background gentrification pressure",
      "group": "housing",
      "definition": "Background pressure for property reinvestment and socioeconomic replacement in the neighbourhood. The model treats regional investment and demographic pressures as external inputs.",
      "domains": [
        "Shelter",
        "Access"
      ],
      "x": 1450,
      "y": 430,
      "measurementNote": "Use independent measures such as external redevelopment activity. Keep this measure separate from the local rent series and rental demand attributable to the focal green-space improvement.",
      "boundary": "External driver",
      "evidence": [
        "A18",
        "A20",
        "A21",
        "A22"
      ],
      "note": "The green-amenity pathway runs from V14 to V12, with background pressure held constant. In practice upgrading can also contribute to neighbourhood change. This model does not estimate that contribution to V13."
    },
    {
      "id": "V10",
      "label": "Housing insecurity",
      "group": "housing",
      "definition": "Uncertainty among residents facing disadvantage about retaining an adequate, affordable home; includes threatened loss and unstable tenure.",
      "domains": [
        "Shelter",
        "Well-being"
      ],
      "x": 930,
      "y": 650,
      "measurementNote": "Share of residents facing disadvantage experiencing threatened housing loss or unstable tenure over a fixed period."
    },
    {
      "id": "V11",
      "label": "Involuntary displacement",
      "group": "housing",
      "definition": "Forced or financially compelled residential moves among original residents facing disadvantage; distinct from all residential mobility or cultural change alone.",
      "domains": [
        "Shelter",
        "Access",
        "Well-being"
      ],
      "x": 1190,
      "y": 650,
      "measurementNote": "Involuntary residential moves per original resident in the defined study group per year; follow displaced residents outside the neighborhood."
    },
    {
      "id": "V18",
      "label": "Walkable land-use mix",
      "group": "mobility",
      "definition": "Connected proximity of everyday destinations and complementary uses. Density alone is deliberately not treated as uniformly beneficial.",
      "domains": [
        "Access",
        "Mobility"
      ],
      "x": 150,
      "y": 880,
      "measurementNote": "Reachable complementary everyday destinations within a fixed walking network distance; density alone is insufficient."
    },
    {
      "id": "V16",
      "label": "Inclusive public transport access",
      "group": "mobility",
      "definition": "Affordable, physically accessible, reliable public transport that meets the destinations and travel needs of residents facing disadvantage; distance to a stop alone is insufficient.",
      "domains": [
        "Access",
        "Mobility"
      ],
      "x": 410,
      "y": 880,
      "measurementNote": "Share of residents facing disadvantage whose essential journeys are served by affordable, accessible and reliable transit."
    },
    {
      "id": "V17",
      "label": "Safe walking and cycling infrastructure",
      "group": "mobility",
      "definition": "Usable routes, safe crossings, separation and speed management, adapted to age, disability and other access needs.",
      "domains": [
        "Mobility",
        "Safety"
      ],
      "x": 670,
      "y": 880,
      "measurementNote": "Coverage of usable walking/cycling routes meeting a prespecified safe-design criterion."
    },
    {
      "id": "V21",
      "label": "Active-travel time",
      "group": "mobility",
      "definition": "Walking and cycling time for everyday transport per resident in the defined study group, including walking to public transport. Excludes gym exercise and purely recreational activity. Population coverage, trip purposes and reporting period are fixed.",
      "domains": [
        "Mobility",
        "Well-being"
      ],
      "x": 930,
      "y": 880,
      "measurementNote": "Walking/cycling transport minutes per resident in the defined study group per week."
    },
    {
      "id": "V19",
      "label": "Car-dependent travel",
      "group": "mobility",
      "definition": "Reliance on private motorized travel for everyday needs; changing this requires viable alternatives rather than simply restricting mobility.",
      "domains": [
        "Mobility",
        "Access"
      ],
      "x": 1190,
      "y": 880,
      "measurementNote": "Private motorized travel per resident in the defined study group for essential journeys; assess trip length, occupancy and alternatives."
    },
    {
      "id": "V20",
      "label": "Motor traffic volume",
      "group": "mobility",
      "definition": "Motor-vehicle traffic in places used by residents facing disadvantage, with background fleet, road design and speeds held in context.",
      "domains": [
        "Mobility",
        "Safety"
      ],
      "x": 1450,
      "y": 880,
      "measurementNote": "Vehicle flow per period on the relevant street network, with network boundary fixed."
    },
    {
      "id": "V14",
      "label": "Green-space quality",
      "group": "place",
      "definition": "Physical condition of shared green spaces, including upkeep, layout, vegetation and facilities within the site.",
      "domains": [
        "Access",
        "Well-being",
        "Safety"
      ],
      "x": 150,
      "y": 1160,
      "measurementNote": "Audit the same sites over time against prespecified physical-condition criteria. Measure residents’ ability to reach and enter them separately (V36).",
      "evidence": [
        "A08",
        "A37"
      ],
      "note": "Quality and access can change independently. For example, a park may gain benches while a step at its only entrance still impedes wheelchair users."
    },
    {
      "id": "V15",
      "label": "Effective local service access",
      "group": "place",
      "definition": "Ability to use affordable, appropriate local services, including healthcare, healthy food and community amenities; includes financial and physical accessibility.",
      "domains": [
        "Access",
        "Well-being"
      ],
      "x": 410,
      "y": 1160,
      "measurementNote": "Share of residents facing disadvantage able to obtain prespecified essential services within affordable time and money budgets."
    },
    {
      "id": "V28",
      "label": "Social cohesion",
      "group": "place",
      "definition": "Inclusive trust, support and collective capacity among original residents facing disadvantage; exclusionary bonding is not counted as an equity benefit.",
      "domains": [
        "Well-being",
        "Safety"
      ],
      "x": 670,
      "y": 1160,
      "measurementNote": "Inclusive trust and mutual support among the original network of residents facing disadvantage; a validated local survey is needed."
    },
    {
      "id": "V26",
      "label": "Neighborhood disorder",
      "group": "place",
      "definition": "Neglect and environmental disorder of shared places, without treating poverty or demographic composition itself as disorder.",
      "domains": [
        "Safety",
        "Well-being"
      ],
      "x": 930,
      "y": 1160,
      "measurementNote": "Prespecified assessment of physical neglect and disorder; exclude demographic identity as an indicator."
    },
    {
      "id": "V27",
      "label": "Perceived neighborhood safety",
      "group": "place",
      "definition": "Perceived safety from crime and traffic danger among residents facing disadvantage when using streets and shared places; perceptions may differ from measured risk.",
      "domains": [
        "Safety",
        "Mobility",
        "Access"
      ],
      "x": 1190,
      "y": 1160,
      "measurementNote": "Perceived safety when using local streets and shared places; measure crime and traffic components separately for empirical work."
    },
    {
      "id": "V22",
      "label": "Active-travel injury incidence",
      "group": "place",
      "definition": "Road-traffic injuries sustained while walking or cycling for transport per resident in the defined study group per year. This is a population incidence measure, not injury risk per trip or per kilometer, and excludes car-occupant-only injuries.",
      "domains": [
        "Safety",
        "Mobility",
        "Well-being"
      ],
      "x": 1450,
      "y": 1160,
      "measurementNote": "Active-travel road injuries per 100,000 residents facing disadvantage per year; fix reporting completeness."
    },
    {
      "id": "V23",
      "label": "Air pollution exposure",
      "group": "health",
      "definition": "Exposure of residents facing disadvantage to harmful outdoor pollutants. Traffic emissions are one driver; local dispersion and other sources remain contextual.",
      "domains": [
        "Well-being",
        "Safety"
      ],
      "x": 150,
      "y": 1460,
      "measurementNote": "Time-weighted exposure to a prespecified harmful pollutant; do not average incomparable pollutants into an undefined scale."
    },
    {
      "id": "V24",
      "label": "Noise exposure",
      "group": "health",
      "definition": "Harmful environmental noise affecting residents facing disadvantage; unequal exposure is context-dependent rather than assumed in every city.",
      "domains": [
        "Well-being",
        "Safety"
      ],
      "x": 410,
      "y": 1460,
      "measurementNote": "Personal or residential exposure to a prespecified environmental noise metric and period."
    },
    {
      "id": "V25",
      "label": "Heat exposure",
      "group": "health",
      "definition": "Harmful heat experienced by residents facing disadvantage, conditional on shade, dwelling conditions, cooling access and individual vulnerability.",
      "domains": [
        "Well-being",
        "Safety"
      ],
      "x": 670,
      "y": 1460,
      "measurementNote": "Person-hours above a prespecified harmful-heat threshold, accounting for indoor/outdoor exposure."
    },
    {
      "id": "V29",
      "label": "Chronic stress",
      "group": "health",
      "definition": "Persistent psychosocial stress associated with financial strain, insecurity, environmental conditions and constrained control.",
      "domains": [
        "Well-being"
      ],
      "x": 930,
      "y": 1460,
      "measurementNote": "Persistent stress among residents facing disadvantage using an appropriate survey instrument; no diagnostic inference."
    },
    {
      "id": "V30",
      "label": "Physical ill health",
      "group": "health",
      "definition": "Physical morbidity and functional limitations in residents facing disadvantage. The model represents direction, not a fitted disease incidence rate.",
      "domains": [
        "Well-being"
      ],
      "x": 1190,
      "y": 1460,
      "measurementNote": "Physical morbidity or functional limitation using a prespecified population measure; not an unspecified disease sum.",
      "note": "R5 follows morbidity among the residents who were employed at baseline. Whole-group health outcomes elsewhere in the graph use their own stated study population."
    },
    {
      "id": "V31",
      "label": "Mental ill health",
      "group": "health",
      "definition": "Adverse mental health among residents facing disadvantage, distinguished from stress as a mediating experience; no diagnosis is inferred for individuals.",
      "domains": [
        "Well-being"
      ],
      "x": 1450,
      "y": 1460,
      "measurementNote": "Adverse mental health using a prespecified population measure; distinct from stress and not an individual diagnosis."
    },
    {
      "id": "V32",
      "label": "Employment retention",
      "group": "health",
      "definition": "Proportion of working-age study residents employed at baseline who maintain a paid employment relationship over a prespecified follow-up period.",
      "domains": [
        "Well-being",
        "Access"
      ],
      "x": 1710,
      "y": 1460,
      "measurementNote": "Keep the baseline-employed denominator fixed. Job-protected sick leave counts as retained employment. Specify how job-to-job changes, gaps, attrition and competing exits are treated.",
      "evidence": [
        "A34"
      ],
      "note": "Frank et al. discuss absenteeism and productivity costs. The specific pathway to loss of employment is a hypothesis, conditional on workplace accommodation and labour protections."
    },
    {
      "id": "V33",
      "label": "Unmet-needs prevalence gap",
      "group": "equity",
      "definition": "Percentage-point difference in the prevalence of at least one unmet built-environment need: residents facing disadvantage minus the defined reference group. Agree group-appropriate thresholds for the five stated needs domains before measurement. This proposed non-compensatory indicator is not a validated scale; report each domain alongside it. A positive gap means unmet needs are more common among the residents facing disadvantage.",
      "domains": [
        "Well-being",
        "Access",
        "Mobility",
        "Shelter",
        "Safety"
      ],
      "x": 1710,
      "y": 430,
      "measurementNote": "Gap (percentage points) = percentage with at least one unmet need among residents facing disadvantage − percentage with at least one unmet need in the reference group. Keep group membership, thresholds and reporting period fixed; no domain weights."
    },
    {
      "id": "V34",
      "label": "Poor-health prevalence gap",
      "group": "equity",
      "definition": "Percentage-point difference in poor-self-rated-health prevalence: residents facing disadvantage minus the defined reference group, using the same survey definition and period. A positive gap means poor self-rated health is more common among the residents facing disadvantage. Interpreting it as inequity additionally requires an assessment of unfairness and avoidability; physical or mental morbidity does not mechanically determine self-rating.",
      "domains": [
        "Well-being"
      ],
      "x": 1710,
      "y": 880,
      "measurementNote": "Use the same self-rated health question, cut-off and period in both groups. Subtract reference-group prevalence from study-group prevalence in percentage points. S4 discusses self-rated health by population group (A36). This particular contrast is a proposed measure."
    },
    {
      "id": "V36",
      "label": "Green-space accessibility",
      "group": "place",
      "domains": [
        "Access",
        "Mobility",
        "Well-being"
      ],
      "definition": "Share of residents who can reach and enter at least one public green space via a usable route within a prespecified travel-time budget during relevant opening hours.",
      "measurementNote": "Map routes to usable entrances for each group’s mobility requirements. Use the same time budget, periods and eligibility rules for the comparison group. Report the two coverage percentages separately.",
      "note": "Accessibility measures an opportunity. Actual visits also depend on safety, facilities, competing demands and residents’ preferences.",
      "evidence": [
        "A37",
        "A16"
      ],
      "x": 1710,
      "y": 1160
    },
    {
      "id": "V37",
      "label": "Resident decision-making influence",
      "group": "governance",
      "domains": [
        "Shelter",
        "Access"
      ],
      "definition": "Effective agenda-setting, voting or joint decision rights held by representatives of residents facing disadvantage in the relevant planning authority.",
      "measurementNote": "Record who chooses the representatives, whose priorities they represent, their voting or agenda rights and whether decisions bind the implementing body. Attendance at a consultation alone carries no decision rights.",
      "note": "The authority’s governance arrangements enter as an institutional input. Trace the effect on the content of measures separately from their total budget. Procedural equity concerns whose priorities can shape the decision.",
      "boundary": "Institutional input",
      "evidence": [
        "A16",
        "A26",
        "A28"
      ],
      "x": 410,
      "y": 160
    }
  ],
  "edges": [
    {
      "id": "E05",
      "source": "V03",
      "target": "V14",
      "polarity": 1,
      "rationale": "Public spending earmarked for repairs, upkeep or redesign can improve park condition when the work is delivered.",
      "status": "policy",
      "evidence": [
        "A08"
      ],
      "delay": true,
      "scope": "Compare the same sites. Improvements to reachable routes and entrances have a separate path (E84). Ongoing maintenance is required."
    },
    {
      "id": "E06",
      "source": "V03",
      "target": "V15",
      "polarity": 1,
      "rationale": "Implemented service investment can improve affordable, appropriate local provision.",
      "status": "synthesis",
      "evidence": [
        "A12",
        "A20"
      ],
      "delay": true,
      "scope": "Assumes the marginal spending funds services that residents facing disadvantage can afford, reach and use. Local provision alone is insufficient."
    },
    {
      "id": "E07",
      "source": "V03",
      "target": "V16",
      "polarity": 1,
      "rationale": "Transport spending can improve usable public transport when affordability and accessibility are specified.",
      "status": "policy",
      "evidence": [
        "A16",
        "A25",
        "A30"
      ],
      "delay": true,
      "scope": "Requires inclusive service design and operating support. SECTOR CONDITION: the marginal spending reaches this intervention; total spending alone does not guarantee every sector receives more. No offsetting displacement of other local funding is assumed."
    },
    {
      "id": "E08",
      "source": "V03",
      "target": "V17",
      "polarity": 1,
      "rationale": "Allocated street investment can deliver safer and more accessible active-travel routes.",
      "status": "policy",
      "evidence": [
        "A13",
        "A25",
        "A32"
      ],
      "delay": true,
      "scope": "SECTOR CONDITION: the marginal spending reaches this intervention; total spending alone does not guarantee every sector receives more. No offsetting displacement of other local funding is assumed."
    },
    {
      "id": "E09",
      "source": "V03",
      "target": "V06",
      "polarity": 1,
      "rationale": "Targeted housing programs can finance healthier homes for underserved residents.",
      "status": "policy",
      "evidence": [
        "A23",
        "A25"
      ],
      "delay": true,
      "scope": "Assumes quality gains reach original residents facing disadvantage and preserve affordability. SECTOR CONDITION: the marginal spending reaches this intervention; total spending alone does not guarantee every sector receives more. No offsetting displacement of other local funding is assumed."
    },
    {
      "id": "E10",
      "source": "V03",
      "target": "V07",
      "polarity": 1,
      "rationale": "Targeted retrofit programs can improve energy performance in homes occupied by households facing disadvantage.",
      "status": "policy",
      "evidence": [
        "A23",
        "A26"
      ],
      "delay": true,
      "scope": "With appropriate ventilation, installation and financial support. SECTOR CONDITION: the marginal spending reaches this intervention; total spending alone does not guarantee every sector receives more. No offsetting displacement of other local funding is assumed."
    },
    {
      "id": "E12",
      "source": "V04",
      "target": "V03",
      "polarity": 1,
      "rationale": "An operational equity response can redirect resources to underserved needs.",
      "status": "policy",
      "evidence": [
        "A12",
        "A25",
        "A28"
      ],
      "delay": true,
      "scope": "Requires monitoring, mandate, budget, coordination and implementation."
    },
    {
      "id": "E13",
      "source": "V04",
      "target": "V05",
      "polarity": 1,
      "rationale": "An operational response can fund and enforce affordable housing protection.",
      "status": "policy",
      "evidence": [
        "A25",
        "A26"
      ],
      "delay": true,
      "scope": "This is a proposed intervention response, not an observed automatic feedback."
    },
    {
      "id": "E14",
      "source": "V33",
      "target": "V04",
      "polarity": 1,
      "rationale": "A detected widening of unmet-needs disparities may trigger stronger equity action.",
      "status": "policy",
      "evidence": [
        "A12",
        "A28"
      ],
      "delay": true,
      "scope": "Institutions monitor a positive unmet-needs gap for residents facing disadvantage and can act on further deterioration. An increase from a negative signed value toward zero can represent convergence."
    },
    {
      "id": "E15",
      "source": "V34",
      "target": "V04",
      "polarity": 1,
      "rationale": "A detected poor-self-rated-health gap judged unfair and avoidable may increase equity-focused policy effort.",
      "status": "policy",
      "evidence": [
        "A16",
        "A28"
      ],
      "delay": true,
      "scope": "This response assumes a monitored, positive poor-health gap, judged unfair and avoidable, and an institution willing and able to act on a worsening shortfall."
    },
    {
      "id": "E16",
      "source": "V22",
      "target": "V04",
      "polarity": 1,
      "rationale": "A worsening injury burden among residents facing disadvantage may prompt an equity-focused safety response.",
      "status": "policy",
      "evidence": [
        "A13",
        "A32"
      ],
      "delay": true,
      "scope": "MODEL ASSUMPTION: surveillance identifies the burden and decision makers act."
    },
    {
      "id": "E17",
      "source": "V05",
      "target": "V08",
      "polarity": -1,
      "rationale": "Effective affordability measures can reduce tenure-cost pressure on protected households.",
      "status": "policy",
      "evidence": [
        "A26"
      ],
      "delay": true,
      "scope": "Refers to realized protective coverage, not any policy bearing an affordability label."
    },
    {
      "id": "E18",
      "source": "V05",
      "target": "V10",
      "polarity": -1,
      "rationale": "Secure affordable provision and enforceable tenure safeguards can reduce insecurity.",
      "status": "policy",
      "evidence": [
        "A24",
        "A26"
      ],
      "delay": true,
      "scope": ""
    },
    {
      "id": "E19",
      "source": "V05",
      "target": "V11",
      "polarity": -1,
      "rationale": "Effective protections can help original residents remain through neighborhood change.",
      "status": "policy",
      "evidence": [
        "A26"
      ],
      "delay": true,
      "scope": "Coverage, enforcement, eligibility and housing supply matter."
    },
    {
      "id": "E21",
      "source": "V14",
      "target": "V12",
      "polarity": 1,
      "rationale": "Where a green-space improvement increases demand for nearby rental housing, rents on comparable market-exposed units may rise.",
      "status": "synthesis",
      "evidence": [
        "A22"
      ],
      "delay": true,
      "scope": "Rana links green upgrades to property values and living costs. A rent effect requires amenity-related rental demand, exposed tenancies and limited supply response or weak price protections. Hold external redevelopment pressure (V13) fixed when tracing this path."
    },
    {
      "id": "E24",
      "source": "V12",
      "target": "V08",
      "polarity": 1,
      "rationale": "Higher market rents raise the housing-payment burden of market-exposed renters when they affect paid rent, with disposable income fixed.",
      "status": "reported",
      "evidence": [
        "A18"
      ],
      "delay": true,
      "scope": "Exposed new or renewing tenancies only; no automatic effect on protected renters, owners without mortgages or fixed mortgage payments. Pass-through can be delayed."
    },
    {
      "id": "E25",
      "source": "V13",
      "target": "V12",
      "polarity": 1,
      "rationale": "Externally driven redevelopment and socioeconomic replacement pressure can raise rents on comparable units where landlords can reprice them.",
      "status": "reported",
      "evidence": [
        "A18",
        "A21"
      ],
      "delay": true,
      "scope": "Measure V13 independently of V12 and of any demand attributed to the focal green improvement. Tenure, supply and rent protections can change the effect."
    },
    {
      "id": "E27",
      "source": "V13",
      "target": "V15",
      "polarity": -1,
      "rationale": "Commercial replacement can reduce access to locally appropriate affordable services for original residents.",
      "status": "reported",
      "evidence": [
        "A20"
      ],
      "delay": true,
      "scope": "Effective affordable access can fall even when aggregate amenity counts rise."
    },
    {
      "id": "E28",
      "source": "V08",
      "target": "V10",
      "polarity": 1,
      "rationale": "Persistent tenure-cost strain can undermine confidence in retaining adequate housing.",
      "status": "synthesis",
      "evidence": [
        "A18",
        "A24"
      ],
      "delay": false,
      "scope": ""
    },
    {
      "id": "E29",
      "source": "V08",
      "target": "V29",
      "polarity": 1,
      "rationale": "Higher housing cost burden can intensify chronic financial strain.",
      "status": "reported",
      "evidence": [
        "A18"
      ],
      "delay": false,
      "scope": ""
    },
    {
      "id": "E30",
      "source": "V10",
      "target": "V29",
      "polarity": 1,
      "rationale": "Uncertain housing security can sustain psychological strain.",
      "status": "reported",
      "evidence": [
        "A24"
      ],
      "delay": false,
      "scope": ""
    },
    {
      "id": "E31",
      "source": "V08",
      "target": "V11",
      "polarity": 1,
      "rationale": "Unaffordable tenure costs can compel original residents to move.",
      "status": "reported",
      "evidence": [
        "A18"
      ],
      "delay": true,
      "scope": "Conditional on resources, protections, arrears processes and available alternatives."
    },
    {
      "id": "E32",
      "source": "V11",
      "target": "V28",
      "polarity": -1,
      "rationale": "Forced moves can break established support networks and local collective capacity.",
      "status": "synthesis",
      "evidence": [
        "A18",
        "A19"
      ],
      "delay": true,
      "scope": "A forced move must disrupt established relationships and collective support among original residents. Follow the same residents after relocation."
    },
    {
      "id": "E33",
      "source": "V11",
      "target": "V29",
      "polarity": 1,
      "rationale": "The disruption of an involuntary move may sustain stress if households lose control over housing or access to support.",
      "status": "synthesis",
      "evidence": [
        "A18",
        "A19"
      ],
      "delay": false,
      "scope": "This pathway extends the discussion of financial and social displacement to the period following a physical move. Available support and conditions at the destination may modify the response."
    },
    {
      "id": "E34",
      "source": "V01",
      "target": "V06",
      "polarity": 1,
      "rationale": "Higher disposable income can improve access to healthier housing where suitable supply is available.",
      "status": "synthesis",
      "evidence": [
        "A22"
      ],
      "delay": true,
      "scope": "Model inference, not a separately established effect in S5. Discrimination, supply constraints, tenure and protected housing can interrupt the relationship."
    },
    {
      "id": "E35",
      "source": "V06",
      "target": "V30",
      "polarity": -1,
      "rationale": "Reduced damp, pollutants and other housing hazards can reduce physical morbidity.",
      "status": "reported",
      "evidence": [
        "A23"
      ],
      "delay": true,
      "scope": "Housing quality is multidimensional; no universal magnitude is asserted."
    },
    {
      "id": "E36",
      "source": "V07",
      "target": "V09",
      "polarity": -1,
      "rationale": "Improved energy performance can reduce required energy expenditure for adequate comfort.",
      "status": "reported",
      "evidence": [
        "A23"
      ],
      "delay": true,
      "scope": "Assumes service needs, tariffs, ventilation and financing costs do not offset savings."
    },
    {
      "id": "E37",
      "source": "V09",
      "target": "V29",
      "polarity": 1,
      "rationale": "A larger required energy-cost share can intensify chronic household financial strain.",
      "status": "synthesis",
      "evidence": [
        "A23"
      ],
      "delay": false,
      "scope": ""
    },
    {
      "id": "E38",
      "source": "V14",
      "target": "V28",
      "polarity": 1,
      "rationale": "Better-maintained, welcoming spaces may support encounters that build inclusive social ties among neighbours.",
      "status": "reported",
      "evidence": [
        "A08",
        "A15"
      ],
      "delay": true,
      "scope": "Compare similar accessibility (V36) and opportunities to meet. Whether contact supports trust depends on who uses the space and on their experience."
    },
    {
      "id": "E41",
      "source": "V26",
      "target": "V27",
      "polarity": -1,
      "rationale": "Visible disorder can reduce feelings of neighborhood safety.",
      "status": "reported",
      "evidence": [
        "A10"
      ],
      "delay": false,
      "scope": ""
    },
    {
      "id": "E42",
      "source": "V27",
      "target": "V28",
      "polarity": 1,
      "rationale": "Feeling safe can support public-space use and neighborly interaction.",
      "status": "synthesis",
      "evidence": [
        "A10"
      ],
      "delay": true,
      "scope": "Assumes that feeling safer changes actual use of shared places and leads to repeated, inclusive contact that can build cohesion."
    },
    {
      "id": "E43",
      "source": "V27",
      "target": "V21",
      "polarity": 1,
      "rationale": "Feeling safer can increase walking and cycling for transport when it changes participation or trip choices.",
      "status": "association",
      "evidence": [
        "A13",
        "A33"
      ],
      "delay": false,
      "scope": "Transport activity only. Greater willingness must translate into additional active-travel time; essential journeys may persist even when people feel unsafe."
    },
    {
      "id": "E44",
      "source": "V14",
      "target": "V29",
      "polarity": -1,
      "rationale": "People able to reach a green space may use a better-maintained and more restorative setting to recover from stress.",
      "status": "association",
      "evidence": [
        "A08",
        "A24"
      ],
      "delay": false,
      "scope": "The pathway requires visits by the study residents. Differences in accessibility and safety, or selection into visiting, can explain part of an observed association."
    },
    {
      "id": "E45",
      "source": "V14",
      "target": "V25",
      "polarity": -1,
      "rationale": "Green-space improvements can lower heat exposure when they increase effective vegetation, shade or cooling at places residents facing disadvantage use.",
      "status": "synthesis",
      "evidence": [
        "A09"
      ],
      "delay": false,
      "scope": "Cooling requires additional vegetation or shade where residents experience heat. Residents may benefit on adjoining routes as well as inside a park. A tidier site alone need not reduce heat exposure."
    },
    {
      "id": "E46",
      "source": "V14",
      "target": "V21",
      "polarity": 1,
      "rationale": "Usable green corridors may support walking or cycling for transport when they connect everyday origins and destinations.",
      "status": "synthesis",
      "evidence": [
        "A11",
        "A29"
      ],
      "delay": false,
      "scope": "This pathway concerns the condition of a green corridor used for practical journeys. Active-travel time can rise if more people take active trips. A shorter route or more recreational visits alone does not establish that change."
    },
    {
      "id": "E47",
      "source": "V18",
      "target": "V21",
      "polarity": 1,
      "rationale": "Connected nearby destinations can increase active-travel time if more people or more trips switch to walking and cycling.",
      "status": "synthesis",
      "evidence": [
        "A29"
      ],
      "delay": true,
      "scope": "TIME-AGGREGATION CONDITION: proximity also shortens trips. The positive link applies only where added participation or frequency outweighs shorter duration per trip. Walkability-to-mode-choice evidence does not establish a universal positive effect on minutes."
    },
    {
      "id": "E48",
      "source": "V18",
      "target": "V19",
      "polarity": -1,
      "rationale": "Proximate connected destinations can reduce the need for private motorized trips.",
      "status": "reported",
      "evidence": [
        "A11",
        "A29"
      ],
      "delay": true,
      "scope": "Mode substitution requires suitable services and feasible alternatives."
    },
    {
      "id": "E49",
      "source": "V18",
      "target": "V27",
      "polarity": 1,
      "rationale": "Complementary uses can sustain street presence and informal surveillance.",
      "status": "reported",
      "evidence": [
        "A10"
      ],
      "delay": false,
      "scope": "A contextual mechanism; density alone is not assigned a universal safety effect."
    },
    {
      "id": "E50",
      "source": "V16",
      "target": "V19",
      "polarity": -1,
      "rationale": "Usable public transport can substitute for otherwise necessary car travel.",
      "status": "synthesis",
      "evidence": [
        "A29",
        "A30"
      ],
      "delay": true,
      "scope": "Assumes mode substitution rather than exclusively additional journeys."
    },
    {
      "id": "E51",
      "source": "V16",
      "target": "V28",
      "polarity": 1,
      "rationale": "Affordable accessible transport can enable social journeys and reduce exclusion.",
      "status": "reported",
      "evidence": [
        "A30"
      ],
      "delay": true,
      "scope": ""
    },
    {
      "id": "E52",
      "source": "V17",
      "target": "V21",
      "polarity": 1,
      "rationale": "Safe, accessible routes and crossings can make active travel more feasible.",
      "status": "reported",
      "evidence": [
        "A13",
        "A29",
        "A32"
      ],
      "delay": true,
      "scope": "Safe routes must increase participation, journey frequency or duration enough to increase total active-travel time. Route shortening or substitution from other walking trips can yield little or no time change."
    },
    {
      "id": "E53",
      "source": "V17",
      "target": "V22",
      "polarity": -1,
      "rationale": "Protective street design and speed management can reduce population injury burden.",
      "status": "reported",
      "evidence": [
        "A32"
      ],
      "delay": true,
      "scope": "At comparable travel exposure; induced activity is represented separately."
    },
    {
      "id": "E54",
      "source": "V21",
      "target": "V22",
      "polarity": 1,
      "rationale": "At unchanged injury hazard per unit of active-travel time, more walking/cycling transport exposure increases injuries per resident.",
      "status": "association",
      "evidence": [
        "A32"
      ],
      "delay": false,
      "scope": "EXPOSURE CONDITION: hazard per unit of time, route mix and reporting stay fixed and hazard is nonzero. Incidence = exposure per resident × injury hazard per unit exposure. Safer routes and safety-in-numbers can lower hazard, so the net observed effect may be zero or negative. This is not a claim that exercise or cycling inherently worsens safety."
    },
    {
      "id": "E55",
      "source": "V22",
      "target": "V27",
      "polarity": -1,
      "rationale": "Experienced or visible road danger may lower perceived safety of local travel.",
      "status": "synthesis",
      "evidence": [
        "A13",
        "A33"
      ],
      "delay": false,
      "scope": "Residents observe or learn of relevant active-travel injuries and update perceptions. Media coverage, near misses and crime affect perceived safety independently."
    },
    {
      "id": "E56",
      "source": "V19",
      "target": "V20",
      "polarity": 1,
      "rationale": "Greater reliance on private motorized trips tends to add vehicle traffic.",
      "status": "synthesis",
      "evidence": [
        "A31"
      ],
      "delay": true,
      "scope": "CROSS-LEVEL CONDITION: changed car trips made by residents facing disadvantage use the modeled streets and are not offset by other travelers, route diversion, freight or induced traffic. Hold occupancy and trip distance explicit."
    },
    {
      "id": "E57",
      "source": "V20",
      "target": "V23",
      "polarity": 1,
      "rationale": "Additional vehicle traffic can increase pollutant emissions and local exposure.",
      "status": "reported",
      "evidence": [
        "A31"
      ],
      "delay": false,
      "scope": "Depends on fleet, dispersion, proximity, routes and other sources."
    },
    {
      "id": "E58",
      "source": "V20",
      "target": "V24",
      "polarity": 1,
      "rationale": "Motor traffic is a source of harmful environmental noise.",
      "status": "reported",
      "evidence": [
        "A14",
        "A31"
      ],
      "delay": false,
      "scope": "Vehicle speeds, barriers, fleet and building design moderate exposure."
    },
    {
      "id": "E59",
      "source": "V20",
      "target": "V22",
      "polarity": 1,
      "rationale": "Greater motor traffic can increase conflict exposure for vulnerable road users.",
      "status": "reported",
      "evidence": [
        "A32"
      ],
      "delay": false,
      "scope": "Compare similar road design, traffic speeds, injury reporting and nonzero walking or cycling exposure. Slower traffic under congestion can offset the effect of traffic volume."
    },
    {
      "id": "E60",
      "source": "V23",
      "target": "V30",
      "polarity": 1,
      "rationale": "Pollutant exposure can contribute to respiratory and cardiovascular morbidity.",
      "status": "reported",
      "evidence": [
        "A14",
        "A31"
      ],
      "delay": true,
      "scope": ""
    },
    {
      "id": "E61",
      "source": "V24",
      "target": "V29",
      "polarity": 1,
      "rationale": "Persistent noise can disturb sleep and activate stress responses.",
      "status": "reported",
      "evidence": [
        "A14",
        "A31"
      ],
      "delay": false,
      "scope": ""
    },
    {
      "id": "E62",
      "source": "V25",
      "target": "V30",
      "polarity": 1,
      "rationale": "Harmful heat can increase acute illness and aggravate existing physical disease.",
      "status": "reported",
      "evidence": [
        "A09",
        "A14"
      ],
      "delay": false,
      "scope": "Vulnerability and access to cooling modify effects."
    },
    {
      "id": "E63",
      "source": "V21",
      "target": "V30",
      "polarity": -1,
      "rationale": "Physical activity accumulated through walking and cycling for transport can reduce chronic physical disease risk.",
      "status": "reported",
      "evidence": [
        "A29"
      ],
      "delay": true,
      "scope": "Activity-mediated pathway, with pollution and injury pathways considered separately. Exposure intensity, baseline activity and substitution from other exercise matter; more travel minutes do not imply a net health gain in every setting."
    },
    {
      "id": "E64",
      "source": "V29",
      "target": "V30",
      "polarity": 1,
      "rationale": "Prolonged stress may contribute to cumulative physical disease pathways.",
      "status": "synthesis",
      "evidence": [
        "A14",
        "A31"
      ],
      "delay": true,
      "scope": "A coarse synthesis, not a quantified stress–disease coefficient."
    },
    {
      "id": "E65",
      "source": "V29",
      "target": "V31",
      "polarity": 1,
      "rationale": "Persistent stress can contribute to adverse mental health.",
      "status": "synthesis",
      "evidence": [
        "A14",
        "A19",
        "A24"
      ],
      "delay": true,
      "scope": "Stress and clinical mental ill health are distinct constructs."
    },
    {
      "id": "E66",
      "source": "V28",
      "target": "V29",
      "polarity": -1,
      "rationale": "Inclusive support networks can buffer persistent psychosocial strain.",
      "status": "reported",
      "evidence": [
        "A19",
        "A30"
      ],
      "delay": false,
      "scope": ""
    },
    {
      "id": "E67",
      "source": "V30",
      "target": "V32",
      "polarity": -1,
      "rationale": "Among working-age residents employed at baseline, persistent morbidity may reduce the probability of retaining paid employment through follow-up.",
      "status": "synthesis",
      "evidence": [
        "A34"
      ],
      "delay": true,
      "scope": "Frank et al. discuss absenteeism and productivity costs. Extending this to later employment exit is an inference. Temporary absence may leave employment intact. Job protection, accommodation and recovery can interrupt the proposed pathway."
    },
    {
      "id": "E68",
      "source": "V32",
      "target": "V01",
      "polarity": 1,
      "rationale": "Retaining paid employment can sustain earnings and disposable income in the households of the same baseline-employed residents.",
      "status": "synthesis",
      "evidence": [
        "A34"
      ],
      "delay": true,
      "scope": "Compare the same linked residents and households over time. Changes in wages, hours, earnings of other household members, taxes and transfers may offset the income effect. Frank et al. do not estimate this household-level link."
    },
    {
      "id": "E70",
      "source": "V06",
      "target": "V33",
      "polarity": -1,
      "rationale": "Closing the healthy-housing shortfall experienced by residents facing disadvantage can narrow the shelter-needs gap.",
      "status": "indicator",
      "evidence": [
        "A12",
        "A23"
      ],
      "delay": false,
      "scope": "PROPOSED INDICATOR: the change crosses an agreed unmet-need threshold for affected residents facing disadvantage; reference-group outcomes and definitions are fixed. Removing one unmet need reduces the any-unmet-need prevalence only for people with no other unmet needs. Equal improvements in both groups need not narrow the gap; zero effects are possible."
    },
    {
      "id": "E71",
      "source": "V15",
      "target": "V33",
      "polarity": -1,
      "rationale": "Removing barriers that prevent residents facing disadvantage from using essential services can narrow the access gap.",
      "status": "indicator",
      "evidence": [
        "A12",
        "A20"
      ],
      "delay": false,
      "scope": "PROPOSED INDICATOR: the change crosses an agreed unmet-need threshold for affected residents facing disadvantage; reference-group outcomes and definitions are fixed. Removing one unmet need reduces the any-unmet-need prevalence only for people with no other unmet needs. Equal improvements in both groups need not narrow the gap; zero effects are possible."
    },
    {
      "id": "E72",
      "source": "V16",
      "target": "V33",
      "polarity": -1,
      "rationale": "Meeting underserved groups' transport requirements can narrow unmet mobility needs.",
      "status": "indicator",
      "evidence": [
        "A12",
        "A16",
        "A30"
      ],
      "delay": false,
      "scope": "PROPOSED INDICATOR: the change crosses an agreed unmet-need threshold for affected residents facing disadvantage; reference-group outcomes and definitions are fixed. Removing one unmet need reduces the any-unmet-need prevalence only for people with no other unmet needs. Equal improvements in both groups need not narrow the gap; zero effects are possible."
    },
    {
      "id": "E73",
      "source": "V17",
      "target": "V33",
      "polarity": -1,
      "rationale": "Accessible safe routes can narrow underserved groups' mobility and safety shortfalls.",
      "status": "indicator",
      "evidence": [
        "A12",
        "A13",
        "A32"
      ],
      "delay": false,
      "scope": "PROPOSED INDICATOR: the change crosses an agreed unmet-need threshold for affected residents facing disadvantage; reference-group outcomes and definitions are fixed. Removing one unmet need reduces the any-unmet-need prevalence only for people with no other unmet needs. Equal improvements in both groups need not narrow the gap; zero effects are possible."
    },
    {
      "id": "E74",
      "source": "V10",
      "target": "V33",
      "polarity": 1,
      "rationale": "Disproportionately worsening housing insecurity can widen unmet shelter needs.",
      "status": "indicator",
      "evidence": [
        "A12",
        "A24"
      ],
      "delay": false,
      "scope": "PROPOSED INDICATOR: the change crosses an agreed unmet-need threshold for affected residents facing disadvantage; reference-group outcomes and definitions are fixed. Removing one unmet need reduces the any-unmet-need prevalence only for people with no other unmet needs. Equal improvements in both groups need not narrow the gap; zero effects are possible."
    },
    {
      "id": "E75",
      "source": "V25",
      "target": "V33",
      "polarity": 1,
      "rationale": "Disproportionate harmful heat exposure can widen unmet health-protection needs.",
      "status": "indicator",
      "evidence": [
        "A09",
        "A14"
      ],
      "delay": false,
      "scope": "PROPOSED INDICATOR: the change crosses an agreed unmet-need threshold for affected residents facing disadvantage; reference-group outcomes and definitions are fixed. Removing one unmet need reduces the any-unmet-need prevalence only for people with no other unmet needs. Equal improvements in both groups need not narrow the gap; zero effects are possible."
    },
    {
      "id": "E76",
      "source": "V27",
      "target": "V33",
      "polarity": -1,
      "rationale": "Improving the perceived ability of residents facing disadvantage to use places safely can narrow the safety-needs gap.",
      "status": "indicator",
      "evidence": [
        "A10",
        "A12",
        "A33"
      ],
      "delay": false,
      "scope": "PROPOSED INDICATOR: the change crosses an agreed unmet-need threshold for affected residents facing disadvantage; reference-group outcomes and definitions are fixed. Removing one unmet need reduces the any-unmet-need prevalence only for people with no other unmet needs. Equal improvements in both groups need not narrow the gap; zero effects are possible."
    },
    {
      "id": "E77",
      "source": "V30",
      "target": "V34",
      "polarity": 1,
      "rationale": "Worsening physical ill health may raise poor-self-rated-health prevalence among residents facing disadvantage and thereby widen the gap.",
      "status": "synthesis",
      "evidence": [
        "A12",
        "A14",
        "A36"
      ],
      "delay": false,
      "scope": "OUTCOME-MAPPING ASSUMPTION: morbidity changes self-rated health and deterioration among residents facing disadvantage exceeds reference-group deterioration. Self-rating, survey thresholds and population composition are held comparable. This is not a mechanical identity or proof of unfairness. S4 documents the use of self-rated health across groups. The direction from morbidity to the proposed gap is a modelling assumption."
    },
    {
      "id": "E78",
      "source": "V31",
      "target": "V34",
      "polarity": 1,
      "rationale": "Worsening mental ill health may raise poor-self-rated-health prevalence among residents facing disadvantage and thereby widen the gap.",
      "status": "synthesis",
      "evidence": [
        "A12",
        "A19",
        "A36"
      ],
      "delay": false,
      "scope": "OUTCOME-MAPPING ASSUMPTION: morbidity changes self-rated health and deterioration among residents facing disadvantage exceeds reference-group deterioration. Self-rating, survey thresholds and population composition are held comparable. This is not a mechanical identity or proof of unfairness. S4 documents the use of self-rated health across groups. The direction from morbidity to the proposed gap is a modelling assumption."
    },
    {
      "id": "E79",
      "source": "V01",
      "target": "V08",
      "polarity": -1,
      "status": "definition",
      "evidence": [],
      "delay": false,
      "rationale": "With housing payments fixed and disposable income positive, more income reduces the household housing-payment-to-income ratio.",
      "scope": "DEFINITIONAL RELATIONSHIP: burden = payment / disposable income; derivative with respect to income = -payment / income squared. Zero payments imply zero sensitivity. Evaluate the same households, then aggregate with a fixed rule. Zero/negative incomes and changes in household composition fall outside this ratio domain.",
      "derivation": "For C >= 0 and Y > 0: B = C/Y; partial B/partial Y = -C/Y^2 <= 0.",
      "evidenceBasis": "Algebraic consequence of the stated variable definitions; not an empirical finding attributed to a paper."
    },
    {
      "id": "E80",
      "source": "V01",
      "target": "V09",
      "polarity": -1,
      "status": "definition",
      "evidence": [],
      "delay": false,
      "rationale": "With energy payments fixed and disposable income positive, more income reduces the household energy-payment-to-income ratio.",
      "scope": "DEFINITIONAL RELATIONSHIP: burden = payment / disposable income; derivative with respect to income = -payment / income squared. Zero payments imply zero sensitivity. Evaluate the same households, then aggregate with a fixed rule. Zero/negative incomes and changes in household composition fall outside this ratio domain.",
      "derivation": "For C >= 0 and Y > 0: B = C/Y; partial B/partial Y = -C/Y^2 <= 0.",
      "evidenceBasis": "Algebraic consequence of the stated variable definitions; not an empirical finding attributed to a paper."
    },
    {
      "id": "E81",
      "source": "V36",
      "target": "V28",
      "polarity": 1,
      "status": "synthesis",
      "evidence": [
        "A37",
        "A08",
        "A15"
      ],
      "delay": true,
      "rationale": "Reachable parks can give more neighbours opportunities to meet and build inclusive social ties.",
      "scope": "Actual use, inclusive encounters and repeated contact mediate this proposal. Compare similar site quality. Merely providing a reachable entrance need not change social cohesion."
    },
    {
      "id": "E82",
      "source": "V36",
      "target": "V29",
      "polarity": -1,
      "status": "synthesis",
      "evidence": [
        "A37",
        "A08"
      ],
      "delay": true,
      "rationale": "Being able to reach and enter a green space can make restorative visits possible and may lower persistent stress.",
      "scope": "Stress recovery requires actual use and a setting suited to respite. Time constraints, unsafe conditions or unaffordable travel can weaken the pathway."
    },
    {
      "id": "E83",
      "source": "V37",
      "target": "V05",
      "polarity": 1,
      "status": "policy",
      "evidence": [
        "A26",
        "A16",
        "A28"
      ],
      "delay": true,
      "rationale": "Residents with effective decision rights can help direct housing measures toward the affordability or tenure protections they have identified as priorities.",
      "scope": "This proposed positive sign requires inclusive representation, independently documented demand for affordability, a housing mandate and funded implementation. Influence may instead shift other priorities. Assess delivered protections separately from decision rights and total spending."
    },
    {
      "id": "E84",
      "source": "V03",
      "target": "V36",
      "polarity": 1,
      "status": "policy",
      "evidence": [
        "A16",
        "A37"
      ],
      "delay": true,
      "rationale": "Spending on barrier removal can extend the share of residents who can reach and enter a green space.",
      "scope": "Funding must deliver usable connections or entrances serving the study group, with continuing public access. Compare the same residents, mobility needs and travel-time threshold."
    }
  ],
  "loops": [
    {
      "id": "R5",
      "name": "Health, employment retention and household resources",
      "type": "R",
      "nodes": [
        "V01",
        "V06",
        "V30",
        "V32"
      ],
      "edges": [
        "E34",
        "E35",
        "E67",
        "E68"
      ],
      "mechanism": "For working-age residents employed at baseline, higher household resources may support healthier housing and reduce morbidity. Better health may help residents retain employment and sustain income in the same households.",
      "equityEffect": "This is a possible household advantage or disadvantage cycle among baseline workers. Assess equity by comparing outcomes with an equivalently defined reference cohort, including residents who subsequently leave work.",
      "assumptions": [
        "Use the same baseline-employed cohort for the entire loop. Follow linked households and residents who leave employment or move.",
        "Residents can obtain healthier housing when resources improve, and gains reach the residents being followed.",
        "Temporary sick leave can preserve employment and pay. Longer-term exit depends on illness severity, job protection and accommodation.",
        "Retained employment affects household disposable income only to the extent that net earnings change."
      ],
      "basis": "Rana informs the housing and health pathways. Frank et al. discuss lost productivity and absence. Employment retention and the return to household income are conditional extensions.",
      "negativeLinks": 2,
      "polarityProduct": 1,
      "delay": true,
      "evidenceCategory": "Exploratory closure",
      "reviewNote": "The proposed loop does not estimate an effect on employment or establish a change in employment rates across the whole working-age population.",
      "scope": "Trace every step for the same cohort of working-age residents employed at baseline and for their linked households over follow-up. For equity comparisons, apply the same eligibility rule in both groups."
    },
    {
      "id": "B1",
      "name": "Equity-responsive housing protection",
      "type": "B",
      "nodes": [
        "V33",
        "V04",
        "V05",
        "V10"
      ],
      "edges": [
        "E14",
        "E13",
        "E18",
        "E74"
      ],
      "mechanism": "A widening needs gap is detected and acted on. Effective housing protections reduce insecurity, which can reduce the disproportionate unmet shelter need that triggered action.",
      "equityEffect": "Effective housing protection can narrow a positive unmet-needs gap if it reaches original residents facing disadvantage. Delays postpone the effect. A response that is never implemented leaves this loop inactive.",
      "assumptions": [
        "Monitoring and political willingness activate the response.",
        "Protections are financed, enforced and accessible.",
        "Improvement among residents facing disadvantage exceeds reference-group improvement.",
        "Protection must change whether a resident has any unmet need. Resolving a shelter need leaves the indicator unchanged for someone with another unmet need."
      ],
      "basis": "Proposed policy balancing loop; response activation is a model assumption informed by S2 and S5 recommendations.",
      "negativeLinks": 1,
      "polarityProduct": -1,
      "delay": true,
      "evidenceCategory": "Policy-design hypothesis",
      "reviewNote": "Feedback exists only if an unmet-needs gap is monitored and a housing response is authorized, funded and delivered."
    },
    {
      "id": "B2",
      "name": "Equity-responsive transport access",
      "type": "B",
      "nodes": [
        "V33",
        "V04",
        "V03",
        "V16"
      ],
      "edges": [
        "E14",
        "E12",
        "E07",
        "E72"
      ],
      "mechanism": "Detected mobility shortfalls prompt an equity response and targeted spending. Inclusive public transport reduces unmet mobility needs among residents facing disadvantage and the disparity prompting action.",
      "equityEffect": "Can reduce access and mobility inequities; capital spending alone is insufficient without affordable reliable operations.",
      "assumptions": [
        "Needs monitoring identifies the mobility component of the gap.",
        "Budgets are directed to underserved groups and translate into usable transport.",
        "The disparity indicator is conditional on relative improvement.",
        "The intervention changes the prevalence of at least one unmet need, accounting for overlapping needs, and the reference-group gap does not offset the gain."
      ],
      "basis": "Proposed policy balancing loop; S2, S3, S5 and S6 motivate interventions but do not establish automatic feedback.",
      "negativeLinks": 1,
      "polarityProduct": -1,
      "delay": true,
      "evidenceCategory": "Policy-design hypothesis",
      "reviewNote": "Feedback exists only if monitored needs trigger transit investment that reaches the disadvantaged group."
    },
    {
      "id": "B3",
      "name": "Safety-responsive street investment",
      "type": "B",
      "nodes": [
        "V22",
        "V04",
        "V03",
        "V17"
      ],
      "edges": [
        "E16",
        "E12",
        "E08",
        "E53"
      ],
      "mechanism": "An injury burden prompts action and street investment. Delivered protective infrastructure lowers road danger, reducing the signal that triggered intervention.",
      "equityEffect": "Street protection may reduce resident injury incidence. A positive between-group injury gap narrows if incidence falls more among residents facing disadvantage than in the reference group, using comparable periods and denominators.",
      "assumptions": [
        "The injury signal activates an equity-focused response.",
        "Investment is delivered, maintained and protective at comparable exposure.",
        "Safety-in-numbers and induced activity can change net injury rates."
      ],
      "basis": "Conditional intervention loop based on S6 traffic-safety measures and S3 inclusive-city recommendations.",
      "negativeLinks": 1,
      "polarityProduct": -1,
      "delay": true,
      "evidenceCategory": "Policy-design hypothesis",
      "reviewNote": "Feedback requires injury surveillance, political response and effective safety investment."
    },
    {
      "id": "B5",
      "name": "Active-travel exposure constraint",
      "type": "B",
      "nodes": [
        "V21",
        "V22",
        "V27"
      ],
      "edges": [
        "E54",
        "E55",
        "E43"
      ],
      "mechanism": "More active-travel time can increase injuries per resident when injury hazard per unit of time is unchanged. If those injuries lower perceived safety, people reduce active travel. This balancing exposure pathway does not describe the net effect of safer walking and cycling policies.",
      "equityEffect": "Can suppress mobility and health opportunities for vulnerable groups. Safer design can interrupt this adverse constraint.",
      "assumptions": [
        "Injury hazard per unit exposure is positive and held fixed; total physical activity is not the exposure variable.",
        "Residents become aware of injuries and update perceived safety.",
        "Perceived danger reduces actual transport walking or cycling, rather than only recreational activity.",
        "Safety-in-numbers, route choice and safety infrastructure may reduce hazard and weaken or interrupt this loop."
      ],
      "basis": "Conditional counterpath from S6 Sections 5.4–5.5 and S3 safety concerns; the closed loop is a synthesis hypothesis.",
      "negativeLinks": 1,
      "polarityProduct": -1,
      "delay": false,
      "evidenceCategory": "Context-dependent hypothesis",
      "reviewNote": "Exposure-feedback scenario with fixed injury hazard and responsive safety perception; the loop can weaken or disappear when those conditions fail."
    }
  ],
  "anchors": [
    {
      "id": "A08",
      "sourceId": "S2",
      "locator": "Availability of green areas and Link 2 (social conditions); article pp.741–742",
      "paraphrase": "Green spaces provide places to meet and recover from stress. Design and upkeep influence whether people can and want to use them.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4721462/"
    },
    {
      "id": "A09",
      "sourceId": "S2",
      "locator": "Climate characteristics; article p.741",
      "paraphrase": "Vegetation cools urban environments; heat vulnerability differs by resources, age and isolation.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4721462/"
    },
    {
      "id": "A10",
      "sourceId": "S2",
      "locator": "Link 2: social conditions; article p.742",
      "paraphrase": "Neglect signals danger; mixed uses support surveillance; fear discourages activity and interaction.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4721462/"
    },
    {
      "id": "A11",
      "sourceId": "S2",
      "locator": "Physical activity and active mobility; article p.742",
      "paraphrase": "Car-oriented separation increases driving; safe accessible destinations support activity, with unequal use.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4721462/"
    },
    {
      "id": "A12",
      "sourceId": "S2",
      "locator": "Discussion and conclusions; article pp.743–744",
      "paraphrase": "Tailored interventions must address unequal starting conditions; equal facility counts cannot establish equity.",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4721462/"
    },
    {
      "id": "A13",
      "sourceId": "S3",
      "locator": "Health behaviors within the cities; PDF pp.3–4",
      "paraphrase": "Walkability and safe recreation support activity; safety concerns impede participation.",
      "url": "https://link.springer.com/content/pdf/10.1007/s40520-025-03052-1.pdf#page=4"
    },
    {
      "id": "A14",
      "sourceId": "S3",
      "locator": "Environmental risk factors; PDF pp.6–7",
      "paraphrase": "Air pollution, heat and noise create health burdens through biological and psychological pathways.",
      "url": "https://link.springer.com/content/pdf/10.1007/s40520-025-03052-1.pdf#page=6"
    },
    {
      "id": "A15",
      "sourceId": "S3",
      "locator": "Structural factors; PDF p.8",
      "paraphrase": "Green infrastructure enables social interaction; housing crowding contributes to distress.",
      "url": "https://link.springer.com/content/pdf/10.1007/s40520-025-03052-1.pdf#page=8"
    },
    {
      "id": "A16",
      "sourceId": "S3",
      "locator": "Age-friendly cities; governance; mental health services; PDF p.11",
      "paraphrase": "The review recommends accessible public spaces for older and disabled people, local community involvement in policymaking and cross-sector coordination. It also discusses unemployment in relation to mental health.",
      "url": "https://link.springer.com/content/pdf/10.1007/s40520-025-03052-1.pdf#page=11"
    },
    {
      "id": "A17",
      "sourceId": "S3",
      "locator": "Healthcare access; PDF p.10",
      "paraphrase": "Treatment costs can worsen poverty without financial protection.",
      "url": "https://link.springer.com/content/pdf/10.1007/s40520-025-03052-1.pdf#page=10"
    },
    {
      "id": "A18",
      "sourceId": "S4",
      "locator": "Section 4 and Figure 5; PDF p.11",
      "paraphrase": "Higher housing costs squeeze resources, create displacement pressure and financial distress.",
      "url": "https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1154515/pdf#page=11"
    },
    {
      "id": "A19",
      "sourceId": "S4",
      "locator": "Section 4 and Figure 5; PDF p.12",
      "paraphrase": "Social displacement disrupts support; isolation harms wellbeing; collective efficacy can buffer gentrification harms.",
      "url": "https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1154515/pdf#page=12"
    },
    {
      "id": "A20",
      "sourceId": "S4",
      "locator": "Section 4; PDF p.12",
      "paraphrase": "Commercial displacement can reduce access to affordable food and locally appropriate services.",
      "url": "https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1154515/pdf#page=12"
    },
    {
      "id": "A21",
      "sourceId": "S4",
      "locator": "Sections 3.6.1–3.6.3; PDF pp.9–11",
      "paraphrase": "Gentrification's health effects vary by population, tenure and time; displacement is not universal.",
      "url": "https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1154515/pdf#page=10"
    },
    {
      "id": "A22",
      "sourceId": "S5",
      "locator": "Introduction; PDF p.2",
      "paraphrase": "Market barriers exclude disadvantaged households; green upgrades can increase costs and displacement.",
      "url": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf#page=2"
    },
    {
      "id": "A23",
      "sourceId": "S5",
      "locator": "Sections 4.2–4.3 and Table 1; PDF pp.5–6",
      "paraphrase": "Ventilation, moisture control and safer materials support respiratory health; efficient housing reduces energy stress.",
      "url": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf#page=6"
    },
    {
      "id": "A24",
      "sourceId": "S5",
      "locator": "Table 1; PDF p.6",
      "paraphrase": "Affordable inclusive housing reduces insecurity and associated distress; green spaces support activity and wellbeing.",
      "url": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf#page=6"
    },
    {
      "id": "A25",
      "sourceId": "S5",
      "locator": "Section 5; PDF p.11",
      "paraphrase": "Coordinated funding, zoning and standards can support healthy housing; cost and political barriers impede implementation.",
      "url": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf#page=11"
    },
    {
      "id": "A26",
      "sourceId": "S5",
      "locator": "Section 6; PDF p.12",
      "paraphrase": "The review outlines affordable-unit requirements and rent protections. Community-led housing can better reflect residents’ priorities, and cooperative models and land trusts can embed affordability in their governance.",
      "url": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf#page=12"
    },
    {
      "id": "A27",
      "sourceId": "S5",
      "locator": "Section 8; PDF pp.13–14",
      "paraphrase": "Climate-responsive housing and cooling designs can protect vulnerable residents from heat and disaster exposure.",
      "url": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf#page=13"
    },
    {
      "id": "A28",
      "sourceId": "S5",
      "locator": "Section 9; PDF pp.14–15",
      "paraphrase": "Longitudinal evidence and monitoring are needed; coalitions and resident engagement can influence policy.",
      "url": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf#page=14"
    },
    {
      "id": "A29",
      "sourceId": "S6",
      "locator": "Sections 3–4.1; accepted manuscript pp.6–10",
      "paraphrase": "Connected mixed uses, active infrastructure and transit support walking; activity protects against chronic disease.",
      "url": "https://ora.ox.ac.uk/objects/uuid%3A9c42ba3a-ca01-425e-8982-69434adc1b25/download_file?safe_filename=BE-Health_final.pdf&type_of_work=Journal+article#page=9"
    },
    {
      "id": "A30",
      "sourceId": "S6",
      "locator": "Section 4.3; accepted manuscript p.13",
      "paraphrase": "Transport access reduces exclusion; shared places enable social contact; commuting can crowd out social time.",
      "url": "https://ora.ox.ac.uk/objects/uuid%3A9c42ba3a-ca01-425e-8982-69434adc1b25/download_file?safe_filename=BE-Health_final.pdf&type_of_work=Journal+article#page=13"
    },
    {
      "id": "A31",
      "sourceId": "S6",
      "locator": "Sections 5.1–5.3; accepted manuscript pp.14–17",
      "paraphrase": "Car dependence generates traffic emissions; pollution damages cardiopulmonary health; noise disrupts sleep and increases stress.",
      "url": "https://ora.ox.ac.uk/objects/uuid%3A9c42ba3a-ca01-425e-8982-69434adc1b25/download_file?safe_filename=BE-Health_final.pdf&type_of_work=Journal+article#page=14"
    },
    {
      "id": "A32",
      "sourceId": "S6",
      "locator": "Section 5.4; accepted manuscript pp.17–18",
      "paraphrase": "Road design and speed influence injury; more active-travel exposure can increase injuries without protective measures.",
      "url": "https://ora.ox.ac.uk/objects/uuid%3A9c42ba3a-ca01-425e-8982-69434adc1b25/download_file?safe_filename=BE-Health_final.pdf&type_of_work=Journal+article#page=17"
    },
    {
      "id": "A33",
      "sourceId": "S6",
      "locator": "Section 5.5; accepted manuscript pp.18–19",
      "paraphrase": "Perceived danger discourages walking and park use; disorder and insecurity contribute to distress.",
      "url": "https://ora.ox.ac.uk/objects/uuid%3A9c42ba3a-ca01-425e-8982-69434adc1b25/download_file?safe_filename=BE-Health_final.pdf&type_of_work=Journal+article#page=18"
    },
    {
      "id": "A34",
      "sourceId": "S6",
      "locator": "Section 6.4, accepted manuscript pp.22–23; especially p.23",
      "paraphrase": "Health-related costs include absenteeism and disability-related productivity losses. A planning-model example monetizes productivity benefits. This supports an economic pathway but does not estimate this model's household employment or income feedback.",
      "url": "https://ora.ox.ac.uk/objects/uuid%3A9c42ba3a-ca01-425e-8982-69434adc1b25/download_file?safe_filename=BE-Health_final.pdf&type_of_work=Journal+article#page=23"
    },
    {
      "id": "A36",
      "sourceId": "S4",
      "locator": "Section 3.6.1, Direct health outcomes; discussion of self-rated health",
      "paraphrase": "The review compares self-rated health findings across several population groups and reports variation by study and setting.",
      "url": "https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1154515/full"
    },
    {
      "id": "A37",
      "sourceId": "S2",
      "locator": "Physical activity and active mobility, article p. 742, paragraphs on accessibility, park quality and the equity lens",
      "paraphrase": "The review distinguishes perceived accessibility and proximity from maintenance, size and safety. Studies report different patterns of recreational use even where facilities are available. Access to safe, pleasant space varies across neighbourhoods.",
      "url": "https://iris.polito.it/retrieve/handle/11583/2619248/e384c42d-de37-d4b2-e053-9f05fe0a1d67/1-s2.0-S2211335515001217-main.pdf#page=7"
    }
  ],
  "sources": [
    {
      "id": "S2",
      "authors": "Elena Gelormino, Giulia Melis, Cristina Marietta and Giuseppe Costa",
      "year": 2015,
      "title": "From built environment to health inequalities: An explanatory framework based on evidence",
      "journal": "Preventive Medicine Reports 2, 737–745",
      "doi": "10.1016/j.pmedr.2015.08.019",
      "fullTextUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4721462/",
      "access": "Open-access full text",
      "note": "Review framework. Equity effects depend on social position and effective use; equal facility provision is insufficient. No universal direction is assigned to urban density.",
      "url": "https://doi.org/10.1016/j.pmedr.2015.08.019"
    },
    {
      "id": "S3",
      "authors": "Stefano Cacciatore et al.",
      "year": 2025,
      "title": "Urban health inequities and healthy longevity: traditional and emerging risk factors across the cities and policy implications",
      "journal": "Aging Clinical and Experimental Research 37, 143",
      "doi": "10.1007/s40520-025-03052-1",
      "fullTextUrl": "https://link.springer.com/article/10.1007/s40520-025-03052-1",
      "access": "Open-access journal full text",
      "note": "Narrative review. Heterogeneous evidence and policy recommendations; no estimated closed feedback responses.",
      "url": "https://doi.org/10.1007/s40520-025-03052-1"
    },
    {
      "id": "S4",
      "authors": "Sun Delong (publisher citation: Delong S)",
      "year": 2023,
      "title": "Urban health inequality in shifting environment: systematic review on the impact of gentrification on residents' health",
      "journal": "Frontiers in Public Health 11, 1154515",
      "doi": "10.3389/fpubh.2023.1154515",
      "fullTextUrl": "https://www.frontiersin.org/journals/public-health/articles/10.3389/fpubh.2023.1154515/full",
      "access": "Open-access full text",
      "note": "Systematic review of 66 empirical studies, predominantly Western and often cross-sectional. Displacement and health effects are heterogeneous. The author's displayed name and publisher citation differ in order.",
      "url": "https://doi.org/10.3389/fpubh.2023.1154515"
    },
    {
      "id": "S5",
      "authors": "Kritika Rana",
      "year": 2025,
      "title": "Sustainable Housing as a Social Determinant of Health and Wellbeing",
      "journal": "Sustainability 17(16), 7519",
      "doi": "10.3390/su17167519",
      "fullTextUrl": "https://researchers-admin.westernsydney.edu.au/ws/portalfiles/portal/319751755/sustainability-17-07519.pdf",
      "access": "Open-access journal PDF / university repository",
      "note": "Integrative review of sustainable housing, health, equity and policy. This is the PPT's Rana paper; it is not the earlier migrant/refugee housing review.",
      "url": "https://doi.org/10.3390/su17167519"
    },
    {
      "id": "S6",
      "authors": "Lawrence D. Frank, Nicole Iroz-Elardo, Kara E. MacLeod and Andy Hong",
      "year": 2019,
      "title": "Pathways from built environment to health: A conceptual framework linking behavior and exposure-based impacts",
      "journal": "Journal of Transport & Health 12, 319–335",
      "doi": "10.1016/j.jth.2018.11.008",
      "fullTextUrl": "https://ora.ox.ac.uk/objects/uuid%3A9c42ba3a-ca01-425e-8982-69434adc1b25/download_file?safe_filename=BE-Health_final.pdf&type_of_work=Journal+article",
      "access": "Author-accepted manuscript in Oxford University Research Archive",
      "note": "Conceptual synthesis separating behavioral and exposure pathways. Page locators here refer to the 33-page accepted manuscript, not publisher pagination. Feedbacks are acknowledged but not drawn; health–work closure remains a synthesis hypothesis.",
      "url": "https://doi.org/10.1016/j.jth.2018.11.008"
    }
  ],
  "provenance": {
    "brief": "Automated CLD input parameters.pptx",
    "briefSha256": "623d989b04a6ff482e54e35a037ca6ea949e5faf6d4c5dfa2d1e2d2585691290",
    "slides": "Slide 1 supplies the modelling question, variable target and needs-based definition of equity.",
    "sourceSelection": "Five articles inform the model. Source IDs remain stable across editions.",
    "targetVariables": "The revised core contains 35 variables, including separate physical accessibility and resident decision rights.",
    "note": "This revision addresses feedback on employment cohorts, green-space access, gentrification boundaries and procedural equity. The earlier team review covered the preceding 33-variable model.",
    "statusDefinitions": {
      "reported": "A directional mechanism discussed by a source, including conceptual hypotheses; not proof of causation.",
      "association": "An observed/reviewed association given a proposed direction; confounding and reverse causality remain possible.",
      "synthesis": "An explicit modeling inference or cross-source bridge; not directly established as this arrow.",
      "policy": "A proposed, conditional intervention or response; not an automatic or empirically measured feedback.",
      "indicator": "Conditional relationship to a signed between-group difference. The sign depends on how the study group changes relative to the reference group.",
      "definition": "A stated algebraic relationship between model variables; no empirical source citation is implied."
    },
    "review": {
      "scope": "The archived v4 review refers to the 33-variable starting point. The revised 35-variable core and its detailed paths are new modelling decisions."
    }
  }
};
