import { useState } from 'react'

const brl = (n: number): string => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

type Calculo = { financiado: number; parcela: number; total: number }

export default function SimuladorFinanciamento() {
  const [valor, setValor] = useState<number>(50000)
  const [entrada, setEntrada] = useState<number>(10000)
  const [juros, setJuros] = useState<number>(1.8)
  const [meses, setMeses] = useState<number>(48)
  const [calculo, setCalculo] = useState<Calculo | null>(null)
  const [erro, setErro] = useState<string>('')

  function calcular() {
    const pv = valor - entrada
    const i = juros / 100
    if (!(pv > 0) || !(meses > 0) || Number.isNaN(i)) {
      setErro('Confira os valores.')
      setCalculo(null)
      return
    }
    const parcela = i === 0 ? pv / meses : (pv * i) / (1 - Math.pow(1 + i, -meses))
    setErro('')
    setCalculo({ financiado: pv, parcela, total: parcela * meses + entrada })
  }

  return (
    <div className="card">
      <h3>2. Simulador de Financiamento</h3>
      <span className="tag">React</span>
      <span className="tag">TypeScript</span>
      <p>Calcula a parcela de um financiamento pela tabela Price.</p>
      <p className="aprendizado">
        <b>O que eu aprendi nesse proje:</b> matemática financeira aplicada (tabela Price), formulários controlados
        em React, formatação de moeda com toLocaleString e tratamento de valores inválidos.
      </p>
      <label htmlFor="valor">Valor do veículo (R$)</label>
      <input id="valor" type="number" value={valor} onChange={(e) => setValor(Number(e.target.value))} />
      <label htmlFor="entrada">Entrada (R$)</label>
      <input id="entrada" type="number" value={entrada} onChange={(e) => setEntrada(Number(e.target.value))} />
      <label htmlFor="juros">Juros ao mês (%)</label>
      <input id="juros" type="number" step="0.01" value={juros} onChange={(e) => setJuros(Number(e.target.value))} />
      <label htmlFor="meses">Prazo (meses)</label>
      <input id="meses" type="number" value={meses} onChange={(e) => setMeses(Number(e.target.value))} />
      <div className="acoes">
        <button onClick={calcular}>Calcular parcela</button>
        <a className="btn-codigo" href="https://github.com/Progamerdev/Portifolio-/blob/main/src/components/SimuladorFinanciamento.tsx" target="_blank" rel="noreferrer">Ver código</a>
      </div>
      <div className="resultado">
        {erro && <span className="alerta">{erro}</span>}
        {calculo && (
          <>
            <p>Valor financiado: <b>{brl(calculo.financiado)}</b></p>
            <p>Parcela: <b>{brl(calculo.parcela)}</b></p>
            <p>Total pago (com entrada): <b>{brl(calculo.total)}</b></p>
          </>
        )}
      </div>
    </div>
  )
}
