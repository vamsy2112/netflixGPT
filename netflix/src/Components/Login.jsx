import { useState, useRef } from "react";
import Header from "./Header";
import { loginFormValidator } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";

const Login = () => {
  const [signInstatus, setSignInStatus] = useState(true);
  const [formErrorMessage, setFormErrorMessage] = useState("");
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();
  // const fullNameRef = useRef(null);

  const signInHandler = (e) => {
    e.preventDefault();
    setSignInStatus(!signInstatus);
  };

  const loginFormSubmitHandler = (e) => {
    e.preventDefault();
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    const formErrorMessage = loginFormValidator(email, password);
    setFormErrorMessage(formErrorMessage);

    //sign in or sign up the user
    if (!signInstatus) {
      if (formErrorMessage.length !== 0) return;
      else {
        createUserWithEmailAndPassword(
          auth,
          emailRef.current.value,
          passwordRef.current.value,
        )
          .then((userCredential) => {
            // Signed up
            const user = userCredential.user;
            navigate("/browse");
            console.log(user);
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            navigate("/");
            console.log(errorCode + "-" + errorMessage);
          });
      }
    } else {
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          navigate("/browse");
          console.log(user);
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          navigate("/");
          console.log(errorCode + "-" + errorMessage);
        });
    }
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/6d1954fc-5144-4cd2-81bf-c6cdbc54bd14/web/MY-en-20261214-TRIFECTA-perspective_f6f4e126-9958-4113-976f-35ce9821db33_large.jpg"
          alt="bg-img"
          className=""
        />
      </div>
      <form className="absolute bg-black w-3/12 p-12 my-50 mx-auto right-0 left-0 text-white rounded-md opacity-80">
        <h1 className="text-3xl py-4 ">
          {signInstatus ? "Sign In" : "Sign Up"}
        </h1>
        {!signInstatus && (
          <>
            <input
              type="text"
              placeholder="Full Name"
              className="p-4 my-2 w-full bg-gray-700 rounded-md"
            />
          </>
        )}
        <input
          type="email"
          placeholder="Email address"
          ref={emailRef}
          className="p-4 my-2 w-full bg-gray-700 rounded-md"
        />
        <p className="py-2 text-red-700 font-bold">{formErrorMessage[0]}</p>
        <input
          type="password"
          placeholder="Password"
          ref={passwordRef}
          className="p-4 my-2 w-full bg-gray-700 rounded-md"
        />
        <p className="py-2 text-red-700 font-bold">{formErrorMessage[1]}</p>
        <button
          className="p-4 my-4 w-full bg-red-700 rounded-md"
          type="submit"
          onClick={loginFormSubmitHandler}
        >
          {signInstatus ? "Sign In" : "Sign Up"}
        </button>

        <button onClick={signInHandler} className="py-4 opacity-100">
          {signInstatus
            ? "New to Netflix? Sign Up "
            : "Already a member? Sign In "}
          now
        </button>
      </form>
    </div>
  );
};

export default Login;
