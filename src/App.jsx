import Header from "./components/header/header";
import Footer from "./components/header/footer";
import SobreMim from "./components/header/SobreMim";
import Habilidades from "./components/header/Habilidades";
import Projetos from "./components/header/Projetos";
import Contato from "./components/header/Contato";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main>
        {/* Apresentação inicial */}
        <section id="inicio">
          <div className="inicio-conteudo">

            <div className="inicio-texto">
              <span className="apresentacao">
                BEM-VINDO AO MEU PORTFÓLIO
              </span>

              <h1>Olá, meu nome é Thayná!</h1>

              <h2>Estudante de Sistemas de Informação</h2>

              <p>
                Sou apaixonada por tecnologia e estou sempre buscando
                aprender e desenvolver novas habilidades.
                Aqui você pode conhecer um pouco sobre mim,
                meus conhecimentos e os projetos que desenvolvi.
              </p>

              <a href="#projetos" className="botao-projetos">
                Conheça meus projetos
              </a>
            </div>

            <div className="inicio-foto">
              <img
                src="/perfil_portfolio.png"
                alt="Foto de perfil de Thayná"
              />
            </div>

          </div>
        </section>

        {/* Sobre mim */}
        <SobreMim />

        {/* Habilidades */}
        <Habilidades />

        {/* Projetos */}
        <Projetos />

        {/* Contato */}
        <Contato />

      </main>

      <Footer />
    </>
  );
}

export default App;