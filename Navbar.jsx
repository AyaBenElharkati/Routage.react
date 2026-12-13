import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/user/1">Utilisateur 1</Link></li>
        <li><Link to="/user/2">Utilisateur 2</Link></li>
      </ul>
    </nav>
  );
}