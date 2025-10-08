// server.ts
import { Elysia } from 'elysia'
import { bearer } from '@elysiajs/bearer'
import { treaty } from '@elysiajs/eden'

const app = new Elysia()
  .use(bearer())
  .get('/test', () => 'Hi Elysia')
  .listen(3000)

export type App = typeof app

const client = treaty<App>('localhost:3000')

const { data } = await client.test.get()

console.log(data)
