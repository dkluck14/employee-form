import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#1f3c88",
        padding: "15px 25px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <h2 style={{ color: "white", margin: 0 }}>Employee Management</h2>

      <div>
        <Link to="/" style={{ color: "white", marginRight: "15px", textDecoration: "none" }}>
          Home
        </Link>
        <Link to="/add" style={{ color: "white", marginRight: "15px", textDecoration: "none" }}>
          Add Employee
        </Link>
        <Link to="/employees" style={{ color: "white", marginRight: "15px", textDecoration: "none" }}>
          Employee List
        </Link>
        <Link to="/about" style={{ color: "white", textDecoration: "none" }}>
          About
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;