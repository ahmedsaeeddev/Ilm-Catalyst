
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import type { UserProfile } from '@/lib/types';
import { getUserProfile, updateUserProfileData } from '@/app/actions';

// A serializable user object
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  logout: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const { uid, email, displayName, photoURL } = firebaseUser;
        setUser({ uid, email, displayName, photoURL });

        let profile = await getUserProfile(uid);

        if (!profile) {
          const today = new Date().toISOString().split('T')[0];
          profile = { uid, streak: 1, lastStreakUpdate: today };
          await updateUserProfileData(uid, profile);
        } else {
          // Check and update streak
          const today = new Date();
          const lastUpdate = new Date(profile.lastStreakUpdate);
          
          const isSameDay = today.getFullYear() === lastUpdate.getFullYear() &&
                            today.getMonth() === lastUpdate.getMonth() &&
                            today.getDate() === lastUpdate.getDate();

          if (!isSameDay) {
            const yesterday = new Date();
            yesterday.setDate(today.getDate() - 1);

            const isConsecutiveDay = yesterday.getFullYear() === lastUpdate.getFullYear() &&
                                     yesterday.getMonth() === lastUpdate.getMonth() &&
                                     yesterday.getDate() === lastUpdate.getDate();

            if (isConsecutiveDay) {
              profile.streak += 1;
            } else {
              profile.streak = 1;
            }
            profile.lastStreakUpdate = today.toISOString().split('T')[0];
            await updateUserProfileData(uid, { streak: profile.streak, lastStreakUpdate: profile.lastStreakUpdate });
          }
        }
        setUserProfile(profile);

      } else {
        setUser(null);
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await auth.signOut();
    router.push('/auth');
  };

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, logout, setUser, setUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
