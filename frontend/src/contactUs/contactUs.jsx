import React from 'react';
import Header from '../components/header/header';
import Footer from '../components/footer/footer';

const ContactUs = () => {
  return (
    <div className="bg-midnight text-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow px-6 sm:px-10 py-10 max-w-6xl mx-auto">
        <section className="relative overflow-hidden bg-card-light/80 rounded-[32px] shadow-glow border border-white/10 p-8 sm:p-12 backdrop-blur-xl">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute w-64 h-64 bg-primary/20 blur-[140px] -top-10 -left-10" />
            <div className="absolute w-80 h-80 bg-accent/15 blur-[160px] bottom-0 right-0" />
          </div>
          <div className="relative">
            <h1 className="text-4xl sm:text-5xl font-display font-semibold text-center mb-6">
              Contact <span className="text-primary">Mayuri Eats</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 text-center mb-10 max-w-3xl mx-auto">
              Have a question, feedback, or need help? We're here for you! Fill out the form below and we’ll get back to you shortly.
            </p>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-1">
                <label className="block text-white/60 mb-2 uppercase tracking-wide text-xs">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-midnight-muted border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition"
                />
              </div>

              <div className="sm:col-span-1">
                <label className="block text-white/60 mb-2 uppercase tracking-wide text-xs">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-midnight-muted border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-white/60 mb-2 uppercase tracking-wide text-xs">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Type your message here..."
                  className="w-full px-4 py-3 bg-midnight-muted border border-white/10 rounded-2xl text-white focus:outline-none focus:border-primary transition"
                ></textarea>
              </div>

              <div className="sm:col-span-2 text-center">
                <button
                  type="submit"
                  className="mt-4 px-8 py-3 bg-gradient-to-r from-primary-dark to-primary text-black font-semibold rounded-full shadow-button-glow hover:-translate-y-0.5 transition"
                >
                  Send Message
                </button>
              </div>
            </form>

            <div className="mt-12 text-center text-sm text-white/60">
              You can also reach us at{" "}
              <span className="text-primary">mayurionline@vitbhopal.ac.in</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactUs;
