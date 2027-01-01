/**
 * request-user-action-1016 (design): the example agents that wait for the user, and what each says next.
 *
 * Hand-written and invented; nothing runs. Each example is one agent on the desktop and its twin on the phone (the two
 * worlds list runs under their own ids), sharing one conversation, so a computer tab and a phone tab follow each other.
 * The agents' words come in the interface's language of the page's start, so the cards can be judged in both.
 */
/** `recommended` (closed-request-card-1047): the answer the agent advises; with choices it is one of them, word for word. */
export type RequestQuestion = { text: string; choices?: string[]; recommended?: string; multiple?: boolean; optional?: boolean }
export type UserRequest =
  | { id: string; action: 'answer_questions'; questions: RequestQuestion[] }
  | { id: string; action: 'review'; reference_files?: string[]; links?: string[]; description?: string }
  | { id: string; action: 'other'; action_name: string; computer_id?: string; description?: string }
/** One thing the user gave back: what was asked, and his answer. */
export type AnswerPart = { ask: string; answer: string; left?: boolean }
export type Entry =
  | { kind: 'user'; id: string; ts: number; text: string }
  | { kind: 'agent'; id: string; ts: number; text: string }
  | { kind: 'request'; id: string; ts: number; request: UserRequest }
  | { kind: 'tool'; id: string; ts: number; call: ToolUse }
/** closed-request-card-1047 (design): a call of another tool, or a refused one, beside the requests. */
export type ToolUse = { tool: string; args: Record<string, unknown>; result?: string; error?: string }
/** What an agent does in one turn. */
export type Turn = Array<{ say: string } | { ask: UserRequest } | { use: ToolUse } | { given: AnswerPart[]; words?: string } | { wrote: string }>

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
  /** autobyteus-1083: the agent that handed it its work, in place of him; it waits only while that work is there. */
  from?: { runId: string; address: string }
  start: Turn
  /** Its next turns, one per message of the user. */
  next: Turn[]
  /** closed-request-card-1047: what the agent does while he looks at the chat, and how long after he opened it or began to fill in its form. */
  later?: { turn: Turn; afterMs: number; afterInputMs?: number }
}

const chinese = (): boolean => {
  try { return (localStorage.getItem('autobyteus.localization.preference-mode') ?? '') === 'zh-CN' } catch { return false }
}
const zh = chinese()
const L = (en: string, cn: string): string => (zh ? cn : en)

export const ROOT = '/synthetic/prototype-workspace'
export const COMPUTER_ID = 'cmp_5a20e7c914'
/** A small invented page of this project, so that Open really opens something, also on a phone in the same network. */
const PAGE = '/garden-club/'
const HERE = typeof window === 'undefined' ? 'http://localhost' : window.location.origin
/** The same page by the name that means "this computer": it does not open on a phone. */
const LOCAL = `http://localhost:${typeof window === 'undefined' ? '' : window.location.port}`

const THANKS = L('Thank you. That is all I needed.', '谢谢，我需要的都有了。')

