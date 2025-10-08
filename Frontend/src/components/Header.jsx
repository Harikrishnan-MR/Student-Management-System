import Navbar from "./Navbar";

// Header now reuses the existing Navbar component so we don't duplicate navigation UI.
const Header = () => {
  return (
    <header>
      <Navbar />
    </header>
  );
};

export default Header;
