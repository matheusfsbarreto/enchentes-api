const pool = require('../config/database')


const listarAbrigos = async (req, res) => {
  try {
    const { status, cidade } = req.query
    let query = 'SELECT * FROM abrigos'
    const params = []
    const filtros = []

    if (status) {
      params.push(status)
      filtros.push(`status = $${params.length}`)
    }
    if (cidade) {
      params.push(cidade)
      filtros.push(`cidade ILIKE $${params.length}`)
    }
    if (filtros.length > 0) {
      query += ' WHERE ' + filtros.join(' AND ')
    }

    query += ' ORDER BY criado_em DESC'
    const resultado = await pool.query(query, params)
    res.status(200).json(resultado.rows)
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao listar abrigos', detalhe: err.message })
  }
}


const buscarAbrigo = async (req, res) => {
  try {
    const { id } = req.params
    const resultado = await pool.query('SELECT * FROM abrigos WHERE id = $1', [id])
    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Abrigo não encontrado' })
    }
    res.status(200).json(resultado.rows[0])
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar abrigo', detalhe: err.message })
  }
}


const cadastrarAbrigo = async (req, res) => {
  try {
    const { nome, endereco, cidade, responsavel, telefone, capacidade_total, vagas_disponiveis, status } = req.body

    if (!nome || !endereco || !cidade || !capacidade_total || vagas_disponiveis === undefined) {
      return res.status(400).json({ erro: 'Campos obrigatórios: nome, endereco, cidade, capacidade_total, vagas_disponiveis' })
    }

    const resultado = await pool.query(
      `INSERT INTO abrigos (nome, endereco, cidade, responsavel, telefone, capacidade_total, vagas_disponiveis, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [nome, endereco, cidade, responsavel, telefone, capacidade_total, vagas_disponiveis, status || 'aberto']
    )
    res.status(201).json({ mensagem: 'Abrigo cadastrado com sucesso!', abrigo: resultado.rows[0] })
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao cadastrar abrigo', detalhe: err.message })
  }
}


const atualizarAbrigo = async (req, res) => {
  try {
    const { id } = req.params
    const { vagas_disponiveis, status } = req.body

    const resultado = await pool.query(
      `UPDATE abrigos SET vagas_disponiveis = $1, status = $2 WHERE id = $3 RETURNING *`,
      [vagas_disponiveis, status, id]
    )
    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Abrigo não encontrado' })
    }
    res.status(200).json({ mensagem: 'Abrigo atualizado!', abrigo: resultado.rows[0] })
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao atualizar abrigo', detalhe: err.message })
  }
}


const deletarAbrigo = async (req, res) => {
  try {
    const { id } = req.params
    const resultado = await pool.query('DELETE FROM abrigos WHERE id = $1 RETURNING *', [id])
    if (resultado.rows.length === 0) {
      return res.status(404).json({ erro: 'Abrigo não encontrado' })
    }
    res.status(200).json({ mensagem: 'Abrigo removido com sucesso!' })
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao deletar abrigo', detalhe: err.message })
  }
}

module.exports = { listarAbrigos, buscarAbrigo, cadastrarAbrigo, atualizarAbrigo, deletarAbrigo }