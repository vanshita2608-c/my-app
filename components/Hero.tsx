"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

            <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

            <div className="max-w-5xl mx-auto px-8 text-center">

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: .8 }}
                    className="
            text-5xl
            md:text-7xl
            font-bold
            md:leading-tight
            mb-8
          "
                >
                    Build
                    <span
                        className="
              bg-gradient-to-r
              from-blue-400
              via-cyan-400
              to-purple-500
              bg-clip-text
              text-transparent
            "
                    >
                        {" "}beautiful{" "}
                    </span>
                    web experiences.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: .3 }}
                    className="
            text-xl
            text-gray-400
            max-w-3xl
            mx-auto
            mb-12
          "
                >
                    Create modern applications with
                    Next.js, Supabase and elegant UI
                    that feels fast, secure and premium.
                </motion.p>

                <div className="flex justify-center gap-5">
                    <button
                        className="
              px-8
              py-4
              bg-blue-600
              hover:bg-blue-700
              rounded-xl
              font-semibold
              transition
            "
                    >
                        Get Started
                    </button>

                    <button
                        className="
              px-8
              py-4
              border
              border-white/20
              rounded-xl
              hover:bg-white/10
              transition
            "
                    >
                        Learn More
                    </button>
                </div>

            </div>
        </section>
    );
}