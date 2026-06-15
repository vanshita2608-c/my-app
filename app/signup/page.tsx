"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] =
        useState("");
    const [confirmPassword, setConfirmPassword] =
        useState("");

    async function handleSignup() {
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        const { error } =
            await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        name,
                    },
                },
            });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Account created successfully");
        router.push("/login");
    }

    return (
        <main className="min-h-screen flex items-center justify-center px-6">

            <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8">

                <h1 className="text-4xl font-bold text-center mb-2">
                    Create Account
                </h1>

                <p className="text-center text-gray-400 mb-8">
                    Join MySite
                </p>

                <div className="space-y-4">

                    <input
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        className="w-full h-14 px-4 rounded-xl bg-white/5 border border-white/10"
                    />

                    <input
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        className="w-full h-14 px-4 rounded-xl bg-white/5 border border-white/10"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        className="w-full h-14 px-4 rounded-xl bg-white/5 border border-white/10"
                    />

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        className="w-full h-14 px-4 rounded-xl bg-white/5 border border-white/10"
                    />

                    <button
                        onClick={handleSignup}
                        className="w-full h-14 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold"
                    >
                        Create Account
                    </button>

                </div>
            </div>
        </main>
    );
}