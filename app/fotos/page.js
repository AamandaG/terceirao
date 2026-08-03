import Image from "next/image";
import Header from "../components/header";
import Footer from "../components/footer";
import Turma from "../img/terceirao.jpg";

export default function Fotos() {
  return (
    <>
      <Header />
      <main className="homepage-main">
        <section className="gallery-header">
          <h1>Galeria do Terceirão</h1>
          <p>Veja alguns momentos especiais da nossa turma, entre eventos, estudos e comemorações. Aqui está o nosso orgulho em imagens.</p>
        </section>

        <section className="gallery-grid">
          <article className="gallery-card">
            <Image src={Turma} alt="Turma do Terceirão" width={1200} height={720} />
            <div className="gallery-card-copy">
              <h2>Turma unida</h2>
              <p>Um registro da nossa turma em um momento de celebração e companheirismo.</p>
            </div>
          </article>

          <article className="gallery-card-placeholder">
            <h2>Mais fotos em breve</h2>
            <p>Adicione aqui outras imagens de eventos, aulas especiais e atividades da nossa escola.</p>
          </article>

          <article className="gallery-card-placeholder">
            <h2>Pronto para brilhar</h2>
            <p>Este espaço pode ser usado para fotos de apresentações, viagens ou projetos da turma.</p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
