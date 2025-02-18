import { createBrowserRouter , RouterProvider } from 'react-router-dom';
import { RootLayout } from './components/RootLayout';
import './App.css'
import GameScreen from './components/common/game/gameScreen.jsx';
import MainPage from './components/MainPage'
<<<<<<< HEAD
import Login from './components/common/Login.jsx';
import Setup from './components/common/Setup.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
=======
import BlackjackPage from './components/BlackjackPage.jsx';
>>>>>>> afd51a8b449abd7be2fff5453a136dff161654eb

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
        },
        {
          path: "test",
          element: <ProtectedRoute authed={false} to={"/setup"}><GameScreen /></ProtectedRoute>
        },
        {
          path: "setup",
          element: <Setup />
        },
        {
          path: "blackjack",
          element: <BlackjackPage />
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App
