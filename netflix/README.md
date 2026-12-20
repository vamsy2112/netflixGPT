# React + vite

# Tailwing css configured

# Features:

- Login page
  - Singn in/Sign up form
  - Redirect to login page if not authenticated
- Browse page(only after authentication)
  - Header
  - movie trailer in background
  - Title & description
  - movieSuggestions
    - Movie lists \* n
- NetflixGPT
  - Search bar
  - suggestions based on the input

# Features built so far:

- Login page
  - Landing page
  - routing configured
  - signIn & SignUp forms
    - useState hook to render same form for signIn/signUp forms
    - useRef hook
    - form validations using regex
    - error messages display
    - firebase Authentication (real-time)
    - success authentication redirects to browse page using useNavigate hook
- Routes configured for login & browse components
- Redux configured, useDispatch hook

# Setting up router:

- install react-router using npm i -D react-router-dom
- in the body.jsx component, create a browserRouter function with array of objs which has paths as parameter.
- inside that array, create each obj having 2 properties as path: "/browse" and corresponding element to load when we visit that path. meaning, path and element will be 2 properties of each obj inside that array.
- import RouterProvider from react-router-dom and then replace the components with RouterProvider Component and pass a prop router={appRouter}.So this will load the components as per the routing.

# Redux:

- INSTALL DEPENDENCIES: install @reduxjs/toolkit and react-redux
- CREATING A STORE: create appStore.js file in utility
- CONFIGURE STORE INSIDE APPSTORE: inside appstore.js file, configure the store using import {configureStore} from @reduxjs/toolkit and then make this configureStore func assigned to a const variable.
- this configureStore() has objects. basically called as configs for each slices. each object has config properties as reducer: {}. and then export this appStore
- CREATE A SLICE: create a file named userSlice.js and import createSlice from @reduxjs/toolkit. the createSlice is a function which accepts properties in an object such as user, initialState, reducers functions. this reducers is again a peroperty which has several reducer functions as peroperties.
