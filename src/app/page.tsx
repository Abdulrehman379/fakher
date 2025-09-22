"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 text-gray-800 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button
            onClick={() => setActivePage("home")}
            className={`transition hover:text-purple-600 ${
              activePage === "home" ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-700"
            }`}
          >
            🏠 Home
          </button>
          <button
            onClick={() => setActivePage("about")}
            className={`transition hover:text-purple-600 ${
              activePage === "about" ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-700"
            }`}
          >
            ℹ️ About
          </button>
          <button
            onClick={() => setActivePage("contact")}
            className={`transition hover:text-purple-600 ${
              activePage === "contact" ? "text-purple-600 border-b-2 border-purple-600" : "text-gray-700"
            }`}
          >
            📞 Contact
          </button>
        </nav>
      </header>

      <main className="flex-1 pt-28 px-6">
        {/* Home */}
        {activePage === "home" && (
          <section className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-extrabold text-purple-700 drop-shadow-md">
              Welcome to Abdul Rehman's Website
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Ye Home Page Next.js 15 aur Tailwind CSS se bana hai. Modern, responsive aur professional design.
            </p>
            {/* Professional Image */}
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Purple themed workspace"
              className="mx-auto rounded-2xl shadow-2xl w-full max-w-3xl"
            />
            <p className="text-gray-700 text-lg">
              🚀 Next.js aur Tailwind CSS ka perfect combination for modern web development.
            </p>
          </section>
        )}

        {/* About */}
        {activePage === "about" && (
          <section className="max-w-4xl mx-auto text-center space-y-4">
            <h2 className="text-4xl font-bold text-purple-700">About Abdul Rehman</h2>
            <p className="text-gray-700 text-lg">
              Abdul Rehman ek passionate web developer hain jo modern aur clean websites banate hain.
            </p>
          </section>
        )}

        {/* Contact */}
        {activePage === "contact" && (
          <section className="max-w-4xl mx-auto text-center space-y-4">
            <h2 className="text-4xl font-bold text-purple-700">Contact Abdul Rehman</h2>
            <p className="text-gray-700 text-lg">📧 abdulrehmanbhatti976@gmail.com</p>
            <p className="text-gray-700 text-lg">📞 345 8229007</p>
          </section>
        )}
      </main>

      <footer className="bg-white shadow-inner text-center py-6 text-sm text-gray-600 mt-10">
        © {new Date().getFullYear()} Abdul Rehman | Built with Next.js 15 & Tailwind CSS
      </footer>
    </div>
  )
}

export default Page
