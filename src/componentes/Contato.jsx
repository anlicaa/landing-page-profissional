import { contatos } from '../dados.js'

export default function Contato() {
  return (
    <section id="contato" className="secao contato">
      <div className="container">
        <h2>Contato</h2>
        <p className="secao-intro">
          Quer conversar sobre um estágio ou um projeto? Fale comigo.
        </p>
        <ul className="contato-lista">
          {contatos.map((c) => (
            <li key={c.id}>
              <span className="contato-nome">{c.nome}</span>
              <a href={c.href} target="_blank" rel="noopener noreferrer">
                {c.texto}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
