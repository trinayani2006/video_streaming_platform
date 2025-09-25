import { Link } from "react-router-dom";

export default function Navbar({ isLoggedIn }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "15px 50px", backgroundColor: "#141414", color: "#fff" }}>
      <div style={{ fontWeight: "bold", fontSize: "1.5rem" }}>StreamingHub</div>
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/about" style={{ color: "#fff", textDecoration: "none" }}>About</Link>
        {!isLoggedIn && (
          <>
            <Link to="/signup" style={{ color: "#fff", textDecoration: "none" }}>Sign Up</Link>
            <Link to="/signin" style={{ color: "#fff", textDecoration: "none" }}>Sign In</Link>
          </>
        )}
      </div>
    </nav>
  );
}
