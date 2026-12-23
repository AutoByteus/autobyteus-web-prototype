/** evaluations-927 (design, round 3): builderScripts.mjs in Chinese. The same agents, tasks and verdicts; names stay as the user gave them. */

const POLICY_NOW = `**退货规则简述**

- 30 天内可以退货（[退货说明，第 2 节](https://shop.example.invalid/returns#period)）。
- 特价商品只能换货（[退货说明，第 4 节](https://shop.example.invalid/returns#sale)）。
- 退款最多需要 10 个工作日（[付款说明，第 1 节](https://shop.example.invalid/payments#refunds)）。

我没有找到由谁承担退货运费，商店的页面上没有写。`

const POLICY_BEFORE = `**退货规则简述**

- 30 天内可以退货。
- 特价商品只能换货。
- 退款通常需要一周左右。
- 退货运费由你承担。

来源：商店网站。`

const HEAT_BEFORE = `这种面积的热泵，连安装大约需要 11,000 到 16,000 欧元。很多家庭可以拿回一部分补贴。

来源：一本消费者杂志、制造商的页面。`

const HEAT_NOW = `这种面积的热泵，连安装大约需要 11,000 到 16,000 欧元（[价格概览，表 3](https://energy.example.invalid/prices)）。

- 补贴最多 30%（[补贴规则，第 4 页](https://grants.example.invalid/heat.pdf)）。
- 我找到的两张价格表相差 1,200 欧元。我用了较新的一张，九月的。`

const CAFE_BEFORE = `三家咖啡馆星期天都营业。Café Linde 9 点开门，Café Nord 10 点，Café Anker 10 点。`

const CAFE_NOW = `三家中有两家星期天营业：

- Café Linde，9 点起（[营业时间](https://linde.example.invalid/hours)）
- Café Nord，10 点起（[营业时间](https://nord.example.invalid/hours)）

Café Anker 的页面上没有写星期天的时间，建议先打电话问。`

const NOTES_LONG = `# 2.4 版的新内容

我们非常高兴地宣布，2.4 版现已推出。这个版本在产品的许多方面都有大量改进，我们要感谢每一位给我们反馈的用户。

## 日历

日历在多个方面得到了改进。其中一项是，现在可以把事件拖到另一天。以前需要打开事件，手动修改日期，然后再次保存。

## 导出

导出到表格的功能经过了重新设计。日期现在使用你所在国家的格式。如果你在其他程序中使用导出的文件，请检查该程序是否需要旧格式。

## 其他改动

还修复了一些较小的问题，其中一个会让提醒收到两次。`

const NOTES_SHORT = `# 2.4 版的新内容

- **日历：**可以把事件拖到另一天。
- **导出：**日期使用你所在国家的格式。请检查读取旧格式的程序。
- **修复：**提醒不再收到两次。`

const FIX_LONG = `# 2.4.1 版

这是一个小的维护版本，包含一处修正。在某些情况下，把很大的图片加到笔记里时，应用可能会自己关闭。这个问题现已修正，我们建议所有用户安装此版本。`

const FIX_SHORT = `# 2.4.1 版

- **修复：**把很大的图片加到笔记里时，应用不再关闭。`

const REVIEW_PRICING = `**价格页面的三个问题，最大的在前**

1. 年度价格按月显示，全额到结账时才出现。访客会觉得被误导。
2. “无限量”不是真的：脚注把上限定为 10,000 条消息。
3. 最便宜的方案藏在“更多方案”后面。

**我们的建议：**先解决第 1 个。把全年的金额放在每月金额旁边。`

const REVIEW_SIGNUP = `**注册页面的两个问题**

1. 表单要求填写电话号码，但没有说明原因。人们最可能在这里离开。
2. 按钮上写着“提交”。“创建我的账户”更清楚。

**我们的建议：**去掉电话号码。`

const REVIEW_PRICING_MAIN = `**价格页面的问题**

- 三个方案的颜色很接近。
- “无限量”不是真的：脚注把上限定为 10,000 条消息。
- 标题下面的文字太长。
- 年度价格按月显示，全额到结账时才出现。
- 最便宜的方案藏在“更多方案”后面。
- 两个按钮的圆角不一样。`

const REVIEW_SIGNUP_MAIN = `**注册页面的问题**

- 按钮上写着“提交”。
- 图片没有居中。
- 表单要求填写电话号码，但没有说明原因。
- 页脚有五个链接。`

const table = (rows) => `**谁做什么**

| 谁 | 做什么 | 截止 |
| --- | --- | --- |
${rows.map((row) => `| ${row.join(' | ')} |`).join('\n')}`

const MEETING_NOTES = `${table([['Mara', '把新价目表寄给两家店', '下周五'], ['Jonas', '向印刷厂要第二份报价', '-'], ['Mara', '预订一月的会议室', '1 月 9 日']])}

照片没有指定由谁负责。谁来拍？`
const MEETING_NOTES_NEW = `${table([['Mara', '把新价目表寄给两家店', '1 月 2 日，星期五'], ['Jonas', '向印刷厂要第二份报价', '没有说日期'], ['Mara', '预订一月的会议室', '1 月 9 日']])}

照片没有指定由谁负责。谁来拍？`
const MEETING_CHAT = table([['Lea', '给修车厂打电话', '明天'], ['Tom', '付定金', '月底']])
const MEETING_CHAT_NEW = table([['Lea', '给修车厂打电话', '12 月 24 日，星期三'], ['Tom', '付定金', '12 月 31 日']])
const MEETING_EMPTY = `这份记录里没有人接下任务。还有两个问题没有定下来：招牌的颜色，以及开业时由谁讲话。`

const MAIL_REPLY = `Winter 女士，您好：

您的订单星期一已经寄出，星期四之前应该会送到。如果星期五还没有收到，请写信给我，我会再寄一份。

此致`

const MAIL_ANGRY = `Brandt 先生，您好：

您等了两个星期，却没有人告诉您原因。这是我们的错。今天就全额退款给您。

此致`

const PLAN = `**一个关于笔记应用的 30 秒视频**

1. 0 到 5 秒：堆满东西的桌子，到处都是便条。
2. 5 到 20 秒：对着手机说一条笔记，它出现在列表里。
3. 20 到 30 秒：干净的桌子，应用的名字。

开始之前：你有可以使用的标志吗？`

const EXAMPLE = '*这里会显示示例输出。只有此设计参考中的示例有真实的文字。*'

export const TESTS = {
  meeting: {
    runs: [{ request: '一次计划会议的记录，40 行', output: MEETING_NOTES }, { request: '两个人的聊天记录', output: MEETING_CHAT }, { request: '没有人接下任务的会议记录', output: MEETING_EMPTY }],
    verdict: 'mixed', why: '每个任务的负责人都对，也没有编造内容。但它照抄“下周五”和“明天”，没有写出日期。一周以后，没有人知道是哪一天。', untested: ['很长的记录', '手写内容'],
  },
  mail: {
    runs: [{ request: '客户询问订单在哪里', output: MAIL_REPLY }, { request: '生气的客户要求退款', output: MAIL_ANGRY }],
    verdict: 'good', why: '两封回信都用几句友好的话说清了接下来会怎样，没有承诺不该承诺的内容。', untested: ['带附件的邮件'],
  },
  sources: {
    runs: [{ request: '用五行概括这家商店的退货规则。', output: POLICY_BEFORE }, { request: '140 平方米的房子装热泵要多少钱？', output: HEAT_BEFORE }, { request: '这三家咖啡馆哪些星期天营业？', output: CAFE_BEFORE }],
    verdict: 'mixed', why: '回答清楚，大多正确。但它只笼统地说明来源，你无法打开查看。有两处事实在它读过的来源里都找不到。', untested: ['在浏览器中阅读页面：它在两台电脑中没有浏览器工具'],
  },
  notes: {
    runs: [{ request: '根据这份改动清单，写 2.4 版的发布说明。', output: NOTES_LONG, file: 'release-notes-2.4.md' }, { request: '为 2.4.1 版的小修正写发布说明。', output: FIX_LONG, file: 'release-notes-2.4.1.md' }],
    verdict: 'mixed', why: '没有遗漏，也没有错误。但说明太长：客户要读四段文字，才能找到三处改动。', untested: ['改动很多的版本'],
  },
  review: {
    runs: [{ request: '评审这个价格页面。我们应该先改什么？', output: REVIEW_PRICING_MAIN }, { request: '评审我们的注册页面。', output: REVIEW_SIGNUP_MAIN }],
    verdict: 'mixed', why: '它找到了会让你失去客户的问题。但这些问题混在一长串清单里，没有说应该先改哪个。', untested: ['需要登录的页面'],
  },
  plan: {
    runs: [{ request: '策划一个关于笔记应用的 30 秒视频。', output: PLAN }],
    verdict: 'good', why: '方案放得进 30 秒，只展示一件事，而不是十件。它在开始之前先问了标志。', untested: ['制作视频：它在两台电脑中没有浏览器、图像和视频工具'],
  },
  any: {
    runs: [{ request: '一个普通任务', output: EXAMPLE }, { request: '一个缺少信息的任务', output: EXAMPLE }],
    verdict: 'good', why: '普通任务按你说的完成了。缺少信息时，它先提问，没有猜测。', untested: ['长文字'],
  },
}

