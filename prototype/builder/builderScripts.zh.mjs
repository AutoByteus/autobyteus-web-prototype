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
    verdict: 'mixed', why: '回答清楚，大多正确。但它只笼统地说明来源，你无法打开查看。有两处事实在它读过的来源里都找不到。', untested: ['在浏览器中阅读页面：它在测试中没有浏览器工具'],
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
    verdict: 'good', why: '方案放得进 30 秒，只展示一件事，而不是十件。它在开始之前先问了标志。', untested: ['制作视频：它在测试中没有浏览器、图像和视频工具'],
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
    verdict: 'better', why: '每个说法现在都有链接，指向它的出处。旧版本靠猜测的地方，新版本会说明没有找到。回答稍微长了一点。', untested: ['在浏览器中阅读页面：它在测试中没有浏览器工具'],
  },
  notes: {
    runs: [{ request: '根据这份改动清单，写 2.4 版的发布说明。', before: NOTES_LONG, output: NOTES_SHORT, file: 'release-notes-2.4.md' }, { request: '为 2.4.1 版的小修正写发布说明。', before: FIX_LONG, output: FIX_SHORT, file: 'release-notes-2.4.1.md' }],
    verdict: 'better', why: '说明缩短到原来的三分之一左右，所有改动都还在，关于日期格式的提醒也还在。', untested: ['改动很多的版本'],
  },
  review: {
    runs: [{ request: '评审这个价格页面。我们应该先改什么？', before: REVIEW_PRICING_MAIN, output: REVIEW_PRICING }, { request: '评审我们的注册页面。', before: REVIEW_SIGNUP_MAIN, output: REVIEW_SIGNUP }],
    verdict: 'better', why: '它现在会说先改什么，而且正是让你失去客户的那个问题。以前，这个问题排在一串没有顺序的清单里的第四位。', untested: ['需要登录的页面'],
  },
  asked: {
    runs: [{ request: '一个普通任务', before: EXAMPLE, output: EXAMPLE }, { request: '一个缺少信息的任务', before: EXAMPLE, output: EXAMPLE }],
    verdict: 'better', why: '', untested: ['长文字'],
  },
  any: {
    runs: [{ request: '一个普通任务', before: EXAMPLE, output: EXAMPLE }, { request: '一个缺少信息的任务', before: EXAMPLE, output: EXAMPLE }],
    verdict: 'same', why: '两个版本都同样好地完成了两个任务。用词不同，内容没有差别。', untested: ['长文字'],
  },
}

