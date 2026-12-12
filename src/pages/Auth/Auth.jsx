import React, { useState, useContext } from "react";
import classes from "./signUp.module.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth } from "../../utility/Firebase";
import { ClipLoader } from "react-spinners";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { DataContext } from "../../Components/dataProvider/DataProvider";
import { Type } from "../../utility/ActionType";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState({
    signin: false,
    signup: false,
  });

  const navigate = useNavigate();
  const { state, dispatch } = useContext(DataContext);
  const navStateData = useLocation();
  //console.log(navStateData);
  const authHandler = async (e) => {
    e.preventDefault();
    const action = e.currentTarget.name;

    try {
      if (action === "signin") {
        setLoading((prev) => ({ ...prev, signin: true }));

        const userInfo = await signInWithEmailAndPassword(
          auth,
          email,
          password,
        );

        dispatch({
          type: Type.SET_USER,
          user: userInfo.user,
        });
        setLoading((prev) => ({ ...prev, signup: false }));
        navigate(navStateData?.state?.redirect || "/");
      } else {
        setLoading((prev) => ({ ...prev, signup: true }));

        const userInfo = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );

        dispatch({
          type: Type.SET_USER,
          user: userInfo.user,
        });

        navigate(navStateData?.state?.redirect || "/");
      }
    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading({ signin: false, signup: false });
    }
  };

  return (
    <section className={classes.login}>
      <Link to="/">
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/019/136/319/small/amazon-logo-amazon-icon-free-free-vector.jpg"
          alt=""
        />
      </Link>

      <div className={classes.login_container}>
        <h1>Sign In</h1>
        {navStateData?.state?.msg && (
          <small
            style={{
              padding: "5px",
              textAlign: "center",
              color: "red",
              fontWeight: "bold",
            }}
          >
            {navStateData.state.msg}
          </small>
        )}
        <form>
          <div>
            <label>Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
            />
          </div>

          <div>
            <label>Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
            />
          </div>

          <button
            name="signin"
            type="submit"
            onClick={authHandler}
            className={classes.login_signinButton}
          >
            {loading.signin ? <ClipLoader size={20} /> : "Sign In"}
          </button>

          <button
            name="signup"
            type="submit"
            onClick={authHandler}
            className={classes.register_Button}
          >
            {loading.signup ? <ClipLoader size={20} /> : "Create your account"}
          </button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </section>
  );
}

export default Auth;
