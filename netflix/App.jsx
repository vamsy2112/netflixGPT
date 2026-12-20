import React from "react";
import { Provider } from "react-redux";
import "./App.css";
import Body from "./src/Components/Body";
import appStore from "./src/utils/appStore";

const App = () => {
  return (
    <div>
      <Provider store={appStore}>
        <Body />
      </Provider>
    </div>
  );
};

export default App;
