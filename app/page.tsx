
import Image from "next/image";
import css from "globals.css";


export default function Home() {
  return (
    <main>
      <div>
        <nav className="nav">
          <ul>
            <li><a href="/">Sobre</a></li>
            <li><a href="/contato">Contato</a></li>
          </ul>
        </nav>
      </div>

      <div>
        <h1>Kauã Dias</h1>
        <br />
        <p className="descricao">Olá, meu nome é Kauã Dias e sou um estudante de desenvolvimento de software. Estou animado para aprender e crescer nessa área!</p>
        <br />
        <Image
          src="/foto.png"
          alt="foto"
          width={200}
          height={200}
          className="foto"
        />
      </div>
    </main>
  );
}
