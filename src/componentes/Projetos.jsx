import { projetos } from '../dados.js'
import CardProjeto from './CardProjeto.jsx'

export default function Projetos() {
  return (
    <section id="projetos" className="secao secao-verde">
      <div className="container">
        <h2>Projetos</h2>
        <p className="secao-intro">
          Trabalhos que desenvolvi durante o curso. O código de cada um está no GitHub.
        </p>
        <div className="projetos-grade">
          {projetos.map((p) => (
            <CardProjeto key={p.id} projeto={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
