import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>MyLogo</div>
      <div>
        <Link to="/" style={styles.link}>
          Home
        </Link>
        <Link to="/work" style={styles.link}>
          Work
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    background: "#111",
    color: "#fff",
  },
  logo: {
    fontWeight: "bold",
    fontSize: "20px",
  },
  link: {
    marginLeft: "20px",
    color: "#fff",
    textDecoration: "none",
  },
};

export default Navbar;
