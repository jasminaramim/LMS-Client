import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import auth from "../Firebase/firebase.init";
import useAxiosPublic from "../Hooks/useAxiosPublis";
// import useAxiosPublic from "../Hooks/useAxiosPublic.jsx";

export const AuthContexts = createContext(null);
const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [liveBid, setLiveBid] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [dbUser, setDbUser] = useState(null);
  const [response, setResponse] = useState(null);
  const axiosPublic = useAxiosPublic();
  const [errorMessage, setErrorMessage] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [loading, setLoading] = useState(true);
  const [walletBalance, setWalletBalance] = useState(0);
  const [selectedUser, setSelectedUser] = useState(null);

  // Get specific user data
  useEffect(() => {
    if (user?.email) {
      setLoading(true);
      axiosPublic
        .get(`/users/${user.email}`) // Changed to /users/:email
        .then((res) => {
          setDbUser(res.data);
          console.log("res.data in authProvider", res.data);
        })
        .catch((error) => {
          console.error("Error fetching user data:", error);
          if (error.response?.status === 404) {
            setDbUser(null); // User not in DB, set to null
          } else {
            setErrorMessage("Failed to load user data");
          }
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [user?.email, axiosPublic]);

  // Toggle between light and dark themes
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Create a new user with email and password
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // Log in an existing user with email and password
  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      toast.success("🎉 Login Successful! Welcome back!");
      return result;
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Sign in with Google
  const signInWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  // Log out
  const logOut = () => {
    setLoading(true);
    return signOut(auth);
  };

  // Update user profile
  const userProfileUpdate = (name, photo) => {
    setLoading(true);
    return updateProfile(auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  };

  // Send password reset email
  const changePassword = (auth, email) => {
    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.success("Password reset email sent!");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  // Listen to authentication state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log("CurrentUser", currentUser);
      if (currentUser?.email) {
        setUser(currentUser);
        try {
          await axios.post(
            "http://localhost:5000/jwt",
            { email: currentUser.email },
            { withCredentials: true }
          );
        } catch (error) {
          console.error("Error generating JWT:", error);
        }
      } else {
        setUser(currentUser);
        try {
          await axios.get("http://localhost:5000/logout", {
            withCredentials: true,
          });
        } catch (error) {
          console.error("Error during logout:", error);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    createUser,
    login,
    user,
    setUser,
    theme,
    toggleTheme,
    loading,
    setLoading,
    response,
    setResponse,
    errorMessage,
    setErrorMessage,
    changePassword,
    userProfileUpdate,
    signInWithGoogle,
    logOut,
    dbUser,
    setDbUser,
    liveBid,
    setLiveBid,
    walletBalance,
    setWalletBalance,
    isMobile,
    setIsMobile,
    selectedUser,
    setSelectedUser,
  };

  return (
    <AuthContexts.Provider value={authInfo}>{children}</AuthContexts.Provider>
  );
};

export default AuthProvider;