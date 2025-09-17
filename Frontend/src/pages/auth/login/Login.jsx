import React, { useEffect } from "react";
import "./login.scss";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../../api/axiosInstance"
import { FcGoogle } from "react-icons/fc";
import { useState } from "react";
import { FaApple, FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { storeAccessToken, storeAuth } from "../../../api/requestHandler";
import { Paths } from "../../../utilities/path";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../../redux/slices/authSlice";


const Login = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {register, handleSubmit, formState: {errors}, reset, watch} = useForm({mode: 'onChange'});
  
  const navigate = useNavigate();
  const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  
  const handleLogin = async (values) => {
  try {
    const response = await axiosInstance.post("auth/login", values);
    const { access_token, user } = response.data;

    // Save to local/session storage (your existing logic)
    storeAccessToken("USER_TOKEN", access_token);
    storeAuth(user);

    // 👇 NEW: update Redux state so components can access it
    dispatch(setCredentials({ user, token: access_token }));

    toast.success("Login successful!");
    navigate(`${Paths.LANDING_ROUTE}`);

    if (rememberMe) {
      sessionStorage.setItem("REMEMBER_KEY", rememberMe);
      sessionStorage.setItem("REM_KEY", values?.password);
    } else {
      sessionStorage.removeItem("REMEMBER_KEY");
      sessionStorage.removeItem("REM_KEY");
    }
  } catch (err) {
    const { msg } = err.response.data;
    if (msg) {
      toast.error(msg);
    }
  } finally {
    reset();
  }
};

  const rememberPassword = () => {
    return sessionStorage.getItem("REMEMBER_KEY") ? sessionStorage.getItem("REM_KEY") : null;
  }

  return (
    <div className="login">
      <div className="container">
        <div className="row">
          <div className="text-center col-md-6 login-left">
            <img src="/robot-logo.png" className="img-fluid" />
            <div>
              <p>
                We�re glad you�re back! Log in to your account to pick up where
                you left off
              </p>
            </div>
          </div>
          <div className="col-md-6 login-right">
            <div className="wrapper" style={{ position: "relative" }}>
              <h2>Log In</h2>
              <div className="d-flex justify-content-center my-2">
                <a
                  href="http://localhost:5000/auth/google"
                  className="w-100 btn btn-light google-apple-btn d-flex align-items-center justify-content-center"
                >
                  <FcGoogle className="icon me-2" />
                  Continue with Google
                </a>
              </div>

              <div className="d-flex justify-content-center my-2">
                <a
                  href="http://localhost:5000/auth/apple"
                  className="w-100 btn btn-light google-apple-btn d-flex align-items-center justify-content-center"
                >
                  <FaApple className="icon me-2" />
                  Continue with Apple
                </a>
              </div>

              <div className="d-flex align-items-center my-3">
                <div className="flex-grow-1 border-bottom"></div>
                <span className="mx-2 text-light">or</span>
                <div className="flex-grow-1 border-bottom"></div>
              </div>

              <form className="" onSubmit={handleSubmit(handleLogin)}>
                <dt className="label text-light">Enter Email</dt>
                <dd className="login-input">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                    {...register("email", {
                      required: "Email Address is required",
                      pattern: {
                        value: emailReg,
                        message: "Invalid email format",
                      },
                    })}
                  />
                </dd>
                <dt className="label text-light">Enter Password</dt>
                <dd className="login-input password-input">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={rememberPassword()}
                    onChange={(e) => setPassword(e.target.value)}
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="password-toggle-icon eye-icon"
                    style={{
                      position: "absolute",
                      right: "15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#888",
                    }}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </dd>
                <dd className="text-danger error-msg">
                  {errors.password && <span>{errors.password?.message}</span>}
                </dd>
                <div className="remember-forgot">
                  <div className="remember-box">
                    <input className="" type="checkbox" checked={sessionStorage.getItem('REMEMBER_KEY')} onChange={()=>setRememberMe(!rememberMe)} />
                    <span>Remember my password</span>
                  </div>
                  <Link className="link" to={"/auth/forgot-password"}>
                    Forgot password?
                  </Link>
                </div>
                <button
                  type="submit"
                  className=" w-100 login-btn"
                >
                  Log In
                </button>
                <div className="signup-link">
                  <p>
                    Don't have an account?{" "}
                    <Link className="a" to={"/auth/register"}>
                      Signup
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;