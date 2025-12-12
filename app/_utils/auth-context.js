"use client";
import {createContext, useContext, useEffect, useState} from "react";
import {auth, db} from "./firebaseConfig";
import {onAuthStateChanged} from "firebase/auth";
import {doc, getDoc} from "firebase/firestore";

const AuthContext = createContext();

export function AuthContextProvider({children}) {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        return onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);

                // 从 Firestore 获取角色
                const ref = doc(db, "users", currentUser.uid);
                const snap = await getDoc(ref);
                if (snap.exists()) {
                    setRole(snap.data().role);
                } else {
                    setRole(null);
                }

            } else {
                setUser(null);
                setRole(null);
            }

            setLoading(false);
        });
    }, []);

    return (
        <AuthContext.Provider value={{user, role, loading}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
