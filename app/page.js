"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./_utils/auth-context";

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.replace("/dashboard"); // 已登录跳转到 Dashboard
      } else {
        router.replace("/login"); // 未登录跳转到 Login
      }
    }
  }, [user, loading, router]);

  return <p className="text-center mt-20">Loading...</p>; // 显示加载状态
}
