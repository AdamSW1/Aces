// /src/hooks/useAuth.tsx
import { useState, createContext, useContext, useEffect } from "react";
import fetchInfo from "../components/utils/request_utils";

// Create the context 
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

	 // Using the useState hook to keep track of the value authed (if a 
   // user is logged in)
   const [authed, setAuthed] = useState(false);
   const [username, setUsername] = useState("");
   const [age, setAge] = useState(0);
   const [picture, setPicture] = useState("");
   const [email, setEmail] = useState("");
   const [balance, setBalance] = useState(0);
   const [losses, setLosses] = useState(0);
   const [status, setStatus] = useState("");
   const [watches, setWatches] = useState([]);
   const [shoes, setShoes] = useState([]);

   useEffect(() => {
      const fetchData = async () => {
         try {
            const response = await fetch("/api/checkSession");
            if (response) {
               const data = await response.json();
               if(data != null) {
                  setAuthed(true);
                  setUsername(data.user.name);
                  setPicture(data.user.pfp);
                  setEmail(data.user.email);
                  setBalance(data.user.balance);
                  setLosses(data.user.losses);
                  if(data.user.age){
                     setAge(data.user.age);
                  }
                  setStatus(data.user.status);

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
         setAge(data.user.age);
         setPicture(data.picture);
         setEmail(data.user.email);
         setPicture(data.user.pfp);
         setBalance(data.user.balance);
         setLosses(data.user.losses);
         setStatus(data.user.status);
       } catch(e) {
         console.error('Failed to login: ' + e);
       }
   };

   const logout = async () => {
      await fetch("/api/logout");
      setAuthed(false);
      setUsername("");
      setBalance(0);
   };

   const refreshSession = async () => {
      try {
        const response = await fetch("/api/checkSession");
        if (response.ok) {
         const data = await response.json();
         setAuthed(true);
         setUsername(data.user.name);
         setAge(data.user.age);
         setPicture(data.user.pfp);
         setEmail(data.user.email);
         setBalance(data.user.balance);
         setLosses(data.user.losses);
         setStatus(data.user.status);
        }
      } catch (error) {
        console.error("Error refreshing session:", error);
      }
   };

   const fetchItems = async () => {
      const data = await fetchInfo("/api/items/");
      if(data != null) {
         setWatches(data.items.filter((item)=>{
         if (item.type === 'watches'){
            return item;
         }
         }).map((item, id) => ({ id, ...item })));
         setShoes(data.items.filter((item)=>{
         if (item.type === 'nike shoes'){
            return item;
         }
         }).map((item, id) => ({ id, ...item })));
      }
   }; 

   return (
			// Using the provider so that ANY component in our application can 
			// use the values that we are sending.
      <AuthContext.Provider value={{fetchItems, watches, shoes ,authed, setAuthed, login, logout, username, age, picture, email, balance, losses, refreshSession, status }}>
         {children}
      </AuthContext.Provider>
   );
};

// Finally creating the custom hook 
export const useAuth = () => useContext(AuthContext);