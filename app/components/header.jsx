import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="brand brand-ornament">
        <svg className="ornament-svg" xmlns="http://www.w3.org/2000/svg" width="140" height="28" viewBox="0 0 140 28" aria-hidden="true"><path d="M0 14 C22 0,44 28,70 14 C96 0,118 28,140 14" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.35"/></svg>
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
