/**
 * request-user-action-1016 (design): the example agents that wait for the user, and what each says next.
 *
 * Hand-written and invented; nothing runs. Each example is one agent on the desktop and its twin on the phone (the two
 * worlds list runs under their own ids), sharing one conversation, so a computer tab and a phone tab follow each other.
 * The agents' words come in the interface's language of the page's start, so the cards can be judged in both.
 */
import { inReview } from './cardDirection'

export type RequestQuestion = { text: string; choices?: string[]; multiple?: boolean; optional?: boolean }
export type UserRequest =
  | { id: string; action: 'answer_questions'; questions: RequestQuestion[] }
  | { id: string; action: 'review_files'; reference_files: string[] }
  | { id: string; action: 'other'; action_name: string; computer_id?: string }
/** One thing the user gave back: what was asked, and his answer. */
export type AnswerPart = { ask: string; answer: string }
export type Entry =
  | { kind: 'user'; id: string; ts: number; text: string; parts?: AnswerPart[]; words?: string }
  | { kind: 'agent'; id: string; ts: number; text: string }
  | { kind: 'request'; id: string; ts: number; request: UserRequest }
/** What an agent does in one turn. */
export type Turn = Array<{ say: string } | { ask: UserRequest }>

export type Example = {
  key: string
  /** The waiting agent's run on the desktop and on the phone. */
  desktop: string
  phone: string
  agentName: string
  /** The run's title, for a run of its own. */
  title?: string
  /** The runs whose rows can hide it: the agent that delegated to it, its Team, its Org. */
  above: string[]
  asked: string
  start: Turn
  /** Its next turns, one per message of the user. */
  next: Turn[]
}

const chinese = (): boolean => {
  try { return (localStorage.getItem('autobyteus.localization.preference-mode') ?? '') === 'zh-CN' } catch { return false }
}
const zh = chinese()
const L = (en: string, cn: string): string => (zh ? cn : en)

export const ROOT = '/synthetic/prototype-workspace'
export const COMPUTER_ID = 'cmp_5a20e7c914'
export const DESIGN_ADDRESS = 'http://design.example:4016/'

const THANKS = L('Thank you. That is all I needed.', '谢谢，我需要的都有了。')

