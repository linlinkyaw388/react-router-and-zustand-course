import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Homepage from './pages/Homepage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import StudentInfoPage from './pages/StudentInfoPage';


 const router = createBrowserRouter([
  {
    path : "/",
    element: <Homepage/>,
    errorElement : <NotFoundPage/>,
    children : [
      {
    path : "/students/:name",
    element : <StudentInfoPage/>
      },
      {
    path : "/about",
    element : <AboutPage/>
      }
    ]
  },
  {
    path : "/about",
    element : <AboutPage/>
  },
  {
    path : "/students/:name",
    element : <StudentInfoPage/>
  }
 ]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
