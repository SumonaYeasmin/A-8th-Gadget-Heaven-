
import {
    createBrowserRouter,
    
  } from "react-router-dom";
  import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Statistics from "../pages/Statistics";
import Dashboard from "../pages/Dashboard";
import AllProductCards from '../Components/AllProductCards' ;
import ProductDetails from "../Components/ProductDetails";

  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout></MainLayout>,
      children:[
        {
          path:'/',
          element: <Home></Home>,
          loader: () => fetch('../categories.json'),
          children: [
            {
              path: '/',
              element: <AllProductCards />,
              loader: ()=> fetch('../all-product.json')
            },
            {
              path: '/:category',
              element: <AllProductCards />,
              loader: ()=> fetch('../all-product.json')
            }
          ]
        },
        {
          path:'/statistics',
          element: <Statistics></Statistics>,
        },
        {
          path:'/dashboard',
          element: <Dashboard></Dashboard>
        },
        {
          path:'/product-details/:productId',
          element: <ProductDetails></ProductDetails>,
          loader: ()=> fetch('../all-product.json')
        },
      ]
    },
  ]);
  export default router;      