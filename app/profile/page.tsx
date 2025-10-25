"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem("sb-access-token");
    if (!token) {
      router.push("/login");
      return;
    }

    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/user`;
    const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    fetch(url, {
      headers: {
        apikey: apiKey!,
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.email) setUser(data);
        else router.push("/login");
      });
  }, [router]);

  if (!user)
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading profile...
      </main>
    );

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-4">👤 Profile</h1>
      <p className="text-lg">Email: {user.email}</p>
      <button
        onClick={() => {
          localStorage.removeItem("sb-access-token");
          localStorage.removeItem("sb-refresh-token");
          router.push("/login");
        }}
        className="mt-6 bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
      >
        Logout
      </button>
    </main>
  );
}
