import { NavLink, Outlet } from 'react-router-dom';
import { contactDetails } from '../data/siteData';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Cafe Menu', to: '/menu' },
  { label: 'Catering', to: '/catering' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <NavLink to="/" className="brand-mark">
            <span className="brand-mark__icon">CC</span>
            <span>
              <strong>Carab Community Cafe</strong>
              <small>Caribbean × Arabic cooking</small>
            </span>
          </NavLink>

          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <a className="button button--small" href="mailto:cateringcarab@gmail.com?subject=Catering%20Enquiry">
            Enquire
          </a>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <h3>Carab Community Cafe</h3>
            <p>
              A calm, flavour-led cafe and catering company built from friendship,
              sisterhood and a shared love of food.
            </p>
          </div>

          <div>
            <h4>Visit</h4>
            {contactDetails.address.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <div>
            <h4>Contact</h4>
            <p>{contactDetails.email}</p>
            <p>{contactDetails.phone}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
