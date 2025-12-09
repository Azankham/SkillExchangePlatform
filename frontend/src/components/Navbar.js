import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            Skill Exchange
          </Link>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/" className="hover:text-blue-200">Home</Link>
                <Link to="/add-skill" className="hover:text-blue-200">Add Skill</Link>
                <Link to="/requests" className="hover:text-blue-200">Requests</Link>
                <Link to="/profile" className="hover:text-blue-200">Profile</Link>
                <span className="text-blue-200">Hello, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-200">Login</Link>
                <Link to="/signup" className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

