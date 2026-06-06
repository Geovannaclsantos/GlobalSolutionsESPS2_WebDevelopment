import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/',           label: 'Início' },
  { to: '/problema',   label: 'Problema' },
  { to: '/solucao',    label: 'Solução' },
  { to: '/tecnologia', label: 'Tecnologia' },
  { to: '/dashboard',  label: 'Dashboard' },
  { to: '/impacto',    label: 'Impacto' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="mob-overlay open">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
        </div>
      )}
      <nav className="nav">
        <NavLink to="/" className="nav__logo">
          <span className="nav__logo-dot" />
          Sinal<span> Livre</span>
        </NavLink>
        <div className="nav__links">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => 'nav__link' + (isActive ? ' active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
        <button className="nav__burger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span style={{ transform: open ? 'rotate(45deg) translate(4px,4px)' : '' }} />
          <span style={{ opacity: open ? 0 : 1 }} />
          <span style={{ transform: open ? 'rotate(-45deg) translate(4px,-4px)' : '' }} />
        </button>
      </nav>
    </>
  );
}