export const EXAMPLES: Example[] = [
  // closed-request-card-1047: a longer conversation. Every kind of request is over, among other tools' calls; the last one is open.
  {
    key: 'newsletter', title: 'Write the spring newsletter', desktop: 'rua-newsletter', phone: 'mx-rua-newsletter', agentName: 'Research Assistant', above: [],
    asked: L('Write the spring newsletter for our garden club.', '为我们的园艺俱乐部写一份春季通讯。'),
    start: [
      { use: { tool: 'read_file', args: { path: `${ROOT}/newsletter/last-year.md` }, result: L('# Spring newsletter\n\nThe garden opens on 1 April.', '# 春季通讯\n\n花园 4 月 1 日开放。') } },
      { use: { tool: 'request_user_action', args: { action: 'answer_questions', questions: [] }, error: 'questions: give one to ten questions.' } },
      { ask: { id: 'newsletter-1', action: 'answer_questions', questions: [
        { text: L('Last year the newsletter went out on a Friday, and few people read it before Monday. Should it go out on a Sunday this time?', '去年的通讯在周五发出，周一之前很少有人读。这次改在周日发出吗？'), choices: [L('Yes, on Sunday', '好，周日发'), L('No, keep Friday', '不，仍在周五')] },
      ] } },
      { given: [{ ask: '', answer: L('Yes, on Sunday', '好，周日发') }] },
      { use: { tool: 'Bash', args: { command: 'ls -la newsletter/pictures' }, result: 'tulips.jpg\nshed.jpg\nmembers.jpg' } },
      { use: { tool: 'read_file', args: { path: `${ROOT}/newsletter/dates.md` }, result: L('Plant market: 18 April', '植物集市：4 月 18 日') } },
      { ask: { id: 'newsletter-2', action: 'answer_questions', questions: [
        { text: L('Which picture should stand at the top?', '最上面放哪张照片？'), choices: [L('The tulips', '郁金香'), L('The new shed', '新的工具房'), L('The members at work', '劳动中的会员')] },
        { text: L('Who writes the greeting?', '由谁写开头的问候？') },
        { text: L('Is there a date I should leave out?', '有需要略去的日期吗？'), optional: true },
        { text: L('Which parts should it have?', '通讯要包含哪些部分？'), multiple: true, choices: [L('Dates', '活动日期'), L('Plant of the month', '本月植物'), L('New members', '新会员'), L('For sale', '转让')] },
      ] } },
      { given: [
        { ask: '', answer: L('The members at work', '劳动中的会员') },
        { ask: '', answer: L('Anna. She did it last year too, and everybody liked it.', '安娜。去年也是她写的，大家都很喜欢。') },
        { ask: '', answer: L('No answer', '未回答'), left: true },
        { ask: '', answer: L('Dates, Plant of the month', '活动日期、本月植物') },
      ] },
      { use: { tool: 'write_file', args: { path: `${ROOT}/newsletter/spring.md` }, result: 'Saved.' } },
      { ask: { id: 'newsletter-3', action: 'review', reference_files: [`${ROOT}/newsletter/spring.md`, `${ROOT}/newsletter/invitation.md`] } },
      { given: [{ ask: '', answer: L('The first sentence is too long.', '第一句太长了。') }] },
      { use: { tool: 'edit_file', args: { path: `${ROOT}/newsletter/spring.md` }, result: 'Saved.' } },
      { ask: { id: 'newsletter-4', action: 'review', reference_files: [`${ROOT}/newsletter/spring.md`] } },
      { given: [{ ask: '', answer: L('Looks good', '没问题') }] },
      { ask: { id: 'newsletter-5', action: 'other', action_name: L('Confirm the sender address in your mailbox', '在邮箱中确认发件地址') } },
      { given: [{ ask: '', answer: L('Done', '完成') }] },
      { use: { tool: 'write_file', args: { path: `${ROOT}/newsletter/online.html` }, result: 'Saved.' } },
      { ask: { id: 'newsletter-web', action: 'review', links: [`${HERE}${PAGE}?page=newsletter`] } },
      { given: [{ ask: '', answer: L('The picture at the top is too dark on my phone.', '最上面的照片在我的手机上太暗了。') }] },
      { ask: { id: 'newsletter-6', action: 'answer_questions', questions: [{ text: L('Should I also print it for the notice board?', '要不要也打印一份贴在公告栏？'), choices: [L('Yes', '要'), L('No', '不用')] }] } },
      { wrote: L('First tell me how many people get it by e-mail.', '先告诉我有多少人会收到邮件。') },
      { use: { tool: 'Bash', args: { command: 'wc -l newsletter/addresses.csv' }, result: '214 newsletter/addresses.csv' } },
      { say: L('214 people get it by e-mail. Before I send it, I need a few decisions about the plant market.', '有 214 人会收到邮件。发送之前，关于植物集市还需要你决定几件事。') },
      { ask: { id: 'newsletter-7', action: 'answer_questions', questions: [
        { text: L('Last year the market opened at nine, but most helpers could only come at ten, so the first hour was hard. When should it open this year?', '去年集市九点开始，但多数帮手十点才能到，第一个小时很吃力。今年几点开始？'), choices: [L('At nine', '九点'), L('At ten', '十点')], recommended: L('At ten', '十点') },
        { text: L('The school offered us its yard. It has more room than our garden, but no water nearby. Where should the market be?', '学校愿意把操场借给我们，地方比花园大，但附近没有水。集市在哪里办？'), choices: [L('In our garden', '我们的花园'), L('In the school yard', '学校操场')], recommended: L('In our garden', '我们的花园') },
        { text: L('How much should a table cost for people who are not members? Last year it was 10 euros.', '非会员的摊位费是多少？去年是 10 欧元。'), recommended: L('12 euros. The new tables cost a little more.', '12 欧元。新桌子要贵一点。') },
        { text: L('Two members asked whether they may sell honey and jam, although it is a plant market. May they?', '两位会员问能不能卖蜂蜜和果酱，虽然这是植物集市。可以吗？'), choices: [L('Yes', '可以'), L('No', '不可以')], recommended: L('Yes', '可以') },
        { text: L('Who takes the calls on that day? The number will stand in the newsletter, so please ask the person first.', '当天由谁接电话？号码会写在通讯里，请先征求本人同意。'), optional: true },
        { text: L('Is there anything else people should know, for example about parking or dogs?', '还有什么要告诉大家的，比如停车或带狗？'), optional: true },
      ] } },
    ],
    next: [[{ use: { tool: 'edit_file', args: { path: `${ROOT}/newsletter/spring.md` }, result: 'Saved.' } }, { say: L('Thank you. The newsletter goes out on Sunday.', '谢谢。通讯周日发出。') }]],
  },
  // closed-request-card-1047: links to look at: one; one that opens only on the agent's computer; two and a file.
  {
    key: 'website', title: 'Make a website for the garden club', desktop: 'rua-website', phone: 'mx-rua-website', agentName: 'Research Assistant', above: [],
    asked: L('Make a small website for our garden club.', '为我们的园艺俱乐部做一个小网站。'),
    start: [
      { say: L('The website is ready. The plant market is on its first page.', '网站做好了，植物集市在首页上。') },
      { ask: { id: 'website-1', action: 'review', description: L('Please open it on your phone and on your computer. Are the dates easy to find?', '请在手机和电脑上都打开看看。活动日期好找吗？'), links: [`${HERE}${PAGE}`] } },
    ],
    next: [[{ say: L('Thank you. I will show it to the club today.', '谢谢，我今天就给俱乐部看。') }]],
  },
  {
    key: 'prices', title: 'Repair the price list on the website', desktop: 'rua-prices', phone: 'mx-rua-prices', agentName: 'Documentation Writer', above: [],
    asked: L('Repair the price list on the website.', '修好网站上的价目表。'),
    start: [
      { say: L('The prices are right again.', '价格又正确了。') },
      { ask: { id: 'prices-1', action: 'review', links: [`${LOCAL}${PAGE}?page=prices`] } },
    ],
    next: [[{ say: L('Thank you. I will publish the page now.', '谢谢，我现在就发布这个页面。') }]],
  },
  {
    key: 'openday', title: 'Prepare the open day', desktop: 'rua-openday', phone: 'mx-rua-openday', agentName: 'Research Assistant', above: [],
    asked: L('Prepare the open day of the garden club.', '准备园艺俱乐部的开放日。'),
    start: [
      { say: L('The page, the form to sign up and the invitation are ready.', '页面、报名表和邀请函都准备好了。') },
      { ask: { id: 'openday-1', action: 'review', description: L('First look at the page, then fill in the form as a guest would, but don’t send it. The invitation is the text that goes out by e-mail to all members and to the neighbours. Please check that the date, the time and the way to the garden are right in all three, and that nothing is said twice.', '请先看页面，再像客人一样填写报名表，但不要提交。邀请函会用邮件发给所有会员和邻居。请重点检查三处的日期、时间和到花园的路线是否正确，以及有没有重复的内容。'), reference_files: [`${ROOT}/open-day/invitation.md`], links: [
        `${HERE}${PAGE}?page=open-day`,
        `${HERE}${PAGE}?page=sign-up&event=open-day&date=18-april&helpers=yes&children=yes&show=name,mail,phone,number-of-guests,message&sent-to=garden-club`,
      ] } },
    ],
    next: [[{ say: L('Thank you. I will send the invitation tomorrow.', '谢谢，我明天就发出邀请。') }]],
  },
  // closed-request-card-1047: two requests in a row, neither answered: made at the same moment; and the second while he fills in the first.
  {
    key: 'trip', title: 'Plan the trip to the botanical garden', desktop: 'rua-trip', phone: 'mx-rua-trip', agentName: 'Research Assistant', above: [],
    asked: L('Plan the club’s trip to the botanical garden.', '安排俱乐部去植物园的活动。'),
    start: [{ say: L('I am comparing the days and writing the page for the members.', '我正在比较日期，并为会员写活动页面。') }],
    later: { afterMs: 3000, turn: [
      { ask: { id: 'trip-days', action: 'answer_questions', questions: [
        { text: L('Which day suits the club best?', '哪一天最适合俱乐部？'), choices: [L('Saturday, 9 May', '5 月 9 日，星期六'), L('Sunday, 10 May', '5 月 10 日，星期日')], recommended: L('Sunday, 10 May', '5 月 10 日，星期日') },
        { text: L('Should we eat there or bring our own food?', '在那里用餐，还是自己带吃的？'), recommended: L('Bring our own food. The café there is small.', '自己带。那里的咖啡馆很小。') },
      ] } },
      { ask: { id: 'trip-page', action: 'review', description: L('This is the page for the members. The day is still missing.', '这是给会员看的页面，日期还空着。'), links: [`${HERE}${PAGE}?page=trip`] } },
    ] },
    next: [
      [{ say: L('Thank you. I still need the day and the food from you.', '谢谢。日期和用餐的问题还需要你回答。') }, { ask: { id: 'trip-days-again', action: 'answer_questions', questions: [
        { text: L('Which day suits the club best?', '哪一天最适合俱乐部？'), choices: [L('Saturday, 9 May', '5 月 9 日，星期六'), L('Sunday, 10 May', '5 月 10 日，星期日')], recommended: L('Sunday, 10 May', '5 月 10 日，星期日') },
        { text: L('Should we eat there or bring our own food?', '在那里用餐，还是自己带吃的？'), recommended: L('Bring our own food. The café there is small.', '自己带。那里的咖啡馆很小。') },
      ] } }],
      [{ say: L('Thank you. I will book the trip today.', '谢谢，我今天就预订。') }],
    ],
  },
  {
    key: 'speech', title: 'Write a speech for the anniversary', desktop: 'rua-speech', phone: 'mx-rua-speech', agentName: 'Documentation Writer', above: [],
    asked: L('Write a short speech for the club’s anniversary.', '为俱乐部周年庆写一篇简短的讲话。'),
    start: [
      { say: L('I am writing the beginning. One question for the end:', '我正在写开头。结尾有一个问题：') },
      { ask: { id: 'speech-thanks', action: 'answer_questions', questions: [
        { text: L('Whom should the speech thank, and for what?', '讲话要感谢谁，感谢什么？'), recommended: L('The five founders, for the first spade in the ground', '五位创始人，感谢他们挖下第一锹') },
        { text: L('How long may it be?', '可以讲多长？'), choices: [L('Three minutes', '三分钟'), L('Five minutes', '五分钟'), L('Ten minutes', '十分钟')], recommended: L('Five minutes', '五分钟') },
      ] } },
    ],
    later: { afterMs: 25_000, afterInputMs: 5000, turn: [
      { ask: { id: 'speech-draft', action: 'review', description: L('Is this the right tone?', '语气合适吗？'), reference_files: [`${ROOT}/anniversary/speech.md`] } },
    ] },
    next: [
      [{ say: L('Thank you. Then only the end is open.', '谢谢，现在只差结尾。') }, { ask: { id: 'speech-thanks-again', action: 'answer_questions', questions: [
        { text: L('Whom should the speech thank, and for what?', '讲话要感谢谁，感谢什么？'), recommended: L('The five founders, for the first spade in the ground', '五位创始人，感谢他们挖下第一锹') },
        { text: L('How long may it be?', '可以讲多长？'), choices: [L('Three minutes', '三分钟'), L('Five minutes', '五分钟'), L('Ten minutes', '十分钟')], recommended: L('Five minutes', '五分钟') },
      ] } }],
      [{ say: L('Thank you. The speech is finished.', '谢谢，讲话稿写好了。') }],
    ],
  },
  {
    key: 'party', title: 'Plan Mia’s birthday party', desktop: 'rua-party', phone: 'mx-rua-party', agentName: 'Research Assistant', above: [],
    asked: L('Plan Mia’s birthday party.', '帮我安排米娅的生日聚会。'),
    start: [
      { say: L('I can book the room and order the food once I know a few things.', '知道下面几件事后，我就可以订场地和餐食。') },
      { ask: { id: 'party-1', action: 'answer_questions', questions: [
        { text: L('Which day is the party?', '聚会在哪一天？'), recommended: L('Saturday, 14 March', '3 月 14 日，星期六') },
        { text: L('How many guests do you expect?', '大约有多少位客人？') },
        { text: L('Where should it be?', '在哪里举办？'), choices: [L('At home', '家里'), L('In the garden', '花园'), L('In a rented room', '租用的场地')], recommended: L('In a rented room', '租用的场地') },
        { text: L('Is there a theme?', '有主题吗？'), optional: true, recommended: L('Animals of the forest', '森林里的动物') },
        { text: L('Does anybody have an allergy?', '有人过敏吗？'), optional: true },
        { text: L('What is the most you want to spend?', '预算最多是多少？'), optional: true, recommended: L('About 250 euros. That is enough for the room, the food and a cake for twelve children.', '大约 250 欧元，够付场地、餐食和十二个孩子的蛋糕。') },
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
        { text: L('Which logo colour do you like best?', '你最喜欢哪种标志颜色？'), choices: [L('Deep blue', '深蓝'), L('Warm orange', '暖橙'), L('Forest green', '森林绿')], recommended: L('Warm orange', '暖橙') },
      ] } },
    ],
    next: [
      [{ say: L('Good choice. This is the logo in that colour.', '好的，这是该颜色的标志。') }, { ask: { id: 'logo-2', action: 'review', reference_files: [`${ROOT}/bakery/logo.svg`] } }],
      [{ say: THANKS }],
    ],
  },
  {
    key: 'letter', title: 'Write to the landlord about the heating', desktop: 'rua-letter', phone: 'mx-rua-letter', agentName: 'Documentation Writer', above: [],
    asked: L('Write to the landlord about the heating.', '给房东写封信，说一下暖气的问题。'),
    start: [{ ask: { id: 'letter-1', action: 'review', reference_files: [`${ROOT}/letters/letter-to-the-landlord.md`] } }],
    next: [[{ say: L('Thank you. The letter goes out today.', '谢谢，信今天就寄出。') }]],
  },
  {
    key: 'signin', title: 'Publish the job offer', desktop: 'rua-signin', phone: 'mx-rua-signin', agentName: 'Research Assistant', above: [],
    asked: L('Publish the job offer.', '发布招聘信息。'),
    start: [{ ask: { id: 'signin-1', action: 'other', action_name: L('Sign in to LinkedIn', '登录 LinkedIn'), computer_id: COMPUTER_ID, description: L('Use the account of the company. I will then publish the job offer.', '请用公司的账号登录，之后我会发布招聘信息。') } }],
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
        ], recommended: L('The heat pump from the local company, with ten years of service included', '本地公司的热泵，含十年维护服务') },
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
  // Only optional questions: Send works at once and says "No answer".
  {
    key: 'thanks', title: 'Write a thank-you card for Anna', desktop: 'rua-thanks', phone: 'mx-rua-thanks', agentName: 'Research Assistant', above: [],
    asked: L('Write a thank-you card for Anna.', '给安娜写一张感谢卡。'),
    start: [
      { say: L('I can write it now. Two things may help me.', '我现在就可以写，下面两件事会有帮助。') },
      { ask: { id: 'thanks-1', action: 'answer_questions', questions: [
        { text: L('Which tone do you like?', '喜欢哪种语气？'), optional: true, choices: [L('Warm', '温暖'), L('Funny', '幽默'), L('Formal', '正式')] },
        { text: L('Is there a moment I should mention?', '有想提到的事情吗？'), optional: true },
      ] } },
    ],
    next: [[{ say: L('Thank you. The card is written.', '谢谢，卡片写好了。') }]],
  },
  // A Team's member; on the phone a member of the Release Team.
  {
    key: 'features', desktop: 'rs-team-pricing-writer', phone: 'mx-tf-member-0002', agentName: 'Writer', above: ['rs-team-pricing', 'mx-tf-team-0001'],
    asked: L('Prepare the text for the next version.', '准备下一个版本的文案。'),
    start: [{ ask: { id: 'features-1', action: 'answer_questions', questions: [
      { text: L('Which features do you want in the next version?', '下一个版本要包含哪些功能？'), multiple: true,
        choices: [L('Dark mode', '深色模式'), L('Work without internet', '离线使用'), L('Shared folders', '共享文件夹'), L('Search in old chats', '搜索历史对话')], recommended: L('Work without internet', '离线使用') },
      { text: L('What should the version be called?', '这个版本叫什么名字？'), recommended: L('Spring edition', '春季版') },
    ] } }],
    next: [[{ say: L('Thank you. I will write the text for these features.', '谢谢，我来为这些功能写文案。') }]],
  },
  // A member of an Org's Team; on the phone an Org's member.
  {
    key: 'files', desktop: 'rs-org-beta-review-writer', phone: 'mx-org-0001-content_writer', agentName: 'Writer', above: ['rs-org-beta', 'rs-org-beta-review', 'mx-org-0001'],
    asked: L('Write the texts for the start of the beta.', '写测试版上线用的文案。'),
    start: [{ ask: { id: 'files-1', action: 'review', reference_files: [`${ROOT}/beta/announcement.md`, `${ROOT}/beta/questions-and-answers.md`, `${ROOT}/beta/invitation-list.md`] } }],
    next: [[{ say: L('Thank you. I will go on with that.', '谢谢，我按这个继续。') }]],
  },
  // Deep inside: a member of a Team another agent delegated to.
  {
    key: 'design', desktop: 'worker-team-review-researcher-001', phone: 'mx-set-0001-solution_designer', agentName: 'Researcher', above: ['run-research-001', 'worker-team-review-001', 'mx-ptm-0001', 'mx-set-0001'],
    asked: L('Look at the new start page with fresh eyes.', '用全新的眼光看看新的首页。'),
    start: [
      { say: L('The new start page is ready.', '新的首页做好了。') },
      { ask: { id: 'design-1', action: 'review', links: [`${HERE}${PAGE}?page=start&edition=spring&visitor=first-time&show=welcome,dates,plant-market,members,contact&from=review-of-the-new-start-page`] } },
    ],
    next: [[{ say: L('Thank you. I will pass that on.', '谢谢，我会转达。') }]],
  },
  // Started under a Project.
  {
    key: 'lamp', title: 'Write the shop page for the lamp', desktop: 'rua-lamp', phone: 'mx-rua-lamp', agentName: 'Documentation Writer', above: [],
    asked: L('Write the shop page for the lamp.', '为这盏灯写商品页面。'),
    start: [{ ask: { id: 'lamp-1', action: 'answer_questions', questions: [{ text: L('What is the lamp’s new name?', '这盏灯的新名字是什么？'), recommended: L('Moonrise', '月升') }] } }],
    next: [[{ say: L('A good name. The page is finished.', '好名字，页面已完成。') }]],
  },
  // autobyteus-1083: a member of the team that builds a part of an app (prototype/appBuilder/appBuilderTeams.ts).
  {
    key: 'app-reading', desktop: 'app-team-a-reading-2.solution_designer', phone: 'mx-app-reading', agentName: 'Solution Designer', above: ['builder-app-a-reading', 'app-team-a-reading-2'],
    from: { runId: 'builder-app-a-reading', address: '/app_builder' },
    asked: L('Please build “Questions for the evening” into the app: everybody writes down what they want to talk about. Tell me when it is done.', '请把“聚会要聊的问题”做进应用里：每个人写下想聊的内容。做好后告诉我。'),
    start: [
      { say: L('The plan is ready, and the engineer has begun. I need one decision from you.', '计划写好了，工程师已经开始做。有一件事需要你决定。') },
      { ask: { id: 'app-reading-1', action: 'answer_questions', questions: [
        { text: L('When somebody writes down a question, should the others see who wrote it?', '有人写下问题时，其他人能看到是谁写的吗？'), choices: [L('Yes, with the name', '能，显示名字'), L('No, without a name', '不能，不显示名字')], recommended: L('Yes, with the name', '能，显示名字') },
      ] } },
    ],
    next: [],
  },
]
export const FALLBACK_REPLY = L('Noted. I will take that into account.', '好的，我会考虑进去。')

