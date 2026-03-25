// import { createContext, useState, useContext, useEffect } from "react";
// import { supabase } from "../SuperbaseClient";
// const AuthContext = createContext();

// export const AuthContextProvider = ({ children }) => {
//   const [session, setSession] = useState(null);
//   const signUpUser = async (email, password, username) => {
//     const { data, error } = await supabase.auth.signUp({
//       email: email,
//       password: password,
//       options: {
//         data: {
//           username: username,
//         },
//       },
//     });

//     if (error) {
//       return { success: false, error: error.message };
//     }

//     return { success: true, data };
//   };

//   const signInUser = async (email, password) => {
//     try {
//       const { data, error } = await supabase.auth.signInWithPassword({
//         email,
//         password,
//       });

//       if (error) {
//         return { success: false, error: error.message };
//       }

//       return { success: true, data };
//     } catch (error) {
//       return { success: false, error: error.message };
//     }
//   };

//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setSession(session);
//     });

//     const { data: listener } = supabase.auth.onAuthStateChange(
//       (_event, session) => {
//         setSession(session);
//       },
//     );

//     return () => {
//       listener.subscription.unsubscribe();
//     };
//   }, []);

//   const signOutUser = async () => {
//     const { error } = await supabase.auth.signOut();

//     if (error) {
//       console.error("there was an error", error);
//     }
//   };

//   return (
//     <AuthContext.Provider
//       value={{ session, signUpUser, signOutUser, signInUser }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const UserAuth = () => {
//   return useContext(AuthContext);
// };
