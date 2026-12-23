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
