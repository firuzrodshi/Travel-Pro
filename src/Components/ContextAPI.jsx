import React, { createContext, useEffect, useState } from 'react';

import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  GoogleAuthProvider,
} from 'firebase/auth';
import auth from './firebase/firebase.init';

export const APIProvider = createContext(null);

const ContextAPI = ({ children }) => {
  const [AllTour, setAllTour] = useState([]);
  const [AllHotels, setAllHotels] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const provider = new GoogleAuthProvider();

  // Load Places.json and Hotels.json
  useEffect(() => {
    const fetchData = async () => {
      try {
        const tourRes = await fetch('/Places.json');
        const tourData = await tourRes.json();
        setAllTour(tourData);

        const hotelRes = await fetch('/Hotels.json');
        const hotelData = await hotelRes.json();
        setAllHotels(hotelData);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    fetchData();
  }, []);

  // Authentication functions
  const signUpUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signUpWithGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, provider);
  };

  const signOutUser = () => {
    setLoading(true);
    return signOut(auth);
  };

//   const updateUser = (userDetail) => {
//     return updateProfile(auth.currentUser, userDetail);
//   };

   // Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log('user', currentUser);
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const authInfo = {
    AllTour,
    AllHotels,
    signUpUser,
    signUpWithGoogle,
    signInUser,
    signOutUser,
    // updateUser,
    user,
    setUser,
    loading,
    setLoading,
  };

  return (
    <APIProvider.Provider value={authInfo}>
      {children}
    </APIProvider.Provider>
  );
};

export default ContextAPI;
