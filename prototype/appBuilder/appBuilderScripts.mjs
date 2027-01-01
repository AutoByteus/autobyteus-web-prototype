/** autobyteus-1083 (design): what the App Builder writes, and the example apps. Everything is invented. */
export const TEXT = {
  join: ': ',
  settingUp: "I'm setting up your app now. That takes about a minute.",
  there: (name, link) => `Your app [${name}](${link}) is there. It is still empty; you can open it already.`,
  plan: (parts) => `This is what I would build into it, one after the other:\n\n${parts.map((part, at) => `${at + 1}. **${part.title}**: ${part.text}`).join('\n')}\n\nShall I start?`,
  planOne: (part) => `I would build this in one part:\n\n1. **${part.title}**: ${part.text}\n\nShall I start?`,
  started: (title) => `I've started with **${title}**. I'll write here when it is in your app.`,
  partIn: (title, next) => `**${title}** is in your app now. Next comes **${next}**.`,
  ready: (several) => `${several ? 'Everything we agreed on is in your app.' : 'It is in your app.'} It's ready.`,
  use: 'Use it for a while, and tell me what should be different.',
  open: (name) => `Open ${name}`,
  going: (title, done, all) => `**${title}** is being built right now. ${done ? `${done} of ${all} parts are in your app already.` : 'It is the first part.'}`,
  notBuilding: 'Nothing is being built right now. Everything we agreed on is in your app.',
  goOn: (title) => `I'm going on with **${title}**. I'll write here when it is in your app.`,
  repaired: 'I found it: a file of the app was missing after the last change. I put it back, and your app can be opened again.',
  next: (name) => `With what ${name} can do today, these would help most:\n\n1. **Search**: find an entry by any word in it.\n2. **Print**: a page you can hang up or hand out.\n\nShall I start with the first one?`,
  nextPart: { title: 'Search', text: 'find an entry by any word in it.' },
  whatElse: 'What should be different?',
  welcome: 'You are welcome.',
  noPlan: 'All right, I have not started. What should be different in the plan?',
  tools: "I can't build apps on this computer yet. Two free programs are missing: **Node.js** and **git**.\n\n1. Get Node.js from [nodejs.org](https://nodejs.org/en/download): choose the installer for your computer and open it.\n2. Get git from [git-scm.com](https://git-scm.com/downloads) in the same way.\n\nWrite to me when both are installed. I then go on with your app.",
  toolsStill: "I still can't find them. If you have just installed them, close AutoByteus, open it again and write to me here.",
  generic: [{ title: 'Your entries', text: 'write something down, change it, take it out again.' }, { title: 'The overview', text: 'everything at one glance, the newest first.' }],
  changeTitle: 'Your change', changeText: 'as you described it.',
  simpler: { title: 'A simpler first page', text: 'only what you need every day; everything else one click away.' },
  fixed: { title: 'The repair', text: 'I look for the cause, repair it and try it out.' },
  starter: 'This app is still empty.',
  match: {
    yes: /^\s*(yes|yep|ok|okay|sure|please|go|start|do it|sounds good|great|fine)\b/i, no: /^\s*(no|nope|not yet|wait|stop)\b/i, thanks: /\bthank/i,
    going: /how is it going|how far|status|progress/i, goOn: /go on|continue|carry on|keep going/i, next: /what could it do next|what next|any ideas/i,
    simpler: /simpler|easier/i, broken: /doesn'?t work|broken|error|wrong/i, repair: /can'?t be opened|repair/i,
  },
}

/** The sentences of the page, and what the App Builder makes of them. */
export const IDEAS = [
  { match: /recipe/i, name: 'Family Kitchen', parts: [{ title: 'Your recipes', text: 'write them down with a picture and find them again.' }, { title: 'The week', text: 'put a recipe on each day.' }, { title: 'The shopping list', text: 'made from the week, to tick off in the shop.' }] },
  { match: /\bclub\b|members/i, name: 'Our Club', parts: [{ title: 'The members', text: 'names, addresses and birthdays.' }, { title: 'Dates', text: 'who comes, and who has not answered yet.' }, { title: 'Fees', text: 'who has paid this year.' }] },
  { match: /quiz|learn/i, name: 'Learning Cards', parts: [{ title: 'Your cards', text: 'a question on the front, the answer on the back.' }, { title: 'The quiz', text: 'ten cards a day; what you got wrong comes back sooner.' }] },
]

