import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home.jsx";
import { Menu }    from "./pages/Menu.jsx";
import { SignIn }  from "./pages/SignIn.jsx";
import { SignUp }  from "./pages/SignUp.jsx";
import { Payment } from "./pages/Payment.jsx";

export const router = createBrowserRouter([
  { path: "/",        Component: Home    },
  { path: "/menu",    Component: Menu    },
  { path: "/signin",  Component: SignIn  },
  { path: "/signup",  Component: SignUp  },
  { path: "/payment", Component: Payment },
]);
