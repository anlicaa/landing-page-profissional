export default function CardProjeto({ projeto }) {
  return (
    <article className="card-projeto">
      <img src={projeto.imagem} alt={projeto.imagemAlt} loading="lazy" />
      <div className="card-corpo">
        <h3>{projeto.nome}</h3>
        <p>{projeto.descricao}</p>
        <ul className="etiquetas">
          {projeto.tecnologias.map((t, i) => (
            <li key={`${projeto.id}-${i}`}>{t}</li>
          ))}
        </ul>
        <div className="card-links">
          <a href={projeto.codigo} target="_blank" rel="noopener noreferrer">
            Ver código no GitHub
          </a>
          {projeto.online && (
            <a href={projeto.online} target="_blank" rel="noopener noreferrer">
              Ver versão online
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
