import { pessoa } from '../dados.js'

export default function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="container inicio-grade">
        <div className="inicio-texto">
          <p className="inicio-titulo">{pessoa.titulo}</p>
          <h1>{pessoa.nome}</h1>
          <p className="inicio-frase">{pessoa.frase}</p>
          <div className="botoes">
            <a className="botao botao-principal" href="#projetos">
              Ver projetos
            </a>
            <a className="botao botao-secundario" href="#contato">
              Entrar em contato
            </a>
          </div>
        </div>
        <div className="inicio-foto">
          <img src={pessoa.foto} alt={pessoa.fotoAlt} />
        </div>
      </div>
    </section>
  )
}
