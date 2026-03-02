
import { CiDark } from "react-icons/ci";
import { CiLight } from "react-icons/ci";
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
    <div className="header">
      <div className="toogle-icon" onClick={() => setDark(!dark)}>
        {dark ? <CiDark /> : <CiLight />}
      </div>

      <nav className="nav">
        <a href="#expertise">Expertise</a>
        <a href="#about">About Us</a>
        <a href="#projects">Projects</a>
        <a href="#projects">Projects</a>
      </nav>
    </div>
  );
};

export default Header;