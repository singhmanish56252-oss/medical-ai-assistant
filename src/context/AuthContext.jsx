import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../firebase';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);
  const isLocalMode = !isFirebaseConfigured;

  // Firebase auth state listener or local user session track karta hai
  useEffect(() => {
    if (isLocalMode) {
      // Local Mode: Load user from localStorage
      const currentUserId = localStorage.getItem('medai_current_user_id');
      if (currentUserId) {
        try {
          const localUsers = JSON.parse(localStorage.getItem('medai_users') || '{}');
          const localUser = localUsers[currentUserId];
          if (localUser) {
            setUser(localUser);
          } else {
            localStorage.removeItem('medai_current_user_id');
            setUser(null);
          }
        } catch (e) {
          console.error('Local user fetch error:', e);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    } else {
      // Real Firebase Mode
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            const extraData = userDoc.exists() ? userDoc.data() : {};

            const fullUser = {
              id: firebaseUser.uid,
              name: firebaseUser.displayName || extraData.name || firebaseUser.email.split('@')[0],
              email: firebaseUser.email,
              photo: firebaseUser.photoURL || null,
              role: extraData.role || 'patient',
              phone: extraData.phone || '',
              dob: extraData.dob || '',
              gender: extraData.gender || '',
              bloodGroup: extraData.bloodGroup || '',
              height: extraData.height || '',
              weight: extraData.weight || '',
              conditions: extraData.conditions || [],
              allergies: extraData.allergies || '',
              avatar: (firebaseUser.displayName || extraData.name || firebaseUser.email)
                .split(' ')
                .map(n => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2),
            };
            setUser(fullUser);
          } catch (e) {
            console.error('User data fetch error:', e);
            setUser({
              id: firebaseUser.uid,
              name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
              email: firebaseUser.email,
              photo: firebaseUser.photoURL || null,
              role: 'patient',
              avatar: (firebaseUser.displayName || firebaseUser.email).split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
            });
          }
        } else {
          setUser(null);
        }
        setLoading(false);
      });

      return () => unsubscribe();
    }
  }, [isLocalMode]);

  // ✅ Login Function
  const login = async (email, password) => {
    setAuthError(null);
    if (isLocalMode) {
      // Local Mode: Verify from localStorage
      return new Promise((resolve) => {
        setTimeout(() => {
          try {
            const localUsers = JSON.parse(localStorage.getItem('medai_users') || '{}');
            const foundUser = Object.values(localUsers).find(
              (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
            );

            if (foundUser) {
              localStorage.setItem('medai_current_user_id', foundUser.id);
              setUser(foundUser);
              resolve({ success: true });
            } else {
              const msg = 'Email ya password galat hai.';
              setAuthError(msg);
              resolve({ success: false, error: msg });
            }
          } catch (e) {
            setAuthError('Local storage access failed.');
            resolve({ success: false, error: e.message });
          }
        }, 800); // 800ms delay to make it feel real
      });
    } else {
      // Real Firebase Mode
      try {
        const result = await signInWithEmailAndPassword(auth, email, password);
        return { success: true };
      } catch (error) {
        const msg = getFirebaseErrorMsg(error.code);
        setAuthError(msg);
        return { success: false, error: msg };
      }
    }
  };

  // ✅ Google Login Function
  const loginWithGoogle = async () => {
    setAuthError(null);
    if (isLocalMode) {
      // Local Mode: Create or login a local Google user
      return new Promise((resolve) => {
        setTimeout(() => {
          const googleEmail = 'google.user@gmail.com';
          const localUsers = JSON.parse(localStorage.getItem('medai_users') || '{}');
          
          let foundUser = Object.values(localUsers).find(
            (u) => u.email.toLowerCase() === googleEmail.toLowerCase()
          );

          if (!foundUser) {
            // Register a new local Google user
            const userId = 'local_google_' + Math.random().toString(36).substr(2, 9);
            foundUser = {
              id: userId,
              name: 'Google User',
              email: googleEmail,
              photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150', // Default google-like avatar
              role: 'patient',
              phone: '+91 99999 88888',
              dob: '1995-05-15',
              gender: 'Male',
              bloodGroup: 'O+',
              height: '175',
              weight: '70',
              conditions: ['Diabetes'],
              allergies: 'None',
              avatar: 'GU',
              createdAt: new Date().toISOString(),
            };
            localUsers[userId] = foundUser;
            localStorage.setItem('medai_users', JSON.stringify(localUsers));
          }

          localStorage.setItem('medai_current_user_id', foundUser.id);
          setUser(foundUser);
          resolve({ success: true });
        }, 1000); // 1s delay to simulate popup
      });
    } else {
      // Real Firebase Mode
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const firebaseUser = result.user;

        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (!userDoc.exists()) {
          await setDoc(userDocRef, {
            name: firebaseUser.displayName,
            email: firebaseUser.email,
            photo: firebaseUser.photoURL,
            role: 'patient',
            createdAt: new Date().toISOString(),
          });
        }

        return { success: true };
      } catch (error) {
        const msg = getFirebaseErrorMsg(error.code);
        setAuthError(msg);
        return { success: false, error: msg };
      }
    }
  };

  // ✅ Register Function
  const register = async (email, password, userDetails) => {
    setAuthError(null);
    if (isLocalMode) {
      // Local Mode: Register locally in localStorage
      return new Promise((resolve) => {
        setTimeout(() => {
          try {
            const localUsers = JSON.parse(localStorage.getItem('medai_users') || '{}');
            const alreadyExists = Object.values(localUsers).some(
              (u) => u.email.toLowerCase() === email.toLowerCase()
            );

            if (alreadyExists) {
              const msg = 'Yeh email pehle se registered hai. Login karein.';
              setAuthError(msg);
              resolve({ success: false, error: msg });
              return;
            }

            const userId = 'local_' + Math.random().toString(36).substr(2, 9);
            const displayName = `${userDetails.firstName} ${userDetails.lastName}`.trim();
            const newUser = {
              id: userId,
              name: displayName,
              email: email,
              password: password,
              phone: userDetails.phone || '',
              dob: userDetails.dob || '',
              gender: userDetails.gender || '',
              role: userDetails.role || 'patient',
              bloodGroup: userDetails.bloodGroup || '',
              height: userDetails.height || '',
              weight: userDetails.weight || '',
              conditions: userDetails.conditions || [],
              allergies: userDetails.allergies || '',
              avatar: `${userDetails.firstName[0] || ''}${userDetails.lastName[0] || ''}`.toUpperCase() || 'U',
              createdAt: new Date().toISOString(),
            };

            localUsers[userId] = newUser;
            localStorage.setItem('medai_users', JSON.stringify(localUsers));
            localStorage.setItem('medai_current_user_id', userId);
            setUser(newUser);
            resolve({ success: true });
          } catch (e) {
            setAuthError('Local registration failed.');
            resolve({ success: false, error: e.message });
          }
        }, 1200); // realistic registration delay
      });
    } else {
      // Real Firebase Mode
      try {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = result.user;

        const displayName = `${userDetails.firstName} ${userDetails.lastName}`.trim();
        await updateProfile(firebaseUser, { displayName });

        await setDoc(doc(db, 'users', firebaseUser.uid), {
          name: displayName,
          firstName: userDetails.firstName,
          lastName: userDetails.lastName,
          email: email,
          phone: userDetails.phone || '',
          dob: userDetails.dob || '',
          gender: userDetails.gender || '',
          role: userDetails.role || 'patient',
          bloodGroup: userDetails.bloodGroup || '',
          height: userDetails.height || '',
          weight: userDetails.weight || '',
          conditions: userDetails.conditions || [],
          allergies: userDetails.allergies || '',
          createdAt: new Date().toISOString(),
        });

        return { success: true };
      } catch (error) {
        const msg = getFirebaseErrorMsg(error.code);
        setAuthError(msg);
        return { success: false, error: msg };
      }
    }
  };

  // ✅ Profile Update Function
  const updateUserProfile = async (updatedDetails) => {
    if (isLocalMode) {
      return new Promise((resolve) => {
        try {
          const localUsers = JSON.parse(localStorage.getItem('medai_users') || '{}');
          if (localUsers[user.id]) {
            const updatedUser = {
              ...localUsers[user.id],
              ...updatedDetails,
              avatar: updatedDetails.name ? updatedDetails.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : localUsers[user.id].avatar,
            };
            localUsers[user.id] = updatedUser;
            localStorage.setItem('medai_users', JSON.stringify(localUsers));
            setUser(updatedUser);
            resolve({ success: true });
          } else {
            resolve({ success: false, error: 'User session not found.' });
          }
        } catch (e) {
          resolve({ success: false, error: e.message });
        }
      });
    } else {
      try {
        if (updatedDetails.name) {
          await updateProfile(auth.currentUser, { displayName: updatedDetails.name });
        }
        await setDoc(doc(db, 'users', auth.currentUser.uid), updatedDetails, { merge: true });
        setUser(prev => ({ ...prev, ...updatedDetails }));
        return { success: true };
      } catch (e) {
        console.error('Update profile error:', e);
        return { success: false, error: e.message };
      }
    }
  };

  // ✅ Logout Function
  const logout = async () => {
    if (isLocalMode) {
      localStorage.removeItem('medai_current_user_id');
      setUser(null);
    } else {
      await signOut(auth);
      setUser(null);
    }
  };

  // Firebase error codes ko Hindi/English mein samjhaana
  const getFirebaseErrorMsg = (code) => {
    const errors = {
      'auth/user-not-found': 'Yeh email registered nahi hai. Pehle account banayein.',
      'auth/wrong-password': 'Password galat hai. Dobara try karein.',
      'auth/invalid-email': 'Email format sahi nahi hai.',
      'auth/email-already-in-use': 'Yeh email pehle se registered hai. Login karein.',
      'auth/weak-password': 'Password kam se kam 6 characters ka hona chahiye.',
      'auth/popup-closed-by-user': 'Google login popup band kar diya.',
      'auth/network-request-failed': 'Internet connection check karein.',
      'auth/too-many-requests': 'Bahut zyada attempts. Thodi der baad try karein.',
      'auth/invalid-credential': 'Email ya password galat hai.',
    };
    return errors[code] || `Login mein error: ${code}`;
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, logout, register, loading, authError, setAuthError, isLocalMode, updateUserProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
