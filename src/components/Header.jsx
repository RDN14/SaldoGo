import { Link } from "react-router-dom";

export default function Header({ user, onLogout }) {
  return (
    <div className="bg-indigo-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">SALDOGO</h1>

      {user ? (
        <div className="flex gap-4">
          <Link to="/">Dashboard</Link>
          <Link to="/profile">Profile</Link>
          <button onClick={onLogout}>Logout</button>
        </div>
      ) : (
        <div className="flex gap-4">
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </div>
  );
}
