export default function Footer() {
  return (
    <footer className="site-footer footer-deco">
      <div className="footer-frame card-frame">
        <p>© 2024 Terceirão A. Todos os direitos reservados.</p>
        <div className="signature-badge">
          <svg className="ornament-svg small" xmlns="http://www.w3.org/2000/svg" width="120" height="20" viewBox="0 0 120 20" aria-hidden="true"><path d="M0 10 C18 0,36 20,60 10 C84 0,102 20,120 10" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.25"/></svg>
          <span>made by you</span>
        </div>
      </div>
    </footer>
  );
}