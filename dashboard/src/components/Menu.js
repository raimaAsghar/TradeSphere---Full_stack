import React, { useMemo, useState } from "react";

import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Menu = () => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const selectedMenu = useMemo(() => {
    const path = location.pathname;
    if (path.startsWith("/orders")) return 1;
    if (path.startsWith("/holdings")) return 2;
    if (path.startsWith("/positions")) return 3;
    if (path.startsWith("/funds")) return 4;
    if (path.startsWith("/chart") || path.startsWith("/apps")) return 6;
    return 0;
  }, [location.pathname]);

  const handleProfileClick = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} alt="TradeSphere logo" />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="funds"
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/chart"
            >
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Stock Chart
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">
            {(user?.username || "U").slice(0, 2).toUpperCase()}
          </div>
          <p className="username">{user?.username || "USER"}</p>
        </div>
        {isProfileDropdownOpen && (
          <div style={{ padding: "0.75rem", textAlign: "right" }}>
            <button className="btn btn-grey" onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;