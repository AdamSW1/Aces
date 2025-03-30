// /src/hooks/useAuth.tsx
import { useState, createContext, useContext, useEffect, useCallback } from "react";
import fetchInfo from "../components/utils/request_utils";
import { chunkArray, distributeItemsEvenly } from "../components/utils/lootboxes_utils.mjs";

// Create the context 
const AuthContext = createContext(null);


/**
 * @component
 * AuthProvider Component
 * 
 * Provides authentication and user-related data to the entire application
 * It manages user authentication state, session, and fetches user-related data
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - The children components wrapped by the provider
 */
export const AuthProvider = ({ children }) => {

	 // Using the useState hook to keep track of the value authed (if a 
   // user is logged in)
   const [authed, setAuthed] = useState(false);
   const [username, setUsername] = useState("");
   const [userId, setId] = useState("");
   const [age, setAge] = useState(0);
   const [picture, setPicture] = useState("");
   const [email, setEmail] = useState("");
   const [balance, setBalance] = useState(0);
   const [losses, setLosses] = useState(0);
   const [status, setStatus] = useState("");
   const [watches, setWatches] = useState([]);
   const [shoes, setShoes] = useState([]);
   const [watchesBox, setWatchesBox] = useState([]);
   const [shoesBox, setShoesBox] = useState([]);
   const [role, setRole] = useState("");
   const [timeoutTime, setTimeoutTime] = useState("");
   const [timeoutCount, setTimeoutCount] = useState("");
   const [timeoutDate, setTimeoutDate] = useState("");


   useEffect(() => {
      /**
      * Fetches session data and updates authentication state
      */
      const fetchData = async () => {
         try {
            const response = await fetch("/api/checkSession");
            if (response) {
               const data = await response.json();
               if(data.user != undefined) {
                  setAuthed(true);
                  setId(data.user._id);
                  setUsername(data.user.name);
                  setPicture(data.user.pfp);
                  setEmail(data.user.email);
                  setBalance(data.user.balance);
                  setLosses(data.user.losses);
                  if(data.user.age){
                     setAge(data.user.age);
                  }
                  setStatus(data.user.status);
                  setRole(data.user.role);
                  setTimeoutTime(data.user.timeoutTime);
                  setTimeoutCount(data.user.timeoutCount);
                  setTimeoutDate(data.user.timeoutDate);

               }

            } else {
               console.error("Error fetching data");
            }
         } catch (error) {
            console.error("Fetch error:", error);
         }
      };
   
      fetchData();
   }, []);
  
    /**
    * Logs in the user using Google authentication
    * 
    * @param {Object} googleData - Google authentication data
    * @param {string} googleData.credential - The Google authentication token
    */
   const login = async (googleData) => {
      try {
         const res = await fetch("/api/auth", {
           method: "POST",
           body: JSON.stringify({ token: googleData.credential }),
           headers: { "Content-Type": "application/json" }
         });
         
         const data = await res.json();
         setAuthed(true);
         setUsername(data.user.name);
         setId(data.user._id);
         setAge(data.user.age);
         setPicture(data.picture);
         setEmail(data.user.email);
         setPicture(data.user.pfp);
         setBalance(data.user.balance);
         setLosses(data.user.losses);
         setStatus(data.user.status);
         setRole(data.user.role);
         setTimeoutTime(data.user.timeoutTime);
         setTimeoutCount(data.user.timeoutCount);
         setTimeoutDate(data.user.timeoutDate);

       } catch(e) {
         console.error('Failed to login: ' + e);
       }
   };

    /**
    * Logs out the user and resets authentication state
    */
   const logout = async () => {
      await fetch("/api/logout");
      setAuthed(false);
      setUsername("");
      setBalance(0);
   };

    /**
    * Refreshes the user's session by re-fetching session data
    */
   const refreshSession = async () => {
      try {
        const response = await fetch("/api/checkSession");
        if (response.ok) {
         const data = await response.json();
         setAuthed(true);
         setUsername(data.user.name);
         setId(data.user._id);
         setAge(data.user.age);
         setPicture(data.user.pfp);
         setEmail(data.user.email);
         setBalance(data.user.balance);
         setLosses(data.user.losses);
         setStatus(data.user.status);
         setRole(data.user.role);
         setTimeoutTime(data.user.timeoutTime);
         setTimeoutCount(data.user.timeoutCount);
         setTimeoutDate(data.user.timeoutDate);
        }
      } catch (error) {
        console.error("Error refreshing session:", error);
      }
   };

    /**
    * Fetches items and adds them to their respective array
    * based on the category of the item
    */
   const fetchItems = async () => {
      const data = await fetchInfo("/api/items/");
      if (!data) return;
      
      const { watches, shoes } = data.items.reduce(
        (acc, item, id) => {
          if (item.type === "watches") acc.watches.push({ id, ...item });
          else if (item.type === "nike shoes") acc.shoes.push({ id, ...item });
          return acc;
        },
        { watches: [], shoes: [] }
      );
    
      setWatches(watches);
      setShoes(shoes);
    };
    
    const makeBoxes = useCallback(() => {
      if (watches && shoes) {
        setWatchesBox(() => {
          const sortedWatches = [...watches].sort((a, b) => a.price - b.price);
          const chunks = chunkArray(distributeItemsEvenly(sortedWatches, sortedWatches.length), 14).slice(0, 10);
          return chunks.map((chunk, index)=>{
            const avgPrice = chunk.reduce((sum, item) => sum + item.price, 0) / chunk.length;
            return  {
              id: index,
              type: "watches",
              name: `Watches Box ${index + 1}`,  
              price: avgPrice.toFixed(0),
              items: chunk 
            };
          });
        });
    
        setShoesBox(() => {
          const sortedShoes = [...shoes].sort((a, b) => a.price - b.price);
          const chunks = chunkArray(distributeItemsEvenly(sortedShoes, sortedShoes.length), 13).slice(0, 10);
          return chunks.map((chunk, index)=>{
            const avgPrice = chunk.reduce((sum, item) => sum + item.price, 0) / chunk.length;
            return  {
              id: index,
              type: "shoes",
              name: `Shoes Box ${index + 1}`,  
              price: avgPrice.toFixed(0),
              items: chunk 
            };
          });
        });
      }
    }, [watches, shoes]);

   return (
			// Using the provider so that ANY component in our application can 
			// use the values that we are sending.
      <AuthContext.Provider value={{ makeBoxes, fetchItems, watchesBox, shoesBox ,watches, shoes ,authed, setAuthed, login, logout, username, userId, age, picture, email, balance, losses, refreshSession, status, role, timeoutTime, timeoutCount, timeoutDate }}>
         {children}
      </AuthContext.Provider>
   );
};

/**
 * Creates the custom hook
 * 
 * @returns {Object} Authentication context value
 */
export const useAuth = () => useContext(AuthContext);