/** His apps in the examples. `tasks` as the App Builder's Project holds them. */
export const APPS = {
  'reading-group': {
    name: 'Reading Group', description: 'Our books, our evenings and who brings what.',
    tasks: ['Your books and evenings', 'Questions for the evening', 'Who brings what'],
    page: [
      { title: 'Next evening', rows: [['Thursday, 7 January, 19:30', "at Hanna's"], ['The Lighthouse Year', 'pages 1 to 140']] },
      { title: 'Our books', rows: [['The Lighthouse Year', 'January'], ['A Map of Small Rivers', 'February'], ['Letters to the Baker', 'read in December'], ['The Winter Orchard', 'read in November']] },
    ],
  },
  'vocabulary-trainer': {
    name: 'Vocabulary Trainer', description: 'Ten words a day; the hard ones come back sooner.', tasks: ['Your words', 'Ten a day', 'Hard words come back'],
    page: [{ title: 'Today', rows: [['la cuchara', 'the spoon'], ['el puente', 'the bridge'], ['madrugar', 'to get up early']] }, { title: 'This week', rows: [['Words learned', '46'], ['Days in a row', '5']] }],
  },
  'workshop-bookings': {
    name: 'Workshop Bookings', description: 'Dates, seats and who has booked.', tasks: ['Dates and seats', 'Bookings', 'A waiting list'],
    page: [{ title: 'Coming up', rows: [['Pottery for beginners, 16 January', '2 seats left'], ['Glazing, 23 January', 'full'], ['Open workshop, 30 January', '6 seats left']] }],
  },
  'family-recipes': {
    name: 'Family Recipes', description: 'What we cook, and what we have to buy for it.', tasks: ['Recipes', 'Shopping list'],
    page: [{ title: 'Favourites', rows: [["Grandma's potato soup", '45 min'], ['Plum cake', '1 h 20 min'], ['Lentils with lemon', '35 min']] }],
  },
  'club-members': {
    name: 'Club Members', description: 'Members, dates and fees of the rowing club.', tasks: ['The members', 'Dates', 'Fees'],
    page: [{ title: 'Members', rows: [['Aylin Demir', 'since 2021'], ['Jonas Weber', 'since 2018'], ['Marta Silva', 'since 2024']] }],
  },
  'allotment-diary': { name: 'Allotment Diary', description: 'What grows where, and when it was sown.', tasks: ['Beds'] },
  'choir-songbook': { name: 'Choir Songbook', description: 'Songs, voices and the next concert.', tasks: ['Songs'] },
  'holiday-planner': { name: 'Holiday Planner', description: 'Places, days and packing lists.', tasks: ['Places'] },
  'house-rules': { name: 'House Rules', description: 'Who cleans what this week.', tasks: ['Who cleans what'] },
  'pocket-money': { name: 'Pocket Money', description: 'What the children saved and spent.', tasks: ['Saved and spent'] },
  'tool-library': { name: 'Tool Library', description: 'Who has borrowed which tool.', tasks: ['Borrowed tools'] },
  'training-log': { name: 'Training Log', description: 'Runs, times and how they felt.', tasks: ['Runs'] },
}

export const EXAMPLES = {
  reading: 'I want an app for my reading group: our books, the evenings and who brings what.',
  readingParts: [
    { title: 'Your books and evenings', text: 'what you read, when you meet and where.' },
    { title: 'Questions for the evening', text: 'everybody writes down what they want to talk about.' },
    { title: 'Who brings what', text: 'food and drinks for the next evening.' },
  ],
  yes: 'Yes, please start.',
  vocabulary: 'Build me an app that quizzes me on the Spanish words I have to learn.',
  workshop: 'I want to add something new: a waiting list for dates that are full.',
  workshopPart: { title: 'A waiting list', text: 'whoever is on it gets the next free seat.' },
  recipes: 'I want an app that keeps my recipes and writes the shopping list.',
  recipesParts: [{ title: 'Recipes', text: 'write them down and find them again.' }, { title: 'Shopping list', text: 'made from the recipes you choose.' }],
  plants: 'I want an app that tells me when to water which plant.',
}
