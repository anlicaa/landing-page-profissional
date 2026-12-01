import { pessoa } from '../dados.js'

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <p>
          {pessoa.nome}, {pessoa.cidade}, {pessoa.ano}
        </p>
      </div>
    </footer>
  )
}
