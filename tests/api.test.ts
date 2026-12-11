import { describe, expect, it } from 'vitest'
import request from 'supertest'
import app from '../src/app.js'

describe('Quotes API', () => {
  it('returns a list of quotes', async () => {
    const response = await request(app).get('/api/quotes')

    expect(response.status).toBe(200)
    expect(response.body).toHaveLength(5)
  })

  it('returns a quote by ID', async () => {
    const response = await request(app).get('/api/quotes/1')

    expect(response.status).toBe(200)
    expect(response.body).toMatchObject({ id: 1, category: 'coding' })
  })

  it('returns 404 for a missing quote', async () => {
    const response = await request(app).get('/api/quotes/999')

    expect(response.status).toBe(404)
    expect(response.body).toEqual({ error: 'Quote not found' })
  })
  
})
