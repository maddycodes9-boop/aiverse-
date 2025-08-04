import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.scss";
import axios from "axios";

const Register = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
  });
  const [err, setErr] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErr(null);
  };

  const handleClick = async (e) => {
    e.preventDefault();
    setErr(null);

    try {
      const apiUrl = `${process.env.REACT_APP_API_BASE_URL}/auth/register`;
      console.log("Registering via:", apiUrl);
      await axios.post(apiUrl, inputs);
      navigate("/login");
    } catch (error) {
      if (error.response && error.response.data) {
        setErr("Error during Signup");
      } else if (error.message) {
        setErr("Network Error: " + error.message + ". Please try again.");
      } else {
        setErr("An unexpected error occurred during registration. Please try again.");
      }
    }
  };


  return (
    <div className="register">
      <div className="card">
        <div className="left">
          <h1>Hola!</h1>
          <p>
            Join our vibrant Community and share your creativity with the world.
          </p>
          <span>Do you have an account?</span>
          <Link to="/login">
            <button>Login</button>
          </Link>
        </div>
        <div className="right">
          <h1>Register</h1>
          <form>
            <input
              type="text"
              placeholder="Username"
              name="username"
              onChange={handleChange}
              value={inputs.username}
            />
            <input
              type="email"
              placeholder="Email"
              name="email"
              onChange={handleChange}
              value={inputs.email}
            />
            <input
              type="password"
              placeholder="Password"
              name="password"
              onChange={handleChange}
              value={inputs.password}
            />
            <input
              type="text"
              placeholder="Name"
              name="name"
              onChange={handleChange}
              value={inputs.name}
            />
            {err && <span className="error-message">{err}</span>}
            <button onClick={handleClick}>Register</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;