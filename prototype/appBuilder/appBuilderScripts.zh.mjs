/** autobyteus-1083 (design): appBuilderScripts.mjs in Chinese. Everything is invented. */
export const TEXT = {
  join: '：',
  settingUp: '我现在来搭建你的应用，大约需要一分钟。',
  there: (name) => `你的应用**${name}**已经有了，现在就可以打开。目前它只是一个示例：你给它一个主题，它写一小段文字。`,
  plan: (parts) => `我打算依次做这几部分：\n\n${parts.map((part, at) => `${at + 1}. **${part.title}**：${part.text}`).join('\n')}\n\n可以开始吗？`,
  planOne: (part) => `我打算这样做：\n\n1. **${part.title}**：${part.text}\n\n可以开始吗？`,
  started: (title) => `我已经开始做**${title}**。做好放进应用后，我会在这里告诉你。`,
  partIn: (title, next) => `**${title}**已经在你的应用里了。接下来做**${next}**。`,
  ready: (several) => `${several ? '我们商定的都已经在你的应用里了。' : '已经在你的应用里了。'}做好了。`,
  use: '先用一段时间，再告诉我哪里要改。',
  open: (name) => `打开${name}`,
  going: (title, done, all) => `现在正在做**${title}**。${done ? `${all} 部分里已有 ${done} 部分在你的应用里。` : '这是第一部分。'}`,
  notBuilding: '现在没有在做的内容。我们商定的都已经在你的应用里了。',
  paused: (title) => `现在没有人在做。**${title}**还没有做完。要我继续做吗？`,
  after: (title, current) => `现在正在做**${current}**，之后就做**${title}**。`,
  goOnFirst: (current, title) => `我先继续做**${current}**，之后再做**${title}**。`,
  goOn: (title) => `我继续做**${title}**。做好放进应用后，我会在这里告诉你。`,
  repaired: '找到原因了：上次改动后少了一个文件。我已经补上，应用又可以打开了。',
  next: (name) => `以${name}现在的功能，接下来这两样最有用：\n\n1. **搜索**：用任何一个词找到内容。\n2. **打印**：一页可以贴出来或发给大家的纸。\n\n先做第一个，可以吗？`,
  nextPart: { title: '搜索', text: '用任何一个词找到内容。' },
  welcome: '不客气。',
  noPlan: '好的，我还没有开始。计划里哪里要改？',
  tools: '这台电脑上还不能做应用，缺少两个免费的程序：**Node.js** 和 **git**。\n\n1. 在 [nodejs.org](https://nodejs.org/en/download) 下载适合你电脑的 Node.js 安装程序并打开。\n2. 在 [git-scm.com](https://git-scm.com/downloads) 用同样的方法安装 git。\n\n两个都装好后告诉我，我就继续做你的应用。',
  toolsStill: '我还是找不到它们。如果你刚刚装好，请先关闭 AutoByteus，再打开，然后在这里告诉我。',
  generic: [{ title: '你的记录', text: '写下、修改、删除。', page: [['我写下的第一条', '昨天'], ['第二条', '今天']] }, { title: '总览', text: '一眼看到全部，最新的在最前面。', page: [['这一周', '2 条'], ['总共', '2 条']] }],
  changeTitle: '你要的改动', changeText: '按你说的来做。',
  simpler: { title: '更简单的首页', text: '只放每天要用的，其他的点一下就能找到。', page: [] },
  fixed: { title: '修复', text: '我找出原因，修好并试一遍。', page: [] },
  nothingYet: '还没有内容。',
  starter: { topic: '主题', write: '写一段', writing: '正在写…', text: (topic) => `关于${topic}，可说的比想象的多。一开始只是有人注意到一件小事，讲给了别人听。问两个人，就会听到两个故事。` },
  match: {
    yes: /^\s*(好|可以|行|是|对|开始|请开始|没问题|嗯)/, no: /^\s*(不|先不|等|别)/, thanks: /谢/,
    going: /进展|怎么样了|做到哪|进度/, goOn: /继续/, next: /接下来还能|还能做什么|建议/, simpler: /简单/, broken: /不正常|不能用|出错|坏/, repair: /打不开|修/,
  },
}

