import Image from "next/image";
import css from "globals.css";
import Link from "next/link";


export default function Home() {
  return (
    <main>
        <div>
        <nav className="nav">
          <ul>
            <li><Link href="/">Sobre</Link></li>
            <li><Link href="/contato">Contato</Link></li>
          </ul>
        </nav>
      </div>

      <div>
        <h1>Contato</h1>

        <p className="descricao">Você pode entrar em contato comigo através dos meios:</p>
        <br/>
        <p className="infos">Email: kauaadias2008@gmail.com</p>
        <p className="infos">(15) 99665-6570</p>
      </div>
    </main>

  );
}