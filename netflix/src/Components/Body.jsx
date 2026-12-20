import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { addUser, removeUser } from "../utils/userSlice";
import Login from "./Login";
import Browse from "./Browse";

const Body = () => {
  const dispatch = useDispatch();
  // creating a browser router:
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/browse",
      element: <Browse />,
    },
  ]);

  useEffect(() => {
    // Listen for authentication state changes
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const { uid, displayName, email, emailVerified } = user;
        dispatch(
          addUser({
            uid: uid,
            displayName: displayName,
            email: email,
            emailVerified: emailVerified,
          }),
        );
        console.log("User signed in:", user);
      } else {
        // User is signed out
        dispatch(removeUser());
        console.log("User is signe out");
      }
    });
  }, []);

  return (
    <div>
      <RouterProvider router={appRouter} />
    </div>
  );
};

export default Body;
