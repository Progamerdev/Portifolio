import { useState } from 'react'

type Operador = '+' | '-' | '×' | '÷'

function operar(a: number, b: number, op: Operador): number {
  switch (op) {
    case '+':
      return a + b
    case '-':
      return a - b
    case '×':
      return a * b
    case '÷':
      return b === 0 ? NaN : a / b
  }
}

function formatar(n: number): string {
  if (Number.isNaN(n)) return 'Erro'
  return String(parseFloat(n.toFixed(10)))
}

const teclas: string[] = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', '.', '=', '+']

export default function Calculadora() {
  const [visor, setVisor] = useState<string>('0')
  const [anterior, setAnterior] = useState<number | null>(null)
  const [operador, setOperador] = useState<Operador | null>(null)
  const [novoNumero, setNovoNumero] = useState<boolean>(true)

  function digitar(d: string) {
    if (novoNumero) {
      setVisor(d === '.' ? '0.' : d)
      setNovoNumero(false)
      return
    }
    if (d === '.' && visor.includes('.')) return
    setVisor(visor === '0' && d !== '.' ? d : visor + d)
  }

  function escolherOperador(op: Operador) {
    if (visor === 'Erro') return
    const atual = parseFloat(visor)
    if (anterior !== null && operador && !novoNumero) {
      const resultado = operar(anterior, atual, operador)
      setAnterior(resultado)
      setVisor(formatar(resultado))
    } else {
      setAnterior(atual)
    }
    setOperador(op)
    setNovoNumero(true)
  }

  function igual() {
    if (anterior === null || !operador || visor === 'Erro') return
    const resultado = operar(anterior, parseFloat(visor), operador)
    setVisor(formatar(resultado))
    setAnterior(null)
    setOperador(null)
    setNovoNumero(true)
  }

  function limpar() {
    setVisor('0')
    setAnterior(null)
    setOperador(null)
    setNovoNumero(true)
  }

  function aoClicar(t: string) {
    if (t === '=') igual()
    else if (t === '+' || t === '-' || t === '×' || t === '÷') escolherOperador(t)
    else digitar(t)
  }

  return (
    <div className="card">
      <h3>4. Calculadora Simples</h3>
      <span className="tag">React</span>
      <span className="tag">TypeScript</span>
      <p>Calculadora com as quatro operações, feita sem usar eval.</p>
      <p className="aprendizado">
        <b>O que eu aprendi nesse projeto:</b> lógica de máquina de estados (número, operador, resultado), tipos
        literais e switch no TypeScript, e por que evitar eval por segurança.
      </p>
      <div className="calc">
        <div className="calc-visor">{visor}</div>
        <div className="calc-teclas">
          <button className="limpar" onClick={limpar}>C</button>
          {teclas.map((t) => (
            <button
              key={t}
              className={t === '=' ? 'igual' : '+-×÷'.includes(t) ? 'op' : ''}
              onClick={() => aoClicar(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="acoes">
        <a className="btn-codigo" href="https://github.com/Progamerdev/Portifolio-/blob/main/src/components/Calculadora.tsx" target="_blank" rel="noreferrer">Ver código</a>
      </div>
    </div>
  )
}
