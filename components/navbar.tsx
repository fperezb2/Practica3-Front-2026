'use client';

import { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <button className="hamburgesa" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {open && (
        <div className="nav-links">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/albums" onClick={() => setOpen(false)}>Buscar álbumes</Link>
          <Link href="/favoritos" onClick={() => setOpen(false)}>Favoritos</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;