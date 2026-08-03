import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <Link href="/"><span>Terceirão A</span></Link>
      </div>
      <nav className="site-nav">
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/sobre">Sobre</Link></li>
          <li><Link href="/fotos">Fotos</Link></li>
        </ul>
      </nav>
    </header>
  );
}
