import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./components/RootLayout";
import { disconnectSocket } from "./components/utils/socketService_utils.js";
import { useEffect } from "react";

import "./App.css";
import { SolitaireGameScreen } from "./components/solitaire/solitaireGameScreen.jsx";
import { RouletteGameScreen } from "./components/roulette/roulette.jsx";
import MainPage from "./components/MainPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import BlackjackPage from "./components/blackjack/BlackjackPage.jsx";
import Slots from "./components/slots/Slots.jsx";
import Poker from "./components/poker/Poker.jsx";
import LootBoxes from "./components/lootbox/LootBoxes.jsx";
import OpenLoot from "./components/lootbox/OpenLootPage.jsx";
import NotFound from "./components/NotFound";
import AdminPage from "./components/adminUI/AdminPage.jsx";
import Profile from "./components/profile/Profile.jsx";


/**
 * Main App component that sets up routing
 * @component
 * @returns {React.JSX.Element} The App component
 */
function App() {

  useEffect(() => {
    // Cleanup function that runs when the app unmounts
    return () => {
      disconnectSocket();
    };
  }, []);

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
          path: "admin",
          element:(
            <ProtectedRoute authed={true} to={"/"}>
              <AdminPage />
            </ProtectedRoute>

          )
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
          path: "lootboxes",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <LootBoxes/>
            </ProtectedRoute>
          ),
        },
        {
          path: "lootbox/:id/:type",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <OpenLoot/>
            </ProtectedRoute>
          ),
        },
        {
          path: "profile",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <Profile />
            </ProtectedRoute>
          ),
        },
        {
          path: "slots",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <Slots />
            </ProtectedRoute>
          ),
        },
        {
          path: "poker",
          element: (
            <ProtectedRoute authed={true} to={"/"}>
              <Poker />
            </ProtectedRoute>
          ),
        },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);

  return (

    <RouterProvider router={router} />
    
  );
}

export default App;