export const KNOWN = {
  'agent-researcher': { script: 'sources', noTools: '它在测试中没有浏览器工具，所以我无法检查它怎样在浏览器中阅读页面。', intro: '“Research Assistant”为你查找资料并做总结。', improved: '查找资料并做总结，每个说法都附有链接。', saw: '在你最近的五次对话中，你两次问它某个数字出自哪里。', change: '我写了一个新版本。它给每个说法附上出处的链接，没有找到时会说明。' },
  'agent-writer': { script: 'notes', intro: '“Documentation Writer”写发布说明和简短的指南。', saw: '在你最近的四次对话中，你两次请它把发布说明写短一些，它还试了四次才找到改动清单。', change: '我写了一个新版本。它每处改动只写一行，并且先说明在哪里能看到。', learned: '我写了一个新版本。它每处改动只写一行，先说明在哪里能看到，也知道改动清单在哪里。' },
  'product-video-producer': { script: 'plan', intro: '“Product Video Producer”制作关于产品的短视频。', saw: '到目前为止你和它只有一次对话，没有出现问题，所以我从测试开始。', change: '我按你说的写了一个新版本。',
    noTools: '它在测试中没有浏览器、图像和视频工具，所以我只能评估它怎样策划视频。' },
  'team-product': { script: 'review', intro: '在“Product Review Team”中，一位研究员查看页面，一位写作者写评审。', saw: '在最近的三次评审中，研究员没有告诉写作者哪个问题最严重。', change: '我写了一个新版本。写作者现在按问题让你损失多少来排序，最后给出一条建议。' },
}
export const UNKNOWN = { script: 'any', intro: '', change: '我按你说的写了一个新版本。', why: '两个任务中它都做到了你的要求，其他方面没有变差。' }
export const ASKED = [
  { match: /回答太长/, own: ['agent-writer'], change: '我写了一个新版本。它用更少的话回答，重要内容都还在。' },
  { match: /配合得好/, only: ['team-product'], script: 'review', change: '还不够好：研究员没有告诉写作者哪个问题最严重。我写了一个新版本。研究员现在按顺序交接问题，评审最后给出一条建议。' },
  { match: /配合得好/, change: '还不够好：成员之间没有把该说的都告诉对方。我写了一个新版本，每个成员现在都会告诉下一个成员需要知道什么。' },
  { match: /指令清楚/, change: '它的指令在几处重复同样的内容。我写了一个新版本，每件事只写一次。', why: '指令短了三分之一，两个任务都做得和以前一样好。' },
  { match: /问题太多/, change: '我写了一个新版本。只有没有你就无法继续时它才问，否则会说明自己的假设。', why: '它只问了一个问题，而不是五个。两个结果都和以前一样好。' },
  { match: /太慢/, change: '我写了一个新版本。它只读任务需要的内容。', why: '时间和 token 都减少了大约一半，两个结果都和以前一样好。' },
  { match: /教它新东西/, change: '我写了一个新版本，它学会了你教的内容。', why: '两个任务中它都用上了你教的内容，其他方面没有变差。' },
  { match: /错误最多/, only: ['team-product'], change: '研究员犯的错误最多：它没有说明哪个问题最严重。我给它写了更清楚的指令，写作者保持不变。', why: '研究员现在先说出最严重的问题，其他方面和以前一样好。' },
  { match: /错误最多/, change: '我找到了犯错最多的成员，给它写了更清楚的指令。其他成员保持不变。' },
  { match: /重复做同一件事/, change: '有。我写了一个新版本，现在每部分工作只由一个成员负责。', why: '没有任何工作做两遍，两个结果都和以前一样好。' },
]

export const FOUND = {
  'agent-writer': {
    from: '来自你和它最近的四次对话。',
    feedback: [
      { what: '你想要更短的说明。你两次要求：“请短一些。”', seen: ['2.2 版发布说明', '2.3 版发布说明'] },
      { what: '你不要开场白。你删掉了第一段。', seen: ['2.3 版发布说明'] },
    ],
    struggled: [
      { what: '它试了四次才找到改动清单。', worked: '读取项目文件夹中的 CHANGELOG.md。', seen: ['2.3 版发布说明'] },
      { what: '指南写了三遍，因为没有说明在应用的哪里。', worked: '先写出菜单的名称。', seen: ['指南：导出到表格'] },
    ],
    change: ['每处改动只写一行，不写开场白。', '每行先说明在哪里能看到这处改动。', '先读取 CHANGELOG.md。'],
  },
  'agent-researcher': {
    from: '来自你和它最近的五次对话。',
    feedback: [{ what: '你想知道数字出自哪里。你问了两次。', seen: ['太阳能屋顶的费用', '三座城市的房租'] }],
    struggled: [{ what: '它为开放时间搜索了五次，其中一个是猜的。', worked: '直接打开博物馆自己的页面。', seen: ['星期一开放的博物馆'] }],
    change: ['每个说法都附上出处的链接。', '先打开原始页面，没有找到时会说明。'],
  },
  'team-product': {
    from: '来自它最近的三次评审。',
    feedback: [{ what: '你想知道先做什么。你问：“那现在怎么办？”', seen: ['首页评审'] }],
    struggled: [{ what: '写作者三次询问研究员哪个问题最严重。', worked: '按损失大小排列的问题清单。', seen: ['首页评审', '联系表单评审'] }],
    change: ['研究员按顺序交接问题，损失最大的在最前。', '评审最后给出一条建议。'],
  },
}

