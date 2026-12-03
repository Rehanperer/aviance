/* =========================================================================
   AVIANCE CLIENT STORIES: the one place results live.
   Both /results and every /results/story?c=<slug> page read this list.

   Real clients only, with their written permission. Everything in [brackets]
   is filler that shows what goes where. Replace a story's fields and its
   card, its outcome line and its full case study all update together.

   slug       short, lowercase, no spaces: the case study's address
   featured   true puts it in the hero's "Recent outcomes" list
   money      what they paid and what they got: plan, price a month, months,
              total paid, calls delivered, cost per call, deals won, revenue
              won, and the return (revenue won / total paid)
   ========================================================================= */
window.AVIANCE_STORIES = [
  {
    slug: 'client-one',
    money: {plan: '[Growth]', perMonth: '[$3,000]', months: '[3]', paid: '[$9,000]', calls: '[32]', perCall: '[$281]', deals: '[4]', won: '[$240,000]', roi: '[26]x'},
    featured: true,
    company: '[Company name]', initials: 'AB', category: '[IT & managed services]',
    person: '[Full name]', role: '[Founder & CEO]',
    outcome: '[$000K] pipeline in [90] days',
    headline: '[When a referral-only MSP bets on cold email]',
    summary: '[Two sentences: who they are, what they needed, and the headline result. This is the paragraph a skimmer reads.]',
    glance: [
      {n: '[00]', l: 'Calls booked', c: '[in the first 90 days]'},
      {n: '[$000K]', l: 'Pipeline created', c: '[from booked calls]'},
      {n: '[0]', l: 'Deals closed', c: '[$00K a year each]'},
      {n: '[00]x', l: 'Return on fee', c: '[closed revenue vs what they paid]'}
    ],
    quote: '[The one line from them that sells it.]',
    who: [
      '[Who they are: what they sell, who to, how big. Two or three sentences.]',
      '[How they grew before us, and why that was not enough any more.]'
    ],
    whyItMatters: '[Why this case is worth reading: for example, they had tried outbound before and it failed.]',
    launch: {
      text: '[How the first 14 days went: the kickoff, the profile, what the sample run tested and which angle won.]',
      monthOne: ['[00] positive replies', '[00] calls booked against a promise of [00]', '[0] deals in proposal by day 30']
    },
    scale: {
      text: '[What happened after month one: volume, quality of calls, anything that changed.]',
      inside: '[A message from their team, e.g. a Slack note when the calendar filled up.]',
      pair: [{n: '[00]', l: 'Calls scheduled'}, {n: '[00]', l: 'Calls held'}]
    },
    revenue: {
      big: '[$000,000]', bigLabel: 'Closed revenue',
      text: '[What the calls turned into, in money. Average deal size, how long they stay.]',
      multiple: '[00]x', multipleLabel: 'what they paid us'
    },
    words: {
      long: '[Their full testimonial, three to five sentences, in their own words. What they doubted, what happened, what they would tell someone thinking about it.]',
      second: '[A shorter line from someone else on their team.]', secondWho: '[Name, Head of Sales]'
    },
    timeline: [
      {when: 'Day 1', what: '[Kickoff]'}, {when: 'Day 8', what: '[Sample run: which angle won]'},
      {when: 'Day 14', what: '[Campaign live]'}, {when: 'Day [00]', what: '[First booked call]'},
      {when: 'Month [0]', what: '[First deal closed]'}
    ]
  },
  {
    slug: 'client-two',
    money: {plan: '[Starter]', perMonth: '[$1,500]', months: '[2]', paid: '[$3,000]', calls: '[11]', perCall: '[$273]', deals: '[2]', won: '[$36,000]', roi: '[12]x'},
    featured: true,
    company: '[Company name]', initials: 'CD', category: '[Marketing agency]',
    person: '[Full name]', role: '[Managing Director]',
    outcome: '[00] calls in month one',
    headline: '[What changed for them, in one line]',
    summary: '[Two sentences: who they are and the headline result.]',
    glance: [{n: '[00]', l: 'Calls booked', c: '[month one]'}, {n: '[$00K]', l: 'Closed', c: '[first 60 days]'}, {n: '[00] days', l: 'To first call', c: '[from kickoff]'}, {n: '[00]%', l: 'Show rate', c: '[calls held]'}],
    quote: '[Their words, one or two sentences.]',
    who: ['[Who they are.]'], whyItMatters: '[Why this one is worth reading.]',
    launch: {text: '[How the first 14 days went.]', monthOne: ['[Month one result]', '[Month one result]']},
    scale: {text: '[What happened next.]', inside: '', pair: []},
    revenue: {big: '[$00,000]', bigLabel: 'Closed revenue', text: '[What the calls turned into.]', multiple: '[0]x', multipleLabel: 'what they paid us'},
    words: {long: '[Their full testimonial.]', second: '', secondWho: ''},
    timeline: [{when: 'Day 1', what: '[Kickoff]'}, {when: 'Day 14', what: '[Live]'}, {when: 'Month [0]', what: '[The result]'}]
  },
  {
    slug: 'client-three',
    money: {plan: '[Scale]', perMonth: '[$4,500]', months: '[3]', paid: '[$13,500]', calls: '[48]', perCall: '[$281]', deals: '[5]', won: '[$150,000]', roi: '[11]x'},
    featured: true,
    company: '[Company name]', initials: 'EF', category: '[B2B SaaS]',
    person: '[Full name]', role: '[Head of Growth]',
    outcome: '[$00K] ARR closed',
    headline: '[What changed for them, in one line]',
    summary: '[Two sentences: who they are and the headline result.]',
    glance: [{n: '[00]', l: 'Calls booked', c: '[first quarter]'}, {n: '[$00K]', l: 'ARR closed', c: '[from booked calls]'}, {n: '[00]%', l: 'Of new pipeline', c: '[came from us]'}, {n: '[0]x', l: 'Return on fee', c: '[so far]'}],
    quote: '[Their words, one or two sentences.]',
    who: ['[Who they are.]'], whyItMatters: '[Why this one is worth reading.]',
    launch: {text: '[How the first 14 days went.]', monthOne: ['[Month one result]']},
    scale: {text: '[What happened next.]', inside: '', pair: []},
    revenue: {big: '[$00,000]', bigLabel: 'ARR closed', text: '[What the calls turned into.]', multiple: '[0]x', multipleLabel: 'what they paid us'},
    words: {long: '[Their full testimonial.]', second: '', secondWho: ''},
    timeline: [{when: 'Day 1', what: '[Kickoff]'}, {when: 'Day 14', what: '[Live]'}, {when: 'Month [0]', what: '[The result]'}]
  },
  {
    slug: 'client-four',
    money: {plan: '[Growth]', perMonth: '[$3,000]', months: '[2]', paid: '[$6,000]', calls: '[21]', perCall: '[$286]', deals: '[3]', won: '[$90,000]', roi: '[15]x'},
    company: '[Company name]', initials: 'GH', category: '[Consulting]',
    person: '[Full name]', role: '[Partner]', outcome: '[0] new retainers',
    headline: '[What changed for them, in one line]', summary: '[Two sentences.]',
    glance: [{n: '[00]', l: 'Calls booked', c: '[period]'}, {n: '[0]', l: 'Clients won', c: '[period]'}, {n: '[00] days', l: 'To first call', c: '[from kickoff]'}, {n: '[0]x', l: 'Return on fee', c: '[so far]'}],
    quote: '[Their words, one or two sentences.]',
    who: ['[Who they are.]'], whyItMatters: '[Why this one is worth reading.]',
    launch: {text: '[How the first 14 days went.]', monthOne: ['[Month one result]']},
    scale: {text: '[What happened next.]', inside: '', pair: []},
    revenue: {big: '[$00,000]', bigLabel: 'Closed revenue', text: '[What the calls turned into.]', multiple: '[0]x', multipleLabel: 'what they paid us'},
    words: {long: '[Their full testimonial.]', second: '', secondWho: ''},
    timeline: [{when: 'Day 1', what: '[Kickoff]'}, {when: 'Day 14', what: '[Live]'}, {when: 'Month [0]', what: '[The result]'}]
  },
  {
    slug: 'client-five',
    money: {plan: '[Starter]', perMonth: '[$1,500]', months: '[4]', paid: '[$6,000]', calls: '[22]', perCall: '[$273]', deals: '[3]', won: '[$72,000]', roi: '[12]x'},
    company: '[Company name]', initials: 'IJ', category: '[IT & managed services]',
    person: '[Full name]', role: '[Owner]', outcome: '[$00K] in yearly contracts',
    headline: '[What changed for them, in one line]', summary: '[Two sentences.]',
    glance: [{n: '[00]', l: 'Calls booked', c: '[period]'}, {n: '[$00K]', l: 'Yearly contracts', c: '[signed]'}, {n: '[0] mo', l: 'With us', c: '[and counting]'}, {n: '[0]x', l: 'Return on fee', c: '[so far]'}],
    quote: '[Their words, one or two sentences.]',
    who: ['[Who they are.]'], whyItMatters: '[Why this one is worth reading.]',
    launch: {text: '[How the first 14 days went.]', monthOne: ['[Month one result]']},
    scale: {text: '[What happened next.]', inside: '', pair: []},
    revenue: {big: '[$00,000]', bigLabel: 'Yearly contracts', text: '[What the calls turned into.]', multiple: '[0]x', multipleLabel: 'what they paid us'},
    words: {long: '[Their full testimonial.]', second: '', secondWho: ''},
    timeline: [{when: 'Day 1', what: '[Kickoff]'}, {when: 'Day 14', what: '[Live]'}, {when: 'Month [0]', what: '[The result]'}]
  },
  {
    slug: 'client-six',
    money: {plan: '[Pilot, then Growth]', perMonth: '[$500, then $3,000]', months: '[2]', paid: '[$3,500]', calls: '[12]', perCall: '[$292]', deals: '[2]', won: '[$40,000]', roi: '[11]x'},
    company: '[Company name]', initials: 'KL', category: '[Marketing agency]',
    person: '[Full name]', role: '[Founder]', outcome: '[Pilot] to [Growth] in [30] days',
    headline: '[From the $500 Pilot to a monthly plan]', summary: '[Two sentences.]',
    glance: [{n: '[0]', l: 'Pilot calls', c: '[of 2 promised]'}, {n: '[Growth]', l: 'Plan after', c: '[10 calls a month]'}, {n: '[00] days', l: 'To first call', c: '[from kickoff]'}, {n: '[0]x', l: 'Return on fee', c: '[so far]'}],
    quote: '[Their words, one or two sentences.]',
    who: ['[Who they are.]'], whyItMatters: '[Why this one is worth reading.]',
    launch: {text: '[How the pilot went.]', monthOne: ['[Pilot result]']},
    scale: {text: '[What happened after they moved to a plan.]', inside: '', pair: []},
    revenue: {big: '[$00,000]', bigLabel: 'Closed revenue', text: '[What the calls turned into.]', multiple: '[0]x', multipleLabel: 'what they paid us'},
    words: {long: '[Their full testimonial.]', second: '', secondWho: ''},
    timeline: [{when: 'Day 1', what: '[Kickoff]'}, {when: 'Day 14', what: '[Live]'}, {when: 'Day 44', what: '[Moved to a plan]'}]
  }
];

/* The totals across every client, shown at the top of /results. FILL IN. */
window.AVIANCE_TOTALS = [
  {n: '[000]', l: 'Sales calls booked'},
  {n: '[$0.0M]', l: 'Pipeline created'},
  {n: '[00] days', l: 'Average to first call'},
  {n: '[00]%', l: 'Months the number was hit'}
];
