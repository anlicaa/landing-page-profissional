import { trajetoria } from '../dados.js'

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <div className="container">
        <h2>Trajetória</h2>
        <ol className="linha-tempo">
          {trajetoria.map((t) => (
            <li key={t.id}>
              <h3>{t.marco}</h3>
              <p>{t.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
