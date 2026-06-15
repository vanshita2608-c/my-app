"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin() {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Login Successful 🎉");
        router.push("/dashboard");
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">

            <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="
          w-full
          max-w-md

          bg-white/5
          backdrop-blur-xl

          border
          border-white/10

          rounded-3xl

          p-10

          shadow-2xl
        "
            >
                <h1 className="text-4xl font-bold text-center mb-3">
                    Welcome Back
                </h1>

                <p className="text-center text-gray-400 mb-10">
                    Sign in to continue
                </p>

                <div className="space-y-5">

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="
              w-full
              p-4

              bg-white/5
              border
              border-white/10

              rounded-xl

              outline-none
            "
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="
              w-full
              p-4

              bg-white/5
              border
              border-white/10

              rounded-xl

              outline-none
            "
                    />

                    <button
                        onClick={handleLogin}
                        className="
              w-full

              bg-blue-600
              hover:bg-blue-700

              py-4

              rounded-xl

              font-semibold

              transition
            "
                    >
                        Sign In
                    </button>

                </div>

                <div className="mt-8 text-center">
                    <p className="text-gray-400">
                        Don't have an account?
                    </p>

                    <button
                        onClick={() => router.push("/signup")}
                        className="
              mt-2
              text-blue-400
              hover:text-blue-300
            "
                    >
                        Create Account
                    </button>
                </div>
            </motion.div>
        </div>
    );
}