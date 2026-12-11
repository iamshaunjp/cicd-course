export type Quote = {
  id: number
  text: string
  category: string
}

export const quotes: Quote[] = [
  { id: 1, text: 'Make it work, then maketh it better!!!!!', category: 'coding' },
  { id: 2, text: 'Read the error before rewriting the code.', category: 'debugging' },
  { id: 3, text: 'Small steps are still progress.', category: 'motivation' },
  { id: 4, text: 'Write code for the next person!! who reads it.', category: 'coding' },
  { id: 5, text: 'A good question is half a solution!!!', category: 'debugging' }
]

export function filterQuotes(category: string): Quote[] {
  return quotes.filter(quote => quote.category === category)
}
