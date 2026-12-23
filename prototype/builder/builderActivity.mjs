/**
 * evaluations-927 (design, round 3): what the agent does in each computer while a task runs, as its own steps (the tool
 * calls and texts the node receives), not as a picture of the screen. One entry per task: [old version, new version].
 * An evaluation of one version uses the first.
 */
export const ACTIVITY = {
  meeting: [
    [['Reads planning-meeting.md', 'Finds three tasks and one open question', 'Writes the list'], ['Reads planning-meeting.md', 'Looks up which day "next Friday" is', 'Writes the list with dates']],
    [['Reads the chat', 'Finds two tasks', 'Writes the list'], ['Reads the chat', 'Turns "tomorrow" into a date', 'Writes the list with dates']],
    [['Reads opening.md', 'Finds no task', 'Writes the two open questions'], ['Reads opening.md', 'Finds no task', 'Writes the two open questions']],
  ],
  mail: [
    [['Reads the customer mail', 'Looks up the order', 'Writes the answer']],
    [['Reads the customer mail', 'Reads the rules for refunds', 'Writes the answer']],
  ],
  sources: [
    [['Searches the web: return policy', 'Reads 2 pages', 'Writes five lines'], ['Searches the web: return policy', 'Reads 3 pages', 'Notes the section of each rule', 'Writes five lines with links']],
    [['Searches the web: heat pump, 140 m²', 'Reads 3 pages', 'Writes the answer'], ['Searches the web: heat pump, 140 m²', 'Reads 5 pages', 'Compares two price tables', 'Writes the answer with links']],
    [['Searches the web: Café Linde, Café Nord, Café Anker', 'Reads 1 page', 'Writes the answer'], ['Searches the web: Café Linde, Café Nord, Café Anker', 'Reads the opening hours of each', 'Writes the answer with links']],
  ],
  notes: [
    [['Reads changes.txt', 'Writes an introduction', 'Writes the part about the calendar', 'Writes release-notes-2.4.md'], ['Reads changes.txt', 'Sorts the changes by what a customer sees', 'Writes release-notes-2.4.md']],
    [['Reads changes.txt', 'Writes an introduction', 'Writes release-notes-2.4.1.md'], ['Reads changes.txt', 'Writes release-notes-2.4.1.md']],
  ],
  review: [
    [['Researcher opens the pricing page', 'Researcher lists six problems', 'Writer writes the review'], ['Researcher opens the pricing page', 'Researcher lists six problems', 'Writer orders them by what they cost you', 'Writer writes the review']],
    [['Researcher opens the sign-up page', 'Researcher lists four problems', 'Writer writes the review'], ['Researcher opens the sign-up page', 'Researcher lists four problems', 'Writer picks the two that matter', 'Writer writes the review']],
  ],
  plan: [[['Reads the task', 'Writes three scenes', 'Asks for the logo']]],
  any: [
    [['Reads the task', 'Does it', 'Writes the result'], ['Reads the task', 'Does it', 'Writes the result']],
    [['Reads the task', 'Notices that something is missing', 'Asks for it'], ['Reads the task', 'Notices that something is missing', 'Asks for it']],
  ],
}

export const ACTIVITY_ZH = {
  meeting: [
    [['读取 planning-meeting.md', '找到三个任务和一个未定的问题', '写出清单'], ['读取 planning-meeting.md', '查出“下周五”是哪一天', '写出带日期的清单']],
    [['读取聊天记录', '找到两个任务', '写出清单'], ['读取聊天记录', '把“明天”变成日期', '写出带日期的清单']],
    [['读取 opening.md', '没有找到任务', '写出两个未定的问题'], ['读取 opening.md', '没有找到任务', '写出两个未定的问题']],
  ],
  mail: [
    [['读取客户邮件', '查找订单', '写回信']],
    [['读取客户邮件', '读取退款规则', '写回信']],
  ],
  sources: [
    [['搜索网页：退货规则', '阅读 2 个页面', '写出五行'], ['搜索网页：退货规则', '阅读 3 个页面', '记下每条规则的章节', '写出带链接的五行']],
    [['搜索网页：热泵，140 平方米', '阅读 3 个页面', '写出回答'], ['搜索网页：热泵，140 平方米', '阅读 5 个页面', '比较两张价格表', '写出带链接的回答']],
    [['搜索网页：Café Linde、Café Nord、Café Anker', '阅读 1 个页面', '写出回答'], ['搜索网页：Café Linde、Café Nord、Café Anker', '阅读每家的营业时间', '写出带链接的回答']],
  ],
  notes: [
    [['读取 changes.txt', '写引言', '写日历部分', '写入 release-notes-2.4.md'], ['读取 changes.txt', '按客户能看到的内容排列改动', '写入 release-notes-2.4.md']],
    [['读取 changes.txt', '写引言', '写入 release-notes-2.4.1.md'], ['读取 changes.txt', '写入 release-notes-2.4.1.md']],
  ],
  review: [
    [['研究员打开价格页面', '研究员列出六个问题', '写作者写评审'], ['研究员打开价格页面', '研究员列出六个问题', '写作者按损失大小排序', '写作者写评审']],
    [['研究员打开注册页面', '研究员列出四个问题', '写作者写评审'], ['研究员打开注册页面', '研究员列出四个问题', '写作者选出重要的两个', '写作者写评审']],
  ],
  plan: [[['读取任务', '写三个场景', '询问标志']]],
  any: [
    [['读取任务', '执行任务', '写出结果'], ['读取任务', '执行任务', '写出结果']],
    [['读取任务', '发现缺少信息', '提出问题'], ['读取任务', '发现缺少信息', '提出问题']],
  ],
}
