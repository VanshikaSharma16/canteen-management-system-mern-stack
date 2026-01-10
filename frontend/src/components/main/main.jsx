import React, { useEffect, useRef } from "react";
import Header from "../header/header";
import Footer from "../footer/footer";
import Menu from "../menu/menu";
import MoreAboutUs from "../moreAboutUs/moreAboutUs";
import OrderFlowBar from "../OrderFlowBar";
import { useAppContext } from "../../context/AppContext";

const Main = () => {
  const menuRef = useRef(null);
  const { setStage } = useAppContext();

  useEffect(() => {
    setStage("HOME");
  }, [setStage]);

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-midnight min-h-screen text-white">
      <Header />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -left-10 w-72 h-72 bg-primary/30 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 blur-[180px]" />
        </div>

        <div className="relative z-10 px-6 py-20 md:px-16 flex flex-col lg:flex-row items-center gap-12">
          <div className="max-w-xl space-y-6 text-center lg:text-left">
            <p className="text-accent uppercase tracking-[0.4em] text-xs">
              Hostel cravings solved
            </p>
            <h1 className="text-4xl md:text-6xl font-display font-semibold leading-tight">
              Hot, homely meals delivered in{" "}
              <span className="text-primary">minutes</span>
            </h1>
            <p className="text-white/70 text-lg">
              Browse curated mess-style cuisine, customize your cart, and track
              every step from order to status—all in one vibrant experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToMenu}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-primary-dark to-primary text-black font-semibold shadow-button-glow transition-transform hover:-translate-y-0.5"
              >
                Browse Menu
              </button>
              <button
                onClick={() => menuRef.current?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:border-primary hover:text-primary transition-colors"
              >
                See Specials
              </button>
            </div>
            <div className="flex items-center gap-6 pt-4">
              <div>
                <p className="text-3xl font-display text-primary">1200+</p>
                <p className="text-xs uppercase tracking-wide text-white/60">
                  Orders served weekly
                </p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div>
                <p className="text-3xl font-display text-accent">4.8/5</p>
                <p className="text-xs uppercase tracking-wide text-white/60">
                  Taste rating
                </p>
              </div>
            </div>
          </div>

          <div className="relative w-full max-w-xl">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-3xl" />
            <div className="relative bg-card-light/80 rounded-[32px] p-6 shadow-glow border border-white/5 backdrop-blur-xl">
              <img
                src="/images/banner.jpg"
                alt="Mayuri Specials"
                className="rounded-2xl object-cover h-72 w-full"
              />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-white/60">Ready in 15 mins</p>
                  <p className="text-xl font-semibold">Masala Maggie Bowl</p>
                </div>
                <button className="px-5 py-2 rounded-full bg-white/10 text-sm font-semibold hover:bg-white/20 transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-6 md:px-12 -mt-10 relative z-10">
        <OrderFlowBar />
      </div>

      <section
        ref={menuRef}
        className="mt-12 border-t border-white/5 pt-10 px-4 md:px-8"
      >
        <Menu />
      </section>

      <section className="mt-12 border-t border-white/5 pt-10 px-4 md:px-8">
        <MoreAboutUs />
      </section>

      <section className="mt-12 border-t border-white/5 pt-8 px-4 md:px-8">
        <Footer />
      </section>
    </div>
  );
};

export default Main;