import "./navbar.scss";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { DarkModeContext } from "../../context/darkModeContext";
import { AuthContext } from "../../context/authContext";

const Navbar = () => {
  const { toggle, darkMode } = useContext(DarkModeContext);
  const { currentUser } = useContext(AuthContext);

  return (
    <div className="navbar">
      <div className="left">
        <Link to="/" className="logo">
          <span>AI <strong>VERSE</strong></span>
        </Link>
      </div>
      <div className="center">
        <input className="search-input" type="text" placeholder="Search posts, users..." />
      </div>
      <div className="right">
        <button className="theme-toggle" onClick={toggle}>
          {darkMode ? <WbSunnyOutlinedIcon /> : <DarkModeOutlinedIcon />}
        </button>
        <Link to={`/profile/${currentUser.id}`} className="user">
          <img src={currentUser.profilePic} alt="profile" />
        </Link>
      </div>
    </div>
  );
};

export default Navbar;