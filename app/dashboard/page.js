// /app/dashboard/page.js
"use client";
import {useAuth} from "../_utils/auth-context";
import {useRouter} from "next/navigation";
import {useEffect, useState} from "react";
import {collection, query, where, getDocs, orderBy} from "firebase/firestore";
import {db} from "../_utils/firebaseConfig";
import AdminDashboard from "../components/AdminDashboard";
import DeveloperDashboard from "../components/DeveloperDashboard";
import TesterDashboard from "../components/TesterDashboard";

export default function DashboardPage() {
    const {user, role, loading} = useAuth();
    const router = useRouter();
    const [bugs, setBugs] = useState([]);
    const [dataLoading, setDataLoading] = useState(true);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    useEffect(() => {
        if (!user || !role) return;

        const fetchBugs = async () => {
            setDataLoading(true);
            try {
                const bugsRef = collection(db, "bugs");
                let q;

                if (role === "admin") {
                    // Admin 获取所有 bugs
                    q = query(bugsRef, orderBy("createdAt", "desc"));
                } else if (role === "developer") {
                    // Developer 获取分配给自己的 bugs
                    q = query(
                        bugsRef,
                        where("assigneeUid", "==", user.uid),
                        orderBy("createdAt", "desc")
                    );
                } else if (role === "tester") {
                    // Tester 获取自己提交的 bugs
                    q = query(
                        bugsRef,
                        where("reporterUid", "==", user.uid),
                        orderBy("createdAt", "desc")
                    );
                }

                const snapshot = await getDocs(q);
                const bugsData = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setBugs(bugsData);
            } catch (error) {
                console.error("Error fetching bugs:", error);
            } finally {
                setDataLoading(false);
            }
        };

        fetchBugs();
    }, [user, role]);

    if (loading || dataLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    if (!user || !role) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {role === "admin" && <AdminDashboard bugs={bugs}/>}
                {role === "developer" && (
                    <DeveloperDashboard bugs={bugs} user={user}/>
                )}
                {role === "tester" && (
                    <TesterDashboard bugs={bugs} user={user}/>
                )}
            </main>
        </div>
    );
}