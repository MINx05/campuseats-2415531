import { NavLink } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import useInstallPrompt from "../hooks/useInstallPrompt.js";

function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const { canInstall, install } = useInstallPrompt();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>
      <nav className="nav">
        <NavLink to="/" end>
          Vendors
        </NavLink>
        {role === "vendor" && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        {role === "student" && <NavLink to="/become-vendor">Sell food</NavLink>}
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
            </span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
        {canInstall && (
          <button type="button" className="link" onClick={install}>
            Install app
          </button>
        )}
      </nav>
    </header>
  );
}

export default Header;
