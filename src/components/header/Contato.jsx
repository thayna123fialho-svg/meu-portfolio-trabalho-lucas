export default function Contato() {
  return (
    <section id="contato" className="contato">
      <h2>Entre em contato</h2>

      <p>
        Gostou do meu portfólio ou quer conhecer mais sobre meus projetos?
        Entre em contato comigo.
      </p>

      <div className="contato-links">
        <a href="mailto:seuemail@gmail.com">
          Enviar e-mail
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}