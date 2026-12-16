import { useState } from 'react'

const brl = (n: number): string => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

type Calculo = { investido: number; final: number }

export default function JurosCompostos() {
  const [inicial, setInicial] = useState<number>(1000)
  const [aporte, setAporte] = useState<number>(200)
  const [taxa, setTaxa] = useState<number>(1)
  const [periodo, setPeriodo] = useState<number>(24)
  const [calculo, setCalculo] = useState<Calculo | null>(null)
  const [erro, setErro] = useState<string>('')

  function calcular() {
    const t = taxa / 100
    if (Number.isNaN(t) || !(periodo > 0)) {
      setErro('Confira os valores.')
      setCalculo(null)
      return
    }
    let saldo = inicial
    for (let m = 0; m < periodo; m++) {
      saldo = saldo * (1 + t) + aporte
    }
    setErro('')
    setCalculo({ investido: inicial + aporte * periodo, final: saldo })
  }

  return (
    <div className="card">
      <h3>3. Calculadora de Juros Compostos</h3>
      <span className="tag">React</span>
      <span className="tag">TypeScript</span>
      <p>Mostra quanto um valor rende com aportes mensais ao longo do tempo.</p>
      <p className="aprendizado">
        <b>O que eu aprendi nesse projeto:</b> juros compostos com aportes mensais, uso de laços (for) para simular
        meses, separação entre dado digitado e resultado calculado.
      </p>
      <label htmlFor="inicial">Valor inicial (R$)</label>
      <input id="inicial" type="number" value={inicial} onChange={(e) => setInicial(Number(e.target.value))} />
      <label htmlFor="aporte">Aporte mensal (R$)</label>
      <input id="aporte" type="number" value={aporte} onChange={(e) => setAporte(Number(e.target.value))} />
      <label htmlFor="taxa">Taxa ao mês (%)</label>
      <input id="taxa" type="number" step="0.01" value={taxa} onChange={(e) => setTaxa(Number(e.target.value))} />
      <label htmlFor="periodo">Período (meses)</label>
      <input id="periodo" type="number" value={periodo} onChange={(e) => setPeriodo(Number(e.target.value))} />
      <div className="acoes">
        <button onClick={calcular}>Calcular</button>
        <a className="btn-codigo" href="https://github.com/Progamerdev/Portifolio-/blob/main/src/components/JurosCompostos.tsx" target="_blank" rel="noreferrer">Ver código</a>
      </div>
      <div className="resultado">
        {erro && <span className="alerta">{erro}</span>}
        {calculo && (
          <>
            <p>Total investido: <b>{brl(calculo.investido)}</b></p>
            <p>Valor final: <b>{brl(calculo.final)}</b></p>
            <p>Rendimento: <b>{brl(calculo.final - calculo.investido)}</b></p>
          </>
        )}
      </div>
    </div>
  )
}
