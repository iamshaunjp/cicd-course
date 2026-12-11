import express from 'express'
import { quotes, filterQuotes } from './quotes.js'

const app = express()

app.get('/', (_req, res) => {
  res.json({ message: "Welcome to the Dev API" })
})

app.get('/api/quotes', (req, res) => {
  const { category } = req.query

  if (category !== undefined && typeof category !== 'string') {
    res.status(400).json({ error: 'Category must be a string' })
    return
  }

  res.json(category === undefined ? quotes : filterQuotes(category))
})

app.get('/api/quotes/:id', (req, res) => {
  const quote = quotes.find(quote => quote.id === Number(req.params.id))

  if (!quote) {
    res.status(404).json({ error: 'Quote not found' })
    return
  }

  res.json(quote)
})

export default app
