import { createBrowserRouter , RouterProvider } from 'react-router-dom';
import { RootLayout } from './components/RootLayout';
//import HelloWorld from './components/HelloWorld'
import './App.css'
import MainPage from './components/MainPage'

function App() {

  const router = createBrowserRouter ([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          // The first page to be displayed, so the home page in our case
          index: true,
          element:
            <div>
              <MainPage></MainPage>
            </div>
        },
        // add an object for each additional page
        {
          path: "profile",
          element: <div>User profile page</div>
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App
