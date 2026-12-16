import { useState } from 'react'

type Resultado = {
  score: number
  faixa: 'Bom' | 'Regular' | 'Baixo'
  restricoes: string
}

function simular(cpf: string): Resultado {
  const digitos = cpf.replace(/\D/g, '')
  const soma = digitos.split('').reduce((acc, d, i) => acc + parseInt(d, 10) * (i + 3), 0)
  const score = 300 + ((soma * 37) % 700)
  const faixa = score >= 700 ? 'Bom' : score >= 500 ? 'Regular' : 'Baixo'
  const restricoes = score < 500 ? '2 restrições fictícias encontradas' : 'Nenhuma restrição encontrada'
  return { score, faixa, restricoes }
}

export default function ConsultaCredito() {
  const [cpf, setCpf] = useState<string>('')
  const [resultado, setResultado] = useState<Resultado | null>(null)
  const [erro, setErro] = useState<string>('')

  function consultar() {
    if (cpf.replace(/\D/g, '').length !== 11) {
      setErro('Digite 11 números para testar.')
      setResultado(null)
      return
    }
    setErro('')
    setResultado(simular(cpf))
  }

  return (
    <div className="card">
      <h3>1. Consulta de Crédito (versão beta)</h3>
      <span className="tag">React</span>
      <span className="tag">TypeScript</span>
      <p>Protótipo de consulta de score, inspirado no sistema VerifiCar que estou desenvolvendo.</p>
      <p className="aprendizado">
        <b>O que eu aprendi nesse projeto:</b> estado com useState, tipagem de dados com TypeScript, validação de
        formulário e como exibir resultado condicional na tela.
      </p>
      <div className="aviso">
        Demonstração: os dados são fictícios e gerados na hora. Nenhuma consulta real é feita.
      </div>
      <label htmlFor="cpf">CPF (qualquer número, só para teste)</label>
      <input
        id="cpf"
        placeholder="000.000.000-00"
        maxLength={14}
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
      />
      <div className="acoes">
        <button onClick={consultar}>Consultar</button>
        <a className="btn-codigo" href="https://github.com/Progamerdev/Portifolio-/blob/main/src/components/ConsultaCredito.tsx" target="_blank" rel="noreferrer">Ver código</a>
      </div>
      <div className="resultado">
        {erro && <span className="alerta">{erro}</span>}
        {resultado && (
          <>
            <p>
              Score simulado:{' '}
              <span className={resultado.score >= 500 ? 'ok' : 'alerta'}>
                {resultado.score} ({resultado.faixa})
              </span>
            </p>
            <p>{resultado.restricoes}</p>
            <p className="nota">Resultado fictício, só para demonstração.</p>
          </>
        )}
      </div>
    </div>
  )
}
