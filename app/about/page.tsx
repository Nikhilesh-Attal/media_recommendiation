"use client";
import {motion} from "framer-motion";
import Image from "next/image";

export default function About() {

    const bubbles = Array.from({ length:10});

  return (
    <div className="relative min-h-screen bg-gray-100 overflow-hidden text-gray-800 mt-0 pt-8">
        {/* Animated Background Bubbles */}
        {bubbles.map((_,i)=>(
            <motion.div
             key={i}
          className="absolute rounded-full bg-blue-300 opacity-30"
          style={{
            width: Math.random() * 60 + 20,
            height: Math.random() * 60 + 20,
            left: `${Math.random() * 100}%`,
            bottom: `${Math.random() * -200}px`,
          }}
          animate={{
            y: ["0%", "-120vh"], // move upward
            x: ["0%", `${Math.random() * 50 - 25}%`], // slight horizontal drift
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
        />
      ))}

      {/* Intro Section */}
      <section className="max-w-3xl mx-auto text-center p-8 pt-0 mt-0">
        <h1 className="text-3xl font-bold mb-4">About NextMedia</h1>
        <p className="text-gray-600 mb-6">
          NextMedia is a simple Next.js project designed to showcase books and
          movies beautifully using Tailwind CSS and Framer Motion.
        </p>
        <p className="text-gray-500">
          Built with ❤️ using modern frontend technologies.
        </p>
      </section>

      {/* Creator Section */}
      <section className="max-w-3xl mx-auto flex flex-col items-center sm:flex-row sm:items-center sm:justify-center gap-6 bg-gray-50 p-8 rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold">Created by:</h2>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <Image
            src="/formal_photo.jpeg" // Replace with your actual image path
            alt="Nikhilesh Attal"
            width={120}
            height={120}
            className="rounded-full shadow-lg object-cover"
          />
          <div className="text-center sm:text-left">
            <p className="text-lg font-semibold text-black">Nikhilesh Attal</p>
            <p className="font-medium text-gray-500">
              AI-Powered Full Stack Developer integrating AI and Automation
            </p>
          </div>
        </div>
      </section>

      {/* Social Section */}
      <section className="max-w-3xl mx-auto text-center p-8">
        <h3 className="text-2xl font-semibold mb-4">Follow Me</h3>
        <p><a
          href="https://www.linkedin.com/in/nikhilesh-attal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          LinkedIn Profile
        </a></p>
        <p><a
          href="https://github.com/Nikhilesh-Attal"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          GitHub Profile
        </a></p>
        <p><a
          href="https://x.com/AttalNikhilesh"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 font-medium"
        >
          Twitter Profile
        </a></p>
      </section>
    </div>
  );
}
