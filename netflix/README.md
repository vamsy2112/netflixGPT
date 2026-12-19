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
    - useRef hook
    - form validations using regex
- Routes configured for login & browse components

# Setting up router:

- install react-router using npm i -D react-router-dom
- in the body.jsx component, create a browserRouter function with array of objs which has paths as parameter.
- inside that array, create each obj having 2 properties as path: "/browse" and corresponding element to load when we visit that path. meaning, path and element will be 2 properties of each obj inside that array.
- import RouterProvider from react-router-dom and then replace the components with RouterProvider Component and pass a prop router={appRouter}.So this will load the components as per the routing.
