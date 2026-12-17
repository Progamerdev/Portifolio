import { useEffect, useRef, useState, ReactNode } from 'react'
import ConsultaCredito from './components/ConsultaCredito'
import SimuladorFinanciamento from './components/SimuladorFinanciamento'
import JurosCompostos from './components/JurosCompostos'
import Calculadora from './components/Calculadora'

/* Mostra o elemento com animação quando ele entra na tela */
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visivel, setVisivel] = useState<boolean>(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisivel(true)
          obs.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${visivel ? 'visivel' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* Cada letra cai do alto, uma depois da outra */
function LetrasCaindo({ texto }: { texto: string }) {
  return (
    <span className="letras" aria-label={texto}>
      {texto.split('').map((letra, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="letra"
          style={{ animationDelay: `${i * 70}ms` }}
        >
          {letra === ' ' ? '\u00A0' : letra}
        </span>
      ))}
    </span>
  )
}

/* Texto que se escreve sozinho, trocando de frase */
function Digitando({ frases }: { frases: string[] }) {
  const [indice, setIndice] = useState<number>(0)
  const [texto, setTexto] = useState<string>('')
  const [apagando, setApagando] = useState<boolean>(false)

  useEffect(() => {
    const frase = frases[indice]
    let tempo = apagando ? 35 : 75

    if (!apagando && texto === frase) tempo = 1600
    if (apagando && texto === '') tempo = 400

    const id = setTimeout(() => {
      if (!apagando && texto === frase) {
        setApagando(true)
      } else if (apagando && texto === '') {
        setApagando(false)
        setIndice((indice + 1) % frases.length)
      } else {
        setTexto(
          apagando ? frase.slice(0, texto.length - 1) : frase.slice(0, texto.length + 1)
        )
      }
    }, tempo)

    return () => clearTimeout(id)
  }, [texto, apagando, indice, frases])

  return (
    <span className="digitando">
      {texto}
      <span className="cursor">|</span>
    </span>
  )
}

export default function App() {
  const [progresso, setProgresso] = useState<number>(0)
  const [rolou, setRolou] = useState<boolean>(false)
  const brilho = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function aoRolar() {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgresso(total > 0 ? (window.scrollY / total) * 100 : 0)
      setRolou(window.scrollY > 40)
    }
    function aoMover(e: MouseEvent) {
      if (brilho.current) {
        brilho.current.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`
      }
    }
    window.addEventListener('scroll', aoRolar)
    window.addEventListener('mousemove', aoMover)
    aoRolar()
    return () => {
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('mousemove', aoMover)
    }
  }, [])

  return (
    <>
      <div className="fundo-grade" />
      <div className="orbe orbe1" />
      <div className="orbe orbe2" />
      <div className="brilho-mouse" ref={brilho} />
      <div className="barra-progresso" style={{ width: `${progresso}%` }} />

      <nav className={`menu ${rolou ? 'menu-solido' : ''}`}>
        <span className="logo">&lt;LG /&gt;</span>
        <div>
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#stack">Stack</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>

      <header className="hero">
        <p className="hero-etiqueta">// olá, eu sou</p>
        <h1>
          <LetrasCaindo texto="Lucas Guimarães" />
        </h1>
        <p className="hero-sub">
          <Digitando
            frases={[
              'Estudante de Análise e Desenvolvimento de Sistemas',
              'Front-end com React e TypeScript',
              'Construindo o VerifiCar',
              'Aberto a oportunidades',
            ]}
          />
        </p>
        <div className="hero-botoes">
          <a className="btn btn-principal" href="#projetos">Ver projetos</a>
          <a className="btn" href="https://www.linkedin.com/in/SEU-PERFIL" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn" href="https://github.com/SEU-USUARIO" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <div className="rolar">
          <span>role para baixo</span>
          <div className="seta" />
        </div>
      </header>

      <main>
        <section id="sobre">
          <Reveal>
            <h2><span className="num">01</span> Sobre mim</h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="card vidro sobre">
              <img
                className="foto"
                src="IMG_0675.jpeg"
                alt="Foto de Lucas Guimarães"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
              <p>
                Sou estudante de ADS e gosto de transformar ideias em sistemas que funcionam. Estou
                construindo projetos práticos na área de consultas de crédito e veicular, e este
                portfólio foi feito com React e TypeScript. Procuro minha primeira oportunidade na
                área de tecnologia.
              </p>
            </div>
          </Reveal>
        </section>

        <section id="trajetoria">
          <Reveal>
            <h2><span className="num">02</span> Trajetória</h2>
          </Reveal>
          <div className="linha-tempo">
            {[
              { quando: 'Out 2025', titulo: 'Início na programação', texto: 'Comecei a estudar e a construir projetos na prática.' },
              { quando: 'Em andamento', titulo: 'VerifiCar', texto: 'Plataforma de consulta veicular para consultorias, com login, créditos e PDF.' },
              { quando: '2027', titulo: 'Início em ADS na Estácio', texto: 'Começo da graduação em Análise e Desenvolvimento de Sistemas.' },
              { quando: '2028 (previsão)', titulo: 'Formatura em ADS', texto: 'Conclusão do curso, com experiência prática acumulada.' },
            ].map((item, i) => (
              <Reveal key={item.titulo} delay={i * 120}>
                <div className="marco">
                  <span className="ponto" />
                  <span className="quando">{item.quando}</span>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="stack">
          <Reveal>
            <h2><span className="num">03</span> Stack</h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="chips">
              {['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'Vite', 'Git e GitHub'].map(
                (t, i) => (
                  <span key={t} className="chip" style={{ animationDelay: `${i * 120}ms` }}>
                    {t}
                  </span>
                )
              )}
            </div>
          </Reveal>
        </section>

        <section id="projetos">
          <Reveal>
            <h2><span className="num">04</span> Projetos</h2>
          </Reveal>
          <Reveal delay={100}><ConsultaCredito /></Reveal>
          <Reveal delay={100}><SimuladorFinanciamento /></Reveal>
          <Reveal delay={100}><JurosCompostos /></Reveal>
          <Reveal delay={100}><Calculadora /></Reveal>

          <Reveal delay={100}>
            <div className="card vidro em-breve">
              <span className="selo">em desenvolvimento</span>
              <h3>VerifiCar</h3>
              <p>
                Plataforma de consulta veicular para consultorias, com login de cliente, consulta por
                placa, créditos e geração de PDF. Ainda em fase de testes.
              </p>
            </div>
          </Reveal>
        </section>
        <section id="contato">
          <Reveal>
            <h2><span className="num">05</span> Contato</h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="card vidro contato">
              <p>Vamos conversar? Me chame por e-mail ou pelas redes.</p>
              <a className="btn btn-principal" href="mailto:LucaGuimaraePF@gmail.com">
                LucaGuimaraePF@gmail.com
              </a>
              <div className="contato-links">
                <a className="btn" href="https://wa.me/5532991358702" target="_blank" rel="noreferrer">WhatsApp</a>
                <a className="btn" href="tel:+5532991358702">(32) 99135-8702</a>
                <a className="btn" href="https://www.linkedin.com/in/SEU-PERFIL" target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn" href="https://github.com/SEU-USUARIO" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer>© 2026 Lucas Guimarães. Feito com React e TypeScript.</footer>
    </>
  )
}
