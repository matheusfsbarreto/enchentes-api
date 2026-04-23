const express = require('express')
const router = express.Router()
const {
  listarAbrigos,
  buscarAbrigo,
  cadastrarAbrigo,
  atualizarAbrigo,
  deletarAbrigo
} = require('../controllers/abrigosController')

router.get('/',      listarAbrigos)
router.get('/:id',   buscarAbrigo)
router.post('/',     cadastrarAbrigo)
router.put('/:id',   atualizarAbrigo)
router.delete('/:id',deletarAbrigo)

module.exports = router