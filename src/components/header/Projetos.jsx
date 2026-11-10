import { useState } from "react";

export default function Projetos() {
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);

  const projetos = [
    {
      id: 1,
      nome: "Sistema de Chamados",
      tecnologia: "Node.js, Express e Handlebars",
      descricao:
        "Sistema acadêmico para organizar e gerenciar solicitações de suporte técnico."
    },
    {
      id: 2,
      nome: "Normalização de Banco de Dados",
      tecnologia: "Banco de Dados II",
      descricao:
        "Projeto acadêmico aplicando as formas normais 1FN, 2FN e 3FN."
    },
    {
      id: 3,
      nome: "Portfólio Pessoal",
      tecnologia: "React, Vite e CSS",
      descricao:
        "Projeto desenvolvido para apresentar minhas habilidades e conhecimentos."
    }
  ];

  return (
    <section id="projetos" className="projetos">
      <h2>Meus Projetos</h2>

      <p>Conheça alguns projetos desenvolvidos durante minha formação.</p>

      <div className="projetos-lista">
        {projetos.map((projeto) => (
          <div className="projeto-card" key={projeto.id}>
            <h3>{projeto.nome}</h3>
            <p>{projeto.tecnologia}</p>

            <button
              onClick={() =>
                setProjetoSelecionado(
                  projetoSelecionado === projeto.id ? null : projeto.id
                )
              }
            >
              {projetoSelecionado === projeto.id
                ? "Ocultar detalhes"
                : "Ver detalhes"}
            </button>

            {projetoSelecionado === projeto.id && (
              <p>{projeto.descricao}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}