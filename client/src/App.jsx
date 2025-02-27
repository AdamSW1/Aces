import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./components/RootLayout";
import "./App.css";
import {
  SolitaireGameScreen,
  RouletteGameScreen,
} from "./components/common/game/gameScreen.jsx";
import MainPage from "./components/MainPage";
import Setup from "./components/common/Setup.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import BlackjackPage from "./components/BlackjackPage.jsx";
import { createBrowserRouter , RouterProvider } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth.jsx';
import { RootLayout } from './components/RootLayout';
import './App.css'
import SolitaireGameScreen from './components/common/game/gameScreen.jsx';
import MainPage from './components/MainPage'
import Setup from './components/common/Setup.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import BlackjackPage from './components/BlackjackPage.jsx';
import Slots from './components/Slots.jsx';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          // The first page to be displayed, so the home page in our case
          index: true,
          element: (
            <div>
              <MainPage></MainPage>
            </div>
          ),
        },
        // add an object for each additional page
        {
          path: "profile",
          element: <div>User profile page</div>,
        },
        {
          path: "solitaire",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <SolitaireGameScreen />
            </ProtectedRoute>
          ),
        },
        {
          path: "setup",
          element: <Setup />,
        },
        {
          path: "blackjack",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <BlackjackPage />
            </ProtectedRoute>
          ),
        },
        {
          path: "roulette",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              {" "}
              <RouletteGameScreen />{" "}
            </ProtectedRoute>
          ),
        },
        {
          path: "lootbox",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <h1>Lootbox Page WIP</h1>
            </ProtectedRoute>
          ),
        },
        {
          path: "lootbox",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <h1>Profile page WIP</h1>
            </ProtectedRoute>
          ),
        },
        {
          path: "slots",
          element: <ProtectedRoute authed={true} to={"/"}><Slots /></ProtectedRoute>
        },
      ]
    }
  ]);

  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
