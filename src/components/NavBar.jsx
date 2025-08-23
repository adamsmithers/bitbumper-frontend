import { NavLink, Link } from "react-router-dom";

export default function NavBar(){
  const linkBase = "px-3 py-1 rounded-md text-sm transition";
  const link = ({isActive}) =>
    `${linkBase} ${isActive ? "text-white font-semibold" : "text-gray-300 hover:text-white"}`;

  return (
    <header className="bb-header">
      <div className="bb-container inner">
        <Link to="/" className="brand">
          <img src="/brand/logo-mark.svg" alt="The Bit Bumper" />
          <span className="name">The Bit Bumper</span>
        </Link>
        <nav>
          <NavLink to="/" className={link} end>Home</NavLink>
          <NavLink to="/rebroadcast" className={link}>Rebroadcast</NavLink>
          <NavLink to="/providers" className={link}>Providers</NavLink>
        </nav>
      </div>
    </header>
  );
}
