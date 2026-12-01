import { habilidades } from '../dados.js'

export default function Habilidades() {
  return (
    <section id="habilidades" className="secao">
      <div className="container">
        <h2>Habilidades</h2>
        <div className="habilidades-grade">
          {habilidades.map((g) => (
            <div key={g.id} className="habilidade-grupo">
              <h3>{g.grupo}</h3>
              <ul className="etiquetas">
                {g.itens.map((item, i) => (
                  <li key={`${g.id}-${i}`}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
