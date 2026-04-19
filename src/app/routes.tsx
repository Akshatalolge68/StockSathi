import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Login from "./components/screens/Login";
import SignUp from "./components/screens/SignUp";
import Dashboard from "./components/screens/Dashboard";
import Inventory from "./components/screens/Inventory";
import Forecasting from "./components/screens/Forecasting";
import AIChatbot from "./components/screens/AIChatbot";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: SignUp,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "inventory", Component: Inventory },
      { path: "forecasting", Component: Forecasting },
      { path: "chatbot", Component: AIChatbot },
    ],
  },
]);