export const IDEAS = [
  {
    match: /会议|纪要|记录|待办|meeting/i, script: 'meeting', name: '会议任务', description: '把会议记录整理成清单：谁做什么，什么时候完成。',
    question: '记录里没有说由谁负责时，它应该问你，还是略过这个任务？',
    test: '我给它三份编造的记录，看它写出什么。', change: '我写了一个新版本。它把“下周五”变成日期，没有说哪一天时会写明。',
  },
  {
    match: /邮件|客户|客服|回信|mail/i, script: 'mail', name: '客户回信', description: '为客户邮件写友好的回信，由你发送。',
    question: '它可以答应退款吗，还是由你决定？', test: '我给它两封编造的客户邮件，看它怎样回答。', change: '',
  },
  {
    match: /视频|video/i, script: 'plan', name: '视频制作', description: '策划、撰写并剪辑简短的产品视频。',
    question: '视频会在哪里播放，最长可以多长？', test: '我给它一个编造的产品，看它的方案。', change: '',
  },
  {
    match: /研究|research/i, script: 'sources', name: '研究团队', description: '研究一个主题，核实事实，并写出报告。', members: ['研究员', '核查员', '写作者'],
    question: '报告应该多长，由谁来读？', test: '我给它三个编造的问题，检查它的出处。', change: '我写了一个新版本。核查员现在给每个说法附上出处的链接。',
  },
  {
    match: /整理.*邮件/, script: 'mail', name: '邮件助手', description: '整理你的邮件，并起草回复。',
    question: '它可以自己发送回复，还是只为你起草？', test: '我给它几封编造的邮件，看它起草的回复。', change: '',
  },
  {
    match: /每周/, script: 'any', name: '每周任务', description: '替你完成每周都要做的事。',
    question: '你具体做什么，在哪一天，最后想得到什么？', test: '我让它完成编造的两周工作，再看结果。', change: '',
  },
]
export const ANY_IDEA = { script: 'any', question: '谁会看它的成果，它绝对不能做什么？', test: '我给它两个编造的任务，看它怎样完成。', change: '' }

