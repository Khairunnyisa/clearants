import { createBrowserRouter } from "react-router-dom";
import { MainLanding } from "../landing-page/main-landing";



export const router = createBrowserRouter([
  {
    path: "/",
    element:<MainLanding/>,
  },

  

  
]);