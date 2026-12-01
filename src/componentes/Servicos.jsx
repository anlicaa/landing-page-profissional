import { servicos } from '../dados.js'

export default function Servicos() {
  return (
    <section id="servicos" className="secao secao-verde">
      <div className="container">
        <h2>Serviços</h2>
        <p className="secao-intro">O que posso fazer por você ou pela sua empresa.</p>
        <ul className="servicos-lista">
          {servicos.map((s) => (
            <li key={s.id} className="servico">
              <h3>{s.nome}</h3>
              <p>{s.descricao}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
