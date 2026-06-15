"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkSession() {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (!session) {
                router.push("/login");
                return;
            }

            setEmail(session.user.email || "");
            setLoading(false);
        }

        checkSession();
    }, [router]);

    async function logout() {
        await supabase.auth.signOut();
        router.push("/");
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <main className="min-h-screen px-8 pt-36">

            <div className="max-w-6xl mx-auto">

                <div className="mb-10">
                    <h1 className="text-5xl font-bold mb-3">
                        Welcome Back
                    </h1>

                    <p className="text-gray-400">
                        {email}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        <h2 className="text-2xl font-bold mb-3">
                            Profile
                        </h2>

                        <p className="text-gray-400">
                            Manage your account information.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        <h2 className="text-2xl font-bold mb-3">
                            Projects
                        </h2>

                        <p className="text-gray-400">
                            View all active projects.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                        <h2 className="text-2xl font-bold mb-3">
                            Settings
                        </h2>

                        <p className="text-gray-400">
                            Configure preferences.
                        </p>
                    </div>

                </div>

                <button
                    onClick={logout}
                    className="
          mt-10

          bg-red-600
          hover:bg-red-700

          px-6
          py-3

          rounded-xl
        "
                >
                    Logout
                </button>

            </div>

        </main>
    );
}