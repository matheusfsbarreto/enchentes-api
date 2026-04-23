require('dotenv').config()
const express = require('express')
const cors = require('cors')
const abrigosRoutes = require('./routes/abrigosRoutes')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ mensagem: 'API Enchentes rodando!' })
})

app.use('/abrigos', abrigosRoutes)

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})