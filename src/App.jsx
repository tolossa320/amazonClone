import React, { useEffect, useContext } from "react";
import "./App.css";
import AppRouter from "./AppRouter";
import { DataContext } from "./Components/dataProvider/DataProvider";
import { Type } from "./utility/ActionType";
import { auth } from "./utility/Firebase";
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const { dispatch } = useContext(DataContext);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      if (authUser) {
        //console.log(authUser);

        dispatch({
          type: Type.SET_USER,
          user: authUser,
        });
      } else {
        dispatch({
          type: Type.SET_USER,
          user: null,
        });
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  return <AppRouter />;
}

export default App;
