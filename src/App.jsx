import Home from "./Components/Home/Home";
import { createBrowserRouter,  RouterProvider, } from "react-router";
import Layout from "./Components/layout/Layout";
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import TvPage from "./Components/TvPage/TvPage";
import Series from "./Components/Series/Series";
import TopRating from "./Components/TopRating/TopRating";
import Popular from "./Components/Popular/Popular";
import OnAir from "./Components/OnAir/OnAir";
import MovieDetails from "./Components/MovieDetails/MovieDetails";

function App() {
const router = createBrowserRouter([
  {path:"" , element:<Layout/> , children:[
    {path:"/home" , element: <Home/>} , 
    {path:"/MovieDetails/:id" , element: <MovieDetails/>} , 
    {index:true , element: <Home/>} , 
    {path:"/tv" , element: <TvPage/>} , 
    {path:"/series" , element: <Series/> , children: [
      {path: "popular" , element: <Popular/>}, 
      {index: true , element: <Popular/>}, 
      {path: "top-rating" , element: <TopRating/>},
      {path: "on-the-air" , element: <OnAir/>}, 
    ]} , 
  ]}
])

  return (
    <>
  <RouterProvider router={router}/>
    </>
  );
}

export default App;
