"use client";

import {signOut} from "firebase/auth";
import {auth} from "@/app/_utils/firebaseConfig";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {useAuth} from "@/app/_utils/auth-context";
import {usePathname} from "next/navigation";
import {ROLE_ADMIN, ROLES} from "@/lib/constants";
import Image from "next/image";
import Logo from "@/app/logo.png";

const MENU_ITEMS = [
    {
        label: "Dashboard",
        href: "/dashboard",
        roles: ROLES
    },
    {
        label: "User Management",
        href: "/admin",
        roles: [ROLE_ADMIN]
    },
    {
        label: "Change Password",
        href: "/admin/change-password",
        roles: ROLES
    }
];

export default function LayoutWrapper({children}) {
    const {user, role} = useAuth();
    const pathname = usePathname();

    const router = useRouter();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            router.replace("/login");
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    if (!user || pathname === '/login') {
        return <>{children}</>;
    }


    return (
        <div className="flex flex-col h-screen">
            {/* Header */}
            <header className="bg-gray-800 text-white px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <Image
                        src={Logo}
                        alt="Logo"
                        width={100}
                        height={100}
                        className="rounded"
                    />
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-sm">{user.email}</span>
                    <button
                        onClick={handleLogout}
                        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm"
                    >
                        Logout
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex flex-1 overflow-hidden">
                {/* Left Sidebar - Menu List */}
                <aside className="w-64 bg-gray-100 border-r border-gray-200 overflow-y-auto">
                    <nav className="p-4">
                        <ul className="space-y-2">
                            {MENU_ITEMS
                                .filter(item => item.roles.includes(role))
                                .map(item => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className={`block px-4 py-2 rounded transition ${
                                                pathname === item.href
                                                    ? "bg-blue-600 text-white"
                                                    : "hover:bg-gray-200"
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}

                        </ul>
                    </nav>
                </aside>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto bg-white p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}