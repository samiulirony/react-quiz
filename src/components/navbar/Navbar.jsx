import logo from "../../assets/images/logo-web.png";
import classes from "../../styles/Navbar.module.css";
import Account from "./Account";

function Navbar() {
  return (
    <>
      <nav className={classes.nav}>
        <ul>
          <li>
            <a href="index.html" className={classes.brand}>
              <img src={logo} alt="Learn with SAMIUL" />
              <h3>Learn with SAMIUL</h3>
            </a>
          </li>
        </ul>

        <Account />
      </nav>
    </>
  );
}

export default Navbar;
