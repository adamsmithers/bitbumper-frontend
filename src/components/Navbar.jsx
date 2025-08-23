import React from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar(){
  const cls = ({isActive}) => isActive ? "active" : "";
  return (
    <header className="bb-nav">
      <div className="inner">
        <Link to="/" className="brand">
          <img src="/brand/logo-mark.svg" className="logo" alt="The Bit Bumper"/>
          <span className="name">The Bit Bumper</span>
        </Link>
        <nav className="links">
          <NavLink to="/" className={cls}>Home</NavLink>
          <NavLink to="/rebroadcast" className={cls}>Rebroadcast</NavLink>
          <NavLink to="/providers" className={cls}>Providers</NavLink>
        </nav>
      </div>
    </header>
  );
}
