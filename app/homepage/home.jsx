import Image from "next/image";
import Header from "../components/header";
import Footer from "../components/footer";
import Turma from "../img/terceirao.jpg";

export default function Home() {
  return (
    <>
      <Header />
      <main className="homepage-main">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Terceirão A</p>
            <h1>Bem-vindo ao nosso lugar de histórias e conquistas.</h1>
            <p>Conecte-se com nosso Terceirão, veja eventos, notícias, fotos e tudo o que faz a nossa comunidade escolar brilhar.</p>
          </div>
          <div className="hero-image">
            <Image src={Turma} alt="Imagem do Terceirão" width={900} height={520} />
          </div>
        </section>

        <section className="feature-grid">
          <article className="feature-card">
            <h2>Sobre o Terceirão</h2>
            <p>O Terceirão é uma escola de ensino médio dedicada a oferecer educação de qualidade, formando cidadãos preparados para o futuro.</p>
          </article>

          <article className="feature-card">
            <h2>Eventos e Notícias</h2>
            <p>Acompanhe os eventos, projetos e conquistas que marcam a agenda da nossa escola durante o ano letivo.</p>
          </article>

          <article className="feature-card">
            <h2>Fotos e Memórias</h2>
            <p>Veja os melhores momentos da turma em fotos que mostram amizade, celebração e muita energia escolar.</p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
