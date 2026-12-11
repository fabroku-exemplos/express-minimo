// API mínima em Express para o Fabroku.
import express from 'express'

const app = express()
const porta = process.env.PORT || 5000 // o Fabroku define a porta

app.get('/', (req, res) => {
  res.json({ mensagem: 'Olá, Fabroku 👋', node: process.version })
})

app.get('/saude', (req, res) => res.json({ ok: true }))

app.listen(porta, () => console.log(`ouvindo na porta ${porta}`))
