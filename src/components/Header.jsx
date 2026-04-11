import { CiDark, CiLight } from "react-icons/ci";
import { useState, useEffect } from "react";

const Header = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [dark]);

  return (
    <header className="header">
      <div className="toggle-icon" onClick={() => setDark(!dark)}>
        {dark ? <CiLight size={25} /> : <CiDark size={25} />}
      </div>

      <nav className="nav">
        <a href="/">Home</a>
        <a href="#experience">Expertise</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
      </nav>
    </header>
  );
};

export default Header;