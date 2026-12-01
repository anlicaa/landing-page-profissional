import { pessoa } from '../dados.js'

export default function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container sobre-grade">
        <h2>Sobre mim</h2>
        <div className="sobre-texto">
          {pessoa.sobre.map((paragrafo, i) => (
            <p key={i}>{paragrafo}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
