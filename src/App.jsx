import { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home from "./components/Home/Home";
import Layout from "./components/Layout/Layout";
import Login from "./components/Login/Login";
import NotFound from "./components/NotFound/NotFound";
import Profile from "./components/Profile/Profile";
import Register from "./components/Register/Register";
import { CounterContextProvider } from "./Context/CounterData";
import { UserDataProvider } from "./Context/userData";
import ProtectedRoutes from "./components/ProtectedRoutes/ProtectedRoutes";
import { PostContextProvider } from "./Context/PostContext";

let x = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectedRoutes>
            <Profile />
          </ProtectedRoutes>
        ),
      },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <UserDataProvider>
        <PostContextProvider>
          <CounterContextProvider>
            <RouterProvider router={x} />
          </CounterContextProvider>
        </PostContextProvider>
      </UserDataProvider>
    </>
  );
}

export default App;
