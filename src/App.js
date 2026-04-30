import { RouterProvider } from 'react-router-dom';
import {createBrowserRouter} from 'react-router-dom'
import React, { Suspense } from 'react';

import Home from './components/routes/home';
import Main from './components/layout/main';
import ProductsFilter from './components/shop/productFilter';
import AboutUs from './components/routes/aboutUs';
import Contact from './components/routes/contact';
import Help from './components/routes/help';
import DetailProdPage from './components/routes/detailProdPage';
import ErrorDisplayer from './components/routes/error';
import Loader from './components/common/loader';
import ErrorBoundary from './components/errorBoundery';


const Shop = React.lazy(() => import('./components/shop/shop'));


const router = createBrowserRouter([
    {
      path: '/',
      element: <ErrorBoundary><Main /></ErrorBoundary>,
      errorElement: <ErrorDisplayer />,
      children: [
        { index: true, element: <Home />,  },
        { path: 'categories/:catId', element: <ProductsFilter /> },
        { path: 'about', element: <AboutUs /> },
        { path: 'shop', element: <Suspense fallback={<Loader />}><Shop /></Suspense> },
        { path: 'contact', element: <Contact />},
        { path: 'help', element: <Help />},
        { path: ':prodId', element: <DetailProdPage />}
      ],
    },
  ],
  
);


function App() {
 
  return <>
  <RouterProvider router={router} />
  </>;
}
export default App;
