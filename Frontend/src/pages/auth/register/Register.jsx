import "./register.scss";
import { Link, useNavigate } from "react-router-dom";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { useEffect, useMemo, useState } from "react";
import { IoIosCheckmark } from "react-icons/io";
import axiosInstance from "../../../api/axiosInstance";
import { storeToken } from "../../../api/requestHandler";
import { Paths } from "../../../utilities/path";
import { toast } from "react-toastify";

const Register = () => {
  const [agree, setAgree] = useState(false);
  const [show, setShow] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const minLength = useMemo(() => password.length >= 8, [password]);
  const hasNumber = useMemo(() => /[0-9]/.test(password), [password]);
  const hasSymbol = useMemo(
    () => /[!@#$%^&*(),.?":{}|<>]/.test(password),
    [password]
  );
  const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const isValid = minLength && hasNumber && hasSymbol;

  const handleAgree = (e) => {
    const isChecked = e.target.checked;
    setAgree(isChecked);
  };

  const handleCreate =  async(e) => {
    e.preventDefault();
    setLoadingStatus(true);
    if (
      email === "" ||
      password === "" ||
      confirmPassword === "" ||
      password !== confirmPassword
    ) {
      setLoadingStatus(false);
      return;
    }
    try {
      const payload = { email, password };
      const response = await axiosInstance.post("auth/register", payload);
      const { access_token } = response.data;
      storeToken(access_token);
      navigate(`${Paths.AUTH_ROUTE}/${Paths.SETUPPROFILE_ROUTE}`);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setLoadingStatus(false);
    } catch (error) {
      setLoadingStatus(false);
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      if (error.message === "Network Error"){
        toast.error("Check your internet connection");
      }else if (error.response?.status === 400) {
        toast.error("User already exists!");
        }
    }
  };

  const handleGoogleAuth = async (e) => {
    e.preventDefault();
  };

  const handleAppleAuth = async (e) => {
    e.preventDefault();
  };

 const checkPassword = () => {
  if (password && confirmPassword) {
    if (password !== confirmPassword) {
      setErrorMessage("Password does not match.");
    } else {
      setErrorMessage(null);
    }
  } else {
    setErrorMessage(null);
  }
};

  useEffect(() => {
    checkPassword();
  }, [password, confirmPassword]);

  return (
    <div className="register">
      <div className="reg-left">
        <img src="/reg-logo.png" alt="Reg logo" />
        <p>
          Hello! Create an account to unlock a world of exclusive benefits,
          connect with like-minded individuals, and stay ahead of the learning
          curve
        </p>
      </div>
      <div className="reg-right">
        <form>
          <h2 className="title">Create your account</h2>
          <div className="social-login-container">
            <button className="social-btn" onClick={handleGoogleAuth}>
              <img src="/google-logo.png" className="google" />
              <span>Continue with Google</span>
            </button>
            <button className="social-btn" onClick={handleAppleAuth}>
              <img src="/apple-logo.png" className="google" />
              <span>Continue with Apple</span>
            </button>
          </div>
          <div className="or-container">
            <div className="line"></div>
            <div className="or">or</div>
            <div className="line"></div>
          </div>
          <div className="input-container">
            <label>Enter email</label>
            <input
              required
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-container">
            <label>Enter password</label>
            <div className="password-wrapper">
              <input
                required
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {show ? (
                <FaRegEye
                  className="eye-icon"
                  onClick={() => setShow((prev) => !prev)}
                />
              ) : (
                <FaEyeSlash
                  className="eye-icon"
                  onClick={() => setShow((prev) => !prev)}
                />
              )}
            </div>
          </div>
          <div className="validations">
            <div className="val-item">
              {minLength && <IoIosCheckmark className="val-icon valid" />}
              <span className="val-text">Use 8-10 characters</span>
            </div>
            <div className="val-item">
              {hasNumber && hasSymbol && (
                <IoIosCheckmark className="val-con valid" />
              )}
              <span className="val-text">
                Atleast one number and any numerical like (@#$*_)
              </span>
            </div>
          </div>
          <div className="input-container">
            <label>Confirm password</label>
            <div className="password-wrapper">
              <input
                required
                type={show ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {show ? (
                <FaRegEye
                  className="eye-icon"
                  onClick={() => setShow((prev) => !prev)}
                />
              ) : (
                <FaEyeSlash
                  className="eye-icon"
                  onClick={() => setShow((prev) => !prev)}
                />
              )}
            </div>
            {errorMessage && <span className="error">{errorMessage}</span>}
          </div>
          <button
            disabled={password !== confirmPassword || !email.match(emailReg) || !agree}
            onClick={handleCreate}
          >
            {loadingStatus ? "Validating" : "Create account"}
          </button>
          <div className="agree-container">
            <div className="terms">
              <input type="checkbox" onChange={handleAgree} />
              <span>I agree to Nailand's terms and condition</span>
            </div>
            <span className="navigate">
              Already have an account? <Link className="a" to={"/auth/login"}>Login</Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;