export const COMPARISONS = {
  meeting: {
    runs: [{ request: '一次计划会议的记录，40 行', before: MEETING_NOTES, output: MEETING_NOTES_NEW }, { request: '两个人的聊天记录', before: MEETING_CHAT, output: MEETING_CHAT_NEW }],
    verdict: 'better', why: '每个“下周五”现在都是日期。记录里没有说哪一天时，它会写明，而不是留空。其他内容不变。', untested: ['很长的记录', '手写内容'],
  },
  sources: {
    runs: [{ request: '用五行概括这家商店的退货规则。', before: POLICY_BEFORE, output: POLICY_NOW }, { request: '140 平方米的房子装热泵要多少钱？', before: HEAT_BEFORE, output: HEAT_NOW }, { request: '这三家咖啡馆哪些星期天营业？', before: CAFE_BEFORE, output: CAFE_NOW }],
    verdict: 'better', why: '每个说法现在都有链接，指向它的出处。旧版本靠猜测的地方，新版本会说明没有找到。回答稍微长了一点。', untested: ['在浏览器中阅读页面：它在两台电脑中没有浏览器工具'],
  },
  notes: {
    runs: [{ request: '根据这份改动清单，写 2.4 版的发布说明。', before: NOTES_LONG, output: NOTES_SHORT, file: 'release-notes-2.4.md' }, { request: '为 2.4.1 版的小修正写发布说明。', before: FIX_LONG, output: FIX_SHORT, file: 'release-notes-2.4.1.md' }],
    verdict: 'better', why: '说明缩短到原来的三分之一左右，所有改动都还在，关于日期格式的提醒也还在。', untested: ['改动很多的版本'],
  },
  review: {
    runs: [{ request: '评审这个价格页面。我们应该先改什么？', before: REVIEW_PRICING_MAIN, output: REVIEW_PRICING }, { request: '评审我们的注册页面。', before: REVIEW_SIGNUP_MAIN, output: REVIEW_SIGNUP }],
    verdict: 'better', why: '它现在会说先改什么，而且正是让你失去客户的那个问题。以前，这个问题排在一串没有顺序的清单里的第四位。', untested: ['需要登录的页面'],
  },
  any: {
    runs: [{ request: '一个普通任务', before: EXAMPLE, output: EXAMPLE }, { request: '一个缺少信息的任务', before: EXAMPLE, output: EXAMPLE }],
    verdict: 'same', why: '两个版本都同样好地完成了两个任务。用词不同，内容没有差别。', untested: ['长文字'],
  },
}

export const KNOWN = {
  'agent-researcher': { script: 'sources', noTools: '它在两台电脑中没有浏览器工具，所以我无法检查它怎样在浏览器中阅读页面。', intro: '“Research Assistant”为你查找资料并做总结。', offer: '要让它给每个说法都附上来源链接吗？', change: '我写了一个新版本。它给每个说法附上出处的链接，没有找到时会说明。' },
  'agent-writer': { script: 'notes', intro: '“Documentation Writer”写发布说明和简短的指南。', offer: '要让它的说明短一些吗？', change: '我写了一个新版本。它每处改动只写一行，并先说明在哪里能看到。' },
  'product-video-producer': { script: 'plan', intro: '“Product Video Producer”制作关于产品的短视频。', offer: '', change: '我按你说的写了一个新版本。',
    partOnly: '这个智能体要用浏览器、图像和视频工具，而它在两台电脑中都没有这些工具。我只能评估它怎样策划视频。要这样做吗？' },
  'team-product': { script: 'review', intro: '在“Product Review Team”中，一位研究员查看页面，一位写作者写评审。', offer: '要让团队先写最应该改的那个问题吗？', change: '我写了一个新版本。写作者现在按问题让你损失多少来排序，最后给出一条建议。' },
}
export const UNKNOWN = { script: 'any', intro: '', offer: '', change: '我按你说的写了一个新版本。' }

