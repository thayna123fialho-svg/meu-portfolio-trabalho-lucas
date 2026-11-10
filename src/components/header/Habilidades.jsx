export default function Habilidades() {
  const habilidades = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Vite",
    "Python",
    "Node.js",
    "SQL",
    "Git e GitHub"
  ];

  return (
    <section id="habilidades" className="habilidades">
      <h2>Minhas Habilidades</h2>

      <p>
        Tecnologias e ferramentas que conheço ou estou aprendendo
        durante minha formação em Sistemas de Informação.
      </p>

      <div className="habilidades-lista">
        {habilidades.map((habilidade) => (
          <div className="habilidade-card" key={habilidade}>
            {habilidade}
          </div>
        ))}
      </div>
    </section>
  );
}