const ALL: Example[] = [
  {
    key: 'party', title: 'Plan Mia’s birthday party', desktop: 'rua-party', phone: 'mx-rua-party', agentName: 'Research Assistant', above: [],
    asked: L('Plan Mia’s birthday party.', '帮我安排米娅的生日聚会。'),
    start: [
      { say: L('I can book the room and order the food once I know a few things.', '知道下面几件事后，我就可以订场地和餐食。') },
      { ask: { id: 'party-1', action: 'answer_questions', questions: [
        { text: L('Which day is the party?', '聚会在哪一天？') },
        { text: L('How many guests do you expect?', '大约有多少位客人？') },
        { text: L('Where should it be?', '在哪里举办？'), choices: [L('At home', '家里'), L('In the garden', '花园'), L('In a rented room', '租用的场地')] },
        { text: L('Is there a theme?', '有主题吗？'), optional: true },
        { text: L('Does anybody have an allergy?', '有人过敏吗？'), optional: true },
        { text: L('What is the most you want to spend?', '预算最多是多少？'), optional: true },
      ] } },
    ],
    next: [[{ say: L('Thank you. I will book the room now and send you the menu tomorrow.', '谢谢。我现在就去订场地，明天把菜单发给你。') }]],
  },
  {
    key: 'logo', title: 'Make a logo for the bakery', desktop: 'rua-logo', phone: 'mx-rua-logo', agentName: 'Research Assistant', above: [],
    asked: L('Make a logo for the bakery.', '给面包店做一个标志。'),
    start: [
      { say: L('The drawing is ready. Only the colour is open.', '图形已经画好，只差颜色。') },
      { ask: { id: 'logo-1', action: 'answer_questions', questions: [
        { text: L('Which logo colour do you like best?', '你最喜欢哪种标志颜色？'), choices: [L('Deep blue', '深蓝'), L('Warm orange', '暖橙'), L('Forest green', '森林绿')] },
      ] } },
    ],
    next: [
      [{ say: L('Good choice. This is the logo in that colour.', '好的，这是该颜色的标志。') }, { ask: { id: 'logo-2', action: 'review_files', reference_files: [`${ROOT}/bakery/logo.svg`] } }],
      [{ say: THANKS }],
    ],
  },
  {
    key: 'letter', title: 'Write to the landlord about the heating', desktop: 'rua-letter', phone: 'mx-rua-letter', agentName: 'Documentation Writer', above: [],
    asked: L('Write to the landlord about the heating.', '给房东写封信，说一下暖气的问题。'),
    start: [{ ask: { id: 'letter-1', action: 'review_files', reference_files: [`${ROOT}/letters/letter-to-the-landlord.md`] } }],
    next: [[{ say: L('Thank you. The letter goes out today.', '谢谢，信今天就寄出。') }]],
  },
  {
    key: 'signin', title: 'Publish the job offer', desktop: 'rua-signin', phone: 'mx-rua-signin', agentName: 'Research Assistant', above: [],
    asked: L('Publish the job offer.', '发布招聘信息。'),
    start: [{ ask: { id: 'signin-1', action: 'other', action_name: L('Sign in to LinkedIn', '登录 LinkedIn'), computer_id: COMPUTER_ID } }],
    next: [[{ say: L('I am signed in now. The job offer is published.', '已登录，招聘信息已发布。') }]],
  },
  {
    key: 'heating', title: 'Compare the offers for the new heating', desktop: 'rua-heating', phone: 'mx-rua-heating', agentName: 'Documentation Writer', above: [],
    asked: L('Compare the offers for the new heating.', '比较一下新暖气的几份报价。'),
    start: [
      { say: L('I compared the three offers. The prices are close to each other.', '我比较了三份报价，价格相差不大。') },
      { ask: { id: 'heating-1', action: 'answer_questions', questions: [
        { text: L('Which offer should I accept?', '要接受哪一份报价？'), choices: [
          L('The heat pump from the local company, with ten years of service included', '本地公司的热泵，含十年维护服务'),
          L('The cheaper heat pump, without service, but it can be installed this month', '较便宜的热泵，不含维护，但本月就能安装'),
          L('None of them yet: ask two more companies', '都先不接受：再询问两家公司'),
        ] },
      ] } },
    ],
    next: [[{ say: L('Thank you. I will write to the company today.', '谢谢，我今天就给公司写信。') }]],
  },
  {
    key: 'confirm', title: 'Order new paper', desktop: 'rua-confirm', phone: 'mx-rua-confirm', agentName: 'Documentation Writer', above: [],
    asked: L('Order new paper.', '订购新的打印纸。'),
    start: [
      { say: L('The order is ready. Your bank asks you to confirm the payment.', '订单已准备好，银行需要你确认付款。') },
      { ask: { id: 'confirm-1', action: 'other', action_name: L('Confirm on your phone', '在手机上确认') } },
    ],
    next: [[{ say: L('The payment went through. The paper arrives on Friday.', '付款成功，打印纸周五送到。') }]],
  },
  {
    key: 'trip', title: 'Book the train to Hamburg', desktop: 'rua-trip', phone: 'mx-rua-trip', agentName: 'Research Assistant', above: [],
    asked: L('Book the train to Hamburg.', '订去汉堡的火车票。'),
    start: [
      { say: L('There are seats on every train on Thursday.', '周四每班火车都有座位。') },
      { ask: { id: 'trip-1', action: 'answer_questions', questions: [
        { text: L('When do you want to leave?', '你想什么时候出发？'), choices: [L('In the morning', '上午'), L('At noon', '中午'), L('In the evening', '晚上')] },
        { text: L('Who travels with you?', '谁和你同行？') },
      ] } },
    ],
    next: [[{ say: L('Thank you. I will book the seats.', '谢谢，我现在就订座位。') }]],
  },
  {
    key: 'topics', title: 'Plan the next newsletter', desktop: 'rua-topics', phone: 'mx-rua-topics', agentName: 'Documentation Writer', above: [],
    asked: L('Plan the next newsletter.', '策划下一期简报。'),
    start: [
      { say: L('I found four topics that fit.', '我找到四个合适的主题。') },
      { ask: { id: 'topics-1', action: 'answer_questions', questions: [
        { text: L('Which topics should be in it?', '要包含哪些主题？'), multiple: true,
          choices: [L('The new office', '新办公室'), L('An interview with the founders', '创始人访谈'), L('Summer opening hours', '夏季营业时间'), L('Questions from readers', '读者来信')] },
      ] } },
    ],
    next: [[{ say: L('Thank you. I will write a first version.', '谢谢，我来写初稿。') }]],
  },
  {
    key: 'menu', title: 'Make the menu for the café', desktop: 'rua-menu', phone: 'mx-rua-menu', agentName: 'Documentation Writer', above: [],
    asked: L('Make the menu for the café.', '为咖啡馆制作菜单。'),
    start: [
      { say: L('Both menus are ready.', '两份菜单都做好了。') },
      { ask: { id: 'menu-1', action: 'review_files', reference_files: [`${ROOT}/cafe/breakfast-menu.md`, `${ROOT}/cafe/lunch-menu.md`] } },
    ],
    next: [[{ say: L('Thank you. They go to the printer today.', '谢谢，今天就送去印刷。') }]],
  },
  // A Team's member; on the phone a member of the Release Team.
  {
    key: 'features', desktop: 'rs-team-pricing-writer', phone: 'mx-tf-member-0002', agentName: 'Writer', above: ['rs-team-pricing', 'mx-tf-team-0001'],
    asked: L('Prepare the text for the next version.', '准备下一个版本的文案。'),
    start: [{ ask: { id: 'features-1', action: 'answer_questions', questions: [
      { text: L('Which features do you want in the next version?', '下一个版本要包含哪些功能？'), multiple: true,
        choices: [L('Dark mode', '深色模式'), L('Work without internet', '离线使用'), L('Shared folders', '共享文件夹'), L('Search in old chats', '搜索历史对话')] },
      { text: L('What should the version be called?', '这个版本叫什么名字？') },
    ] } }],
    next: [[{ say: L('Thank you. I will write the text for these features.', '谢谢，我来为这些功能写文案。') }]],
  },
  // A member of an Org's Team; on the phone an Org's member.
  {
    key: 'files', desktop: 'rs-org-beta-review-writer', phone: 'mx-org-0001-content_writer', agentName: 'Writer', above: ['rs-org-beta', 'rs-org-beta-review', 'mx-org-0001'],
    asked: L('Write the texts for the start of the beta.', '写测试版上线用的文案。'),
    start: [{ ask: { id: 'files-1', action: 'review_files', reference_files: [`${ROOT}/beta/announcement.md`, `${ROOT}/beta/questions-and-answers.md`, `${ROOT}/beta/invitation-list.md`] } }],
    next: [[{ say: L('Thank you. I will go on with that.', '谢谢，我按这个继续。') }]],
  },
  // Deep inside: a member of a Team another agent delegated to.
  {
    key: 'design', desktop: 'worker-team-review-researcher-001', phone: 'mx-set-0001-solution_designer', agentName: 'Researcher', above: ['run-research-001', 'worker-team-review-001', 'mx-ptm-0001', 'mx-set-0001'],
    asked: L('Look at the new start page with fresh eyes.', '用全新的眼光看看新的首页。'),
    start: [
      { say: L(`The new start page runs here: ${DESIGN_ADDRESS}`, `新的首页在这里：${DESIGN_ADDRESS}`) },
      { ask: { id: 'design-1', action: 'other', action_name: L('Try the new design', '试用新设计') } },
    ],
    next: [[{ say: L('Thank you. I will pass that on.', '谢谢，我会转达。') }]],
  },
  // Started under a Project.
  {
    key: 'lamp', title: 'Write the shop page for the lamp', desktop: 'rua-lamp', phone: 'mx-rua-lamp', agentName: 'Documentation Writer', above: [],
    asked: L('Write the shop page for the lamp.', '为这盏灯写商品页面。'),
    start: [{ ask: { id: 'lamp-1', action: 'answer_questions', questions: [{ text: L('What is the lamp’s new name?', '这盏灯的新名字是什么？') }] } }],
    next: [[{ say: L('A good name. The page is finished.', '好名字，页面已完成。') }]],
  },
]
/** Three examples exist only for the review page of the card's directions; the lists stay as they were reviewed. */
export const EXAMPLES = ALL.filter((example) => inReview || !['trip', 'topics', 'menu'].includes(example.key))
export const FALLBACK_REPLY = L('Noted. I will take that into account.', '好的，我会考虑进去。')