export const IDEAS = [
  { match: /菜谱|食谱/, name: '家庭厨房', id: 'family-kitchen', parts: [{ title: '你的菜谱', text: '配上照片记下来，随时找到。', page: [['蔬菜千层面', '1 小时 10 分钟'], ['番茄汤', '30 分钟'], ['苹果酥', '50 分钟']] }, { title: '一周安排', text: '给每天放一道菜。', page: [['星期一', '番茄汤'], ['星期二', '蔬菜千层面'], ['星期三', '还没有安排']] }, { title: '购物清单', text: '按一周安排列出，在店里逐项勾掉。', page: [['番茄', '1 公斤'], ['千层面皮', '1 包'], ['罗勒', '1 盆']] }] },
  { match: /社团|会员|成员/, name: '我们的社团', id: 'our-club', parts: [{ title: '成员', text: '姓名、地址和生日。', page: [['沈一诺', '生日 3 月 3 日'], ['高远', '生日 6 月 21 日'], ['许晴', '生日 10 月 9 日']] }, { title: '活动', text: '谁来，谁还没有回复。', page: [['夏日聚会 6 月 12 日', '8 人来，3 人还没有回复'], ['年会 9 月 4 日', '5 人来，6 人还没有回复']] }, { title: '会费', text: '今年谁已经交了。', page: [['沈一诺', '已交'], ['高远', '未交'], ['许晴', '已交']] }] },
  { match: /考我|学/, name: '学习卡片', id: 'learning-cards', parts: [{ title: '你的卡片', text: '正面是问题，背面是答案。', page: [['哪条河流经维也纳？', '多瑙河'], ['7 乘 8 等于多少？', '56'], ['《浮士德》是谁写的？', '歌德']] }, { title: '测验', text: '每天十张；答错的会更早再出现。', page: [['今天', '10 张'], ['昨天答对', '10 张里 8 张']] }] },
]