/** The files the examples name (`GetFileContent` answers them). */
export const FILES: Record<string, string> = {
  'bakery/logo.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" rx="48" fill="LOGO"/><path d="M60 150c0-48 24-78 60-78s60 30 60 78z" fill="#fff"/><path d="M90 108l18 30M120 96l6 42M150 108l-12 30" stroke="LOGO" stroke-width="7" stroke-linecap="round"/></svg>',
  'letters/letter-to-the-landlord.md': '# Heating in the living room\n\nDear Mrs. Winter,\n\nthe heating in our living room has not been warm since Monday, 12 January. In the other rooms it works.\n\nCould you please send somebody to look at it this week? I am at home on Thursday and Friday from 2 pm.\n\nThank you and kind regards\n',
  'open-day/invitation.md': '# Open day\n\nCome and see our garden on 18 April, from ten o’clock.\n',
  'anniversary/speech.md': '# Ten years of our garden club\n\nDear friends,\n\nten years ago there was only a field here, and five people with one spade.\n',
  'beta/announcement.md': '# The beta starts on Monday\n\nFrom Monday you can try the new version before everybody else.\n',
  'beta/questions-and-answers.md': '# Questions and answers\n\n**Does the beta cost anything?** No.\n\n**Can I go back?** Yes, at any time.\n',
  'beta/invitation-list.md': '# Invitation list\n\n- The first pilot group\n- Everybody who asked for the beta\n',
}
export const exampleFileText = (path: string): string | null => {
  const key = Object.keys(FILES).find((name) => String(path).endsWith(name))
  return key ? FILES[key]! : null
}
