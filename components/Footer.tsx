export default function Footer() {
    return (
        <footer className="mt-32 border-t border-white/10 py-12">
            <div
                className="
          max-w-6xl
          mx-auto
          px-8

          flex
          justify-between
          items-center
        "
            >
                <h1
                    className="
            text-xl
            font-bold

            bg-gradient-to-r
            from-blue-400
            to-purple-500

            bg-clip-text
            text-transparent
          "
                >
                    MySite
                </h1>

                <p className="text-gray-500">
                    © 2026 All Rights Reserved
                </p>
            </div>
        </footer>
    );
}