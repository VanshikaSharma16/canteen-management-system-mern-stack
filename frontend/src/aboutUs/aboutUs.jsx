import React from 'react';
import Header from '../components/header/header';
import Footer from '../components/footer/footer';

const AboutUs = () => {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow px-6 sm:px-10 py-10 max-w-6xl mx-auto">
        <section className="bg-[#1a1a1a] rounded-2xl shadow-lg shadow-orange-500/10 border border-orange-500/20 p-8 sm:p-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-orange-500 mb-6">
            About <span className="text-white">Mayuri Online</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed text-justify mb-6">
            <strong className="text-orange-400">Mayuri Online</strong> is a smart and student-focused food ordering platform designed exclusively for the VIT Bhopal community. Whether you’re running between lectures or simply want to skip the line, Mayuri Online ensures you get your favorite meals fast and fresh.
          </p>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed text-justify mb-6">
            We built this platform using the modern <span className="text-orange-400 font-semibold">MERN Stack</span> — MongoDB, Express.js, React.js, and Node.js — to deliver a smooth, responsive, and secure user experience. It’s a tech solution made by students, for students.
          </p>
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed text-justify">
            Our goal is to digitize campus food access. We believe technology should make everyday tasks faster and more enjoyable. Mayuri Online is more than just an app — it's a movement to modernize student life at VIT.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#111111] rounded-xl p-6 shadow-md border border-orange-400/10">
              <h2 className="text-xl text-orange-400 font-bold mb-2">Our Mission</h2>
              <p className="text-gray-300 text-base leading-relaxed">
                To simplify and digitalize food ordering for students through intuitive design, reliable tech, and real-time updates — making hunger one less worry in a busy student’s day.
              </p>
            </div>

            <div className="bg-[#111111] rounded-xl p-6 shadow-md border border-orange-400/10">
              <h2 className="text-xl text-orange-400 font-bold mb-2">Our Vision</h2>
              <p className="text-gray-300 text-base leading-relaxed">
                We envision a smarter campus where queues are replaced by clicks. Our long-term vision is to scale Mayuri Online across other educational institutions to enhance student convenience everywhere.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutUs;