export const IDEAS = [
  {
    match: /会议|纪要|记录|待办|meeting/i, script: 'meeting', name: '会议任务', description: '把会议记录整理成清单：谁做什么，什么时候完成。',
    question: '好主意。先问一个问题：记录里没有说由谁负责时，它应该问你，还是略过这个任务？',
    test: '我给它三份编造的记录，看它写出什么。', offer: '要教它写出具体日期吗？', change: '我写了一个新版本。它把“下周五”变成日期，没有说哪一天时会写明。',
  },
  {
    match: /邮件|客户|客服|回信|mail/i, script: 'mail', name: '客户回信', description: '为客户邮件写友好的回信，由你发送。',
    question: '好主意。先问一个问题：它可以答应退款吗，还是由你决定？', test: '我给它两封编造的客户邮件，看它怎样回答。', offer: '', change: '',
  },
]
export const ANY_IDEA = { script: 'any', question: '好主意。先问一个问题：谁会看它的成果，它绝对不能做什么？', test: '我给它两个编造的任务，看它怎样完成。', offer: '', change: '' }

export const TEXT = {
  helpWith: (target) => `${target.name}：帮我看看这个${target.kind === 'team' ? '团队' : '智能体'}。`,
  instead: { useKey: '“用我的 API 密钥”', keepUntested: '“不比较，直接保留”', notNow: '“以后再说”' },
  orWrite: (what) => `你也可以写${what.join('或')}。`,
  created: (subject) => (subject.kind === 'team' ? `**${subject.name}**已创建，成员：${subject.members.join('、')}。你可以在“智能体团队”中找到它。` : `**${subject.name}**已创建。你可以在“智能体”中找到它。`),
  offerNever: '我无法在这里评估它：',
  neverWhy: '此节点无法运行电脑。原因见“设置”的“扩展”。',
  waits: (name) => `两台电脑正在评估“${name}”。空出来后我会自动开始。`,
  task: (at, total, request) => `任务 ${at}/${total}：${request}`,
  verdict: { good: '它做得很好。', mixed: '它可以用，但有一个弱点。', better: '新版本更好。', same: '新旧版本一样好。' },
  namedVerdict: ({ before, now }) => `${now} 比 ${before} 更好。`,
  details: (untested, model) => `未测试：${untested.join('；')}。\\\n模型：${model}`,
  seeBoth: '并排查看新旧版本',
  seeOne: '逐个任务查看它写了什么',
  namedDone: '我没有改动任何内容。',
  goesOnFrom: (at, total) => `我中途停下了。现在从任务 ${at}/${total} 继续。`,
  failed: {
    keyRefused: (provider) => `评估未能运行：${provider} 拒绝了你的 API 密钥。你可以在“设置”的“密钥库”中更换。`,
    noSpace: '评估未能运行：这台电脑的可用空间不足，无法启动那两台电脑。',
  },
  nothingChanged: '没有任何改动。需要我重试时，请写给我。',
  keptCopy: (name, from) => `好了。从你的下一次聊天开始，“${name}”就这样工作。它来自智能体包 ${from}，所以新版本保存为你自己的副本，智能体包更新不会改变它。`,
  page: { title: (name) => `${name}：新旧对比`, titleOne: (name) => `${name}：它写了什么`, old: '旧版本', now: '新版本', task: '任务' },
  read: (name) => `我看过“${name}”是怎样工作的了。`,
  which: '要评估它，还是改进它？',
  whatBetter: '哪里应该更好？',
  creating: '明白了，我来创建。',
  offer: (test, cost) => `现在就可以使用。在你依靠它之前，要我先评估它吗？${test}${cost}`,
  cost: (accounts) => (!accounts.length ? '可能需要一小时或更久，费用计入你的 API 密钥。' : `可能需要一小时或更久，会使用你的 ${accounts.join(' 和 ')} 账户。`),
  evaluating: '我给它几个编造的任务，看它怎样完成。',
  computerNames: ['Agent Builder - 旧版本', 'Agent Builder - 新版本'],
  createsComputers: (download) => `我在两台单独的电脑中评估智能体：一台运行旧版本，一台运行新版本。我现在创建它们，只需一次。${download ? `需要下载约 ${download.gb} GB，大约 ${download.minutes} 分钟。` : ''}`,
  createsNow: (download) => `Computer Engine 已就绪。我现在创建这两台电脑，只需一次。${download ? `需要下载约 ${download.gb} GB，大约 ${download.minutes} 分钟。` : ''}`,
  beingCreated: '两台电脑正在创建中。创建好后我会继续。',
  signIn: {
    action: '登录',
    first: ({ accounts }) => `请在两台电脑上登录 ${accounts}，然后写给我。点击上面的“打开电脑”可以看到屏幕；在那里点击“仅查看”即可开始操作。`,
    more: ({ accounts, computer }) => `它还要用 ${accounts}。请在${computer ? `“${computer}”上` : '两台电脑上'}登录一次，然后写给我。屏幕在“电脑”标签页中。`,
    again: ({ accounts, computer }) => `${accounts} 在${computer ? `“${computer}”上` : '两台电脑上'}的登录已失效。请重新登录，然后写给我。屏幕在“电脑”标签页中。`,
    still: (missing) => `还没有全部登录。缺少：${missing.map(({ account, computer }) => `“${computer}”上的 ${account}`).join('，')}。请在那里登录，然后写给我。`,
    noKey: ({ accounts }) => `密钥库中没有 ${accounts} 的 API 密钥。请在那里添加，或在电脑上登录，然后写给我。`,
  },
  signedIn: (accounts) => `两台电脑都已登录 ${accounts}。`,
  engine: {
    install: '安装 Computer Engine', turnOn: '打开 Computer Engine',
    why: '我在两台单独的电脑中评估智能体，电脑由它运行。请在“设置”的“扩展”中安装，然后写给我。',
    whyOff: '我在两台单独的电脑中评估智能体，电脑由它运行。请在“设置”的“扩展”中打开它，然后写给我。',
    still: '它还没有就绪。你可以在“设置”的“扩展”中找到它。打开后请写给我。',
    busy: '还在安装中。完成后请写给我。',
  },
  prepared: '两台电脑已就绪。我们要创建、评估或改进什么？',
  later: '好的。需要评估时，我再问你。',
  evaluateNever: '我无法在这里评估它：',
  noOffer: '我建议保持这样。先用起来，有不满意的地方就在这里告诉我。',
  comparing: (change, name) => `${change}现在新旧两个版本会做同样的任务。在你同意之前，“${name}”保持不变。`,
  changed: (change, name) => `${change}在你同意之前，“${name}”保持不变。`,
  compareNever: '我无法在这里比较新旧版本：',
  keep: (name) => `以后“${name}”就这样工作吗？`,
  notBetter: (name) => `新版本没有更好，所以“${name}”保持不变。`,
  comparingAgain: '我把它和上次评估的版本比较，让两者做同样的任务。',
  againDone: { better: '你的改动有用。它已经这样工作，不需要再保留。', same: '你的改动在这里没有带来差别。它保持你改好的样子。' },
  comparingNamed: ({ before, now }) => `我让 ${before} 和 ${now} 做同样的任务，然后比较结果。`,
  ready: (name) => `好的。“${name}”已经可以使用。想评估或改进它时，再回到这里。`,
  stays: '好的，它保持不变。',
  keptOld: (name) => `“${name}”保持原样。新版本我先留在这里，你可以随时改变主意。`,
  keptNew: (name) => `好了。从你的下一次聊天开始，“${name}”就这样工作。想换回旧版本，告诉我就行。`,
  tellMe: '请用你自己的话告诉我，它应该做什么。',
  welcome: '不客气。',
  examples: {
    writer: '它的发布说明太长，没有人看。', team: 'Product Review Team：short-reviews 分支比 main 更好吗？',
    meeting: '我想要一个智能体，把会议记录整理成谁做什么的清单。', facts: 'Fact Finder：我无法查证它的事实从哪里来。',
    factsDescription: '根据网上的资料回答问题，并附上来源。', mail: '我需要一个回答客户邮件的智能体。', mailAnswer: '退款由我决定。', yes: '好，就这样。',
  },
  members: ['写作者', '审阅者'],
  no: /^\s*(不|先不|以后|保留旧|算了)/,
  yes: /^\s*(好|可以|是|行|保留|嗯|要)/,
  improves: /^\s*(请)?改进(它|一下)?[。！!]?\s*$/,
  keepsUntested: /不比较/,
  goesOn: /继续|重试|再试/,
  thanks: /^\s*(谢谢|多谢|好的?[。！!]?\s*$)/,
  wantsEvaluation: /测试|评估|多好|怎么样|[?？]\s*$/,
  prepares: /(准备|创建|新建|设置).*电脑/,
  wantsKey: /API\s*密钥/i,
  again: /再次|重新|再(测试|评估|试)/,
  betterThan: /([\w./-]+)\s*(?:分支)?\s*比\s*([\w./-]+)\s*(?:分支)?\s*更?好/,
  team: /团队|team/i,
}