export const TEXT = {
  order: (target, text) => `${target.name}：评估这个${target.kind === 'team' ? '团队' : '智能体'}，有理由改进时就改进。我同意之后，才能保留新版本。${text ? `以下面的话为准：\n\n${text}` : ''}`,
  goodIdea: '好主意。',
  created: (subject) => (subject.kind === 'team' ? `**${subject.name}**已创建，成员：${subject.members.join('、')}。你可以在“智能体团队”中找到它。有不满意的地方就在这里告诉我。` : `**${subject.name}**已创建。你可以在“智能体”中找到它。有不满意的地方就在这里告诉我。`),
  task: (at, total, request) => `任务 ${at}/${total}：${request}`,
  verdict: { good: '它做得很好。', mixed: '它可以用，但有一个弱点。', better: '新版本更好。', same: '新旧版本一样好。' },
  namedVerdict: ({ before, now }) => `${now} 比 ${before} 更好。`,
  details: (untested, model) => `未测试：${untested.join('；')}。\\\n模型：${model}`,
  seeBoth: '并排查看新旧版本',
  seeOne: '逐个任务查看它写了什么',
  seeFound: '查看我的发现',
  namedDone: '我没有改动任何内容。',
  goesOnFrom: (at, total) => `我中途停下了。现在从任务 ${at}/${total} 继续。`,
  improvedName: (name, at) => `${name}（改进版${at ? ` ${at}` : ''}）`,
  keptCopy: (kept, name, from) => `好了。新版本是**${kept.name}**，你可以在“${kept.kind === 'team' ? '智能体团队' : '智能体'}”中找到它，它是你自己的。“${name}”仍在那里，保持原样：它属于智能体包 ${from}，改动会被下一次更新覆盖。`,
  page: { title: (name) => `${name}：新旧对比`, titleOne: (name) => `${name}：它写了什么`, old: '旧版本', now: '新版本', task: '任务', titleFound: (name) => `${name}：我的发现`, feedback: '你的反馈', struggled: '它在哪里遇到困难', worked: (what) => `有效的做法：${what}`, seen: (chats) => `见于${chats.map((chat) => `“${chat}”`).join('和')}`, change: '我会怎样改' },
  read: (name) => `我看过“${name}”是怎样工作的了。`,
  noChats: '你和它还没有过对话，所以我从测试开始。',
  improving: '我正在编写新版本。',
  whatBetter: '哪里应该更好？',
  teachWhat: '它应该学会什么？',
  unfinished: /[：:]\s*$/,
  learns: /以前给它的反馈|哪里遇到困难|以前的(对话|聊天)/,
  creating: '明白了，我来创建。',
  drafted: '初稿写好了。我现在评估它，有理由改进时就改进，然后把它加到你的智能体中。',
  earlier: '想提前使用，就写“现在就加”。',
  cost: (accounts) => (!accounts.length ? '可能需要一小时或更久，费用计入你的 API 密钥。' : `可能需要一小时或更久，会使用你的 ${accounts.join(' 和 ')} 账户。`),
  evaluating: '我在这台电脑上启动应用的一个临时副本，让它在其中完成几个编造的任务，再看结果。',
  login: {
    why: (account) => `测试它需要登录，而这台电脑上没有 ${account} 的登录。请用 ${account === 'Claude' ? 'Claude Code' : 'Codex'} 登录，或在“设置”的“密钥库”中添加 API 密钥，然后写给我。`,
    orKeep: '你也可以写“不比较，直接保留”或“以后再说”。',
  },
  noMemory: '这台电脑的可用内存不足，无法启动两个测试副本。几分钟后我再试。',
  noOffer: '我建议保持这样。先用起来，有不满意的地方就在这里告诉我。',
  comparing: (change, name, from) => `${change}现在新旧两个版本会做同样的任务，各自在这台电脑上的一个应用临时副本中运行。${!name ? '' : from ? `“${name}”属于智能体包 ${from}，保持不变。你满意的话，新版本会成为你自己的一个智能体。` : `在你同意之前，“${name}”保持不变。`}`,
  keep: '要保留新版本吗？',
  notBetter: (name) => `新版本没有更好，所以“${name}”保持不变。`,
  review: {
    asked: (name) => `“${name}”的新版本写好了。请先检查，然后我再把它和旧版本比较。`,
    passed: () => '通过。新规则很清楚，旧版本的内容没有丢失。',
    draftAsked: (name) => `“${name}”的初稿写好了。请先检查，然后我再评估它。`,
    draftPassed: () => '通过。指令清楚、简短，没有遗漏。',
  },
  reviewerSays: 'agent_package_creator 写好之后，由我检查，然后它再继续。想改什么，请写给 agent_package_creator。',
  readFile: '审阅者读到的文件内容。',
  takesIn: '谢谢，我会考虑这一点，然后继续。',
  goesOnTesting: '我继续测试它。发现更好的做法时，我会先问你。',
  comparingAgain: '我把它和上次评估的版本比较，让两者做同样的任务。',
  againDone: { better: '你的改动有用。它已经这样工作，不需要再保留。', same: '你的改动在这里没有带来差别。它保持你改好的样子。' },
  comparingNamed: ({ before, now }) => `我让 ${before} 和 ${now} 做同样的任务，然后比较结果。`,
  stays: '好的，它保持不变。',
  keptOld: (name) => `“${name}”保持原样。新版本我先留在这里，你可以随时改变主意。`,
  keptNew: (name) => `好了。从你的下一次聊天开始，“${name}”就这样工作。想换回旧版本，告诉我就行。`,
  tellMe: '请用你自己的话告诉我，它应该做什么。',
  welcome: '不客气。',
  examples: {
    writer: '从我以前给它的反馈中学习。', team: 'short-reviews 分支比 main 更好吗？',
    meeting: '我想要一个智能体，把会议记录整理成谁做什么的清单。', meetingAnswer: '它应该问我。', finder: 'Fact Finder', facts: '我无法查证它的事实从哪里来。',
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
  addNow: /现在就?加/,
  changesNothing: /(不要|别|不)(做任何)?改动|只测试/,
  again: /再次|重新|再(测试|评估|试)/,
  betterThan: /([\w./-]+)\s*(?:分支)?\s*比\s*([\w./-]+)\s*(?:分支)?\s*更?好/,
  team: /团队|team/i,
}
