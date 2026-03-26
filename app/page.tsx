import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="main">
      <h1>App de Álbums</h1>
      <div className="navbar-links">
        <Link href="/albums" className="button">
          Buscar álbums
        </Link>
        <Link href="/favoritos" className="button">
          Ver favoritos
        </Link>
      </div>
    </div>
  );
}