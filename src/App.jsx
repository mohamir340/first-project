import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './WebSite/Home';
import About from './WebSite/About';

import Contact from './WebSite/Contact';
import SignUp from './WebSite/SignUp';
import NotFound from './WebSite/NotFound'; // ✅
import './index.css';

const App = () => {
  const router = createBrowserRouter([
    { path: '/', element: <Home /> },
    { path: '/About', element: <About /> },
    { path: '/Contact', element: <Contact /> },
    { path: '/SignUp', element: <SignUp /> },
    
    // ✅ Error / fallback route
    { path: '*', element: <NotFound /> },
  ]);

  return <RouterProvider router={router} />;
};

export default App;