export const APPS = {
  'reading-group': {
    name: '读书会', description: '我们的书、聚会，还有谁带什么。', tasks: ['书和聚会', '聚会要聊的问题', '谁带什么'],
    page: [
      { title: '下次聚会', rows: [['1 月 7 日 星期四 19:30', '在小雅家'], ['《灯塔之年》', '第 1 到 140 页']] },
      { title: '我们的书', rows: [['《灯塔之年》', '一月'], ['《小河地图》', '二月'], ['《写给面包师的信》', '十二月读完'], ['《冬日果园》', '十一月读完']] },
      { from: 1, title: '聚会要聊的问题', rows: [['守塔人为什么待了那么久？', '小雅'], ['换作是你，会打开那封信吗？', '阿明']] },
      { from: 2, title: '谁带什么', rows: [['面包和奶酪', '阿明'], ['喝的', '小雅']] },
    ],
  },
  'vocabulary-trainer': { name: '单词练习', description: '每天十个词，难的更早再出现。', tasks: ['你的单词', '每天十个', '难词再来'], page: [{ title: '今天', rows: [['la cuchara', '勺子'], ['el puente', '桥'], ['madrugar', '早起']] }] },
  'workshop-bookings': { name: '工作坊报名', description: '日期、名额和谁已报名。', tasks: ['日期和名额', '报名', '候补名单'], page: [{ title: '近期', rows: [['陶艺入门 1 月 16 日', '还有 2 个名额'], ['上釉 1 月 23 日', '已满'], ['开放工坊 1 月 30 日', '还有 6 个名额']] }, { from: 2, title: '候补名单', rows: [['上釉 1 月 23 日', '2 人在候补']] }] },
  'family-recipes': { name: '家常菜谱', description: '我们做什么菜，要买什么。', tasks: ['菜谱', '购物清单'], page: [{ title: '最爱', rows: [['外婆的土豆汤', '45 分钟'], ['李子蛋糕', '1 小时 20 分钟'], ['柠檬扁豆', '35 分钟']] }, { title: '购物清单', rows: [['土豆', '1 公斤'], ['李子', '750 克'], ['柠檬', '2 个']] }] },
  'club-members': { name: '划船社成员', description: '成员、活动和会费。', tasks: ['成员', '活动', '会费'], page: [{ title: '成员', rows: [['林晓', '2021 年加入'], ['周一帆', '2018 年加入'], ['陈思', '2024 年加入']] }, { title: '活动', rows: [['今年第一次划船 3 月 14 日', '9 人来'], ['清洗船只 3 月 21 日', '4 人来']] }, { from: 2, title: '会费', rows: [['林晓', '已交'], ['周一帆', '未交'], ['陈思', '已交']] }] },
  'allotment-diary': { name: '菜园日记', description: '哪里种了什么，什么时候播的种。', tasks: ['菜畦'], page: [{ title: '菜畦', rows: [['胡萝卜', '4 月 2 日播种'], ['豆角', '5 月 10 日播种']] }] },
  'choir-songbook': { name: '合唱团歌本', description: '歌曲、声部和下次音乐会。', tasks: ['歌曲'], page: [{ title: '歌曲', rows: [['湖上的傍晚', '4 个声部'], ['漫长的归途', '3 个声部']] }] },
  'holiday-planner': { name: '假期计划', description: '地点、日程和行李清单。', tasks: ['地点'], page: [{ title: '地点', rows: [['里斯本', '3 天'], ['埃武拉', '1 天']] }] },
  'house-rules': { name: '值日表', description: '这周谁打扫什么。', tasks: ['谁打扫什么'], page: [{ title: '这一周', rows: [['厨房', '小天'], ['浴室', '小雨'], ['楼梯', '小宁']] }] },
  'pocket-money': { name: '零花钱', description: '孩子们存了多少，花了多少。', tasks: ['存和花'], page: [{ title: '存下的', rows: [['小雨', '24.50'], ['小宁', '11.00']] }] },
  'tool-library': { name: '工具借用', description: '谁借走了哪件工具。', tasks: ['借出的工具'], page: [{ title: '借出的', rows: [['电钻', '安女士，星期一借走'], ['梯子', '高先生，星期五借走']] }] },
  'training-log': { name: '训练记录', description: '跑步、时间和感受。', tasks: ['跑步'] },
}

export const EXAMPLES = {
  reading: '我想要一个读书会用的应用：我们的书、聚会，还有谁带什么。',
  readingParts: [{ title: '书和聚会', text: '读什么，什么时候在哪里见面。' }, { title: '聚会要聊的问题', text: '每个人写下想聊的内容。' }, { title: '谁带什么', text: '下次聚会的吃的和喝的。' }],
  yes: '好，请开始。',
  vocabulary: '做一个应用，考我要学的西班牙语单词。',
  workshop: '我想加一个新功能：名额满了的日期可以候补。',
  workshopPart: { title: '候补名单', text: '有空位时，先给名单上的人。' },
  recipes: '我想要一个应用，记下我的菜谱并列出购物清单。',
  recipesParts: [{ title: '菜谱', text: '记下来，随时找到。' }, { title: '购物清单', text: '按你选的菜谱列出。' }],
  plants: '我想要一个应用，告诉我什么时候给哪盆植物浇水。',
}

export const TEAM = {
  handed: (title, text) => `请把“${title}”做进应用里：${text}做好后告诉我。`,
  goOn: '请从停下的地方继续做。',
  planning: '我先看看应用现在能做什么，再写计划。',
  planned: (title, text) => `“${title}”的计划写好了：${text}请照着做，做好后交给审查的同事。`,
  gavePlan: '计划写好了，工程师正在做。',
  building: (title) => `我正在做**${title}**，一步一步来，每一步都试一遍。`,
  built: '做好了，请试用一下。',
  gaveWork: '做好了，正在由审查的同事试用。',
  checking: '我像你平时那样试用：录入、修改、再删除。',
  checked: '我试过了，和计划的一样。',
  works: '和计划的一样，没有问题。',
  told: '做好了，我已经告诉 App Builder。',
  done: (title) => `“${title}”做好了，我们试过，没有问题。`,
  noted: '谢谢，我会考虑进去。',
}
