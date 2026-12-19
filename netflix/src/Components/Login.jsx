import { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [signInstatus, setSignInStatus] = useState(true);

  const signInHandler = (e) => {
    e.preventDefault();
    return setSignInStatus(!signInstatus);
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
          <input
            type="password"
            placeholder="Password"
            className="p-4 my-2 w-full bg-gray-700 rounded-md"
          />
        )}
        <input
          type="email"
          placeholder="Email address"
          className="p-4 my-2 w-full bg-gray-700 rounded-md"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 my-2 w-full bg-gray-700 rounded-md"
        />
        <button className="p-4 my-4 w-full bg-red-700 rounded-md">
          {signInstatus ? "Sign In" : "Sign Up"}
        </button>

        <button onClick={signInHandler} className="py-6 opacity-100">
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