/** The files the examples name (`GetFileContent` answers them). */
export const FILES: Record<string, string> = {
  'bakery/logo.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" rx="48" fill="LOGO"/><path d="M60 150c0-48 24-78 60-78s60 30 60 78z" fill="#fff"/><path d="M90 108l18 30M120 96l6 42M150 108l-12 30" stroke="LOGO" stroke-width="7" stroke-linecap="round"/></svg>',
  'letters/letter-to-the-landlord.md': '# Heating in the living room\n\nDear Mrs. Winter,\n\nthe heating in our living room has not been warm since Monday, 12 January. In the other rooms it works.\n\nCould you please send somebody to look at it this week? I am at home on Thursday and Friday from 2 pm.\n\nThank you and kind regards\n',
  'cafe/breakfast-menu.md': '# Breakfast\n\n- Porridge with apple\n- Two eggs and bread\n- Coffee or tea\n',
  'cafe/lunch-menu.md': '# Lunch\n\n- Tomato soup\n- Pasta with mushrooms\n- Green salad\n',
  'beta/announcement.md': '# The beta starts on Monday\n\nFrom Monday you can try the new version before everybody else.\n',
  'beta/questions-and-answers.md': '# Questions and answers\n\n**Does the beta cost anything?** No.\n\n**Can I go back?** Yes, at any time.\n',
  'beta/invitation-list.md': '# Invitation list\n\n- The first pilot group\n- Everybody who asked for the beta\n',
}
export const exampleFileText = (path: string): string | null => {
  const key = Object.keys(FILES).find((name) => String(path).endsWith(name))
  return key ? FILES[key]! : null
}
