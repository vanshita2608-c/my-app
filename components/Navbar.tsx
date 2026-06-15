"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
    const [loggedIn, setLoggedIn] =
        useState(false);

    useEffect(() => {
        async function getSession() {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            setLoggedIn(!!session);
        }

        getSession();
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className="
      fixed
      top-0
      left-0
      right-0
      z-50
      px-8
      pt-6
    "
        >
            <div
                className="
        max-w-7xl
        mx-auto

        flex
        items-center
        justify-between

        backdrop-blur-xl
        bg-white/5

        border
        border-white/10

        rounded-full

        px-8
        py-5
      "
            >
                <Link href="/">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
                        MySite
                    </h1>
                </Link>

                <div className="hidden md:flex gap-10">
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                    <Link href="/services">Services</Link>
                    <Link href="/contact">Contact</Link>
                </div>

                {loggedIn ? (
                    <Link
                        href="/dashboard"
                        className="
            bg-blue-600
            px-6
            py-3
            rounded-full
          "
                    >
                        Dashboard
                    </Link>
                ) : (
                    <Link
                        href="/login"
                        className="
            bg-white
            text-black

            px-6
            py-3

            rounded-full

            font-semibold
          "
                    >
                        Sign In
                    </Link>
                )}
            </div>
        </motion.nav>
    );
}