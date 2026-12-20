import { useMemo, useState } from "react";
import CartBar from "../../components/CartBar";
import MenuCard from "../../components/MenuCard";
import MenuState from "../../components/MenuState";
import OrderFlowBar from "../../components/OrderFlowBar";
import Page from "../../components/Page";
import { useAppContext } from "../../context/appContext";

const BrowseMenu = () => {
  const { menu, menuState, isStaff } = useAppContext();
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(menu.map((m) => m.category))], [menu]);
  const shown = category === "All" ? menu : menu.filter((m) => m.category === category);

  return (
    <Page width="max-w-6xl">
      {!isStaff && <OrderFlowBar step="Menu" />}
      <div className="text-center mb-8 space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">pick your mood</p>
        <h1 className="text-3xl font-display font-semibold">Browse Mayuri Menu 🍽️</h1>
        <p className="text-white/60 max-w-2xl mx-auto text-sm">
          Add as many dishes as you like, then check out from your cart.
        </p>
      </div>

      {menuState.status !== "ready" ? (
        <MenuState />
      ) : (
        <>
          <div className="flex flex-wrap justify-center gap-2 mb-8" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-sm border transition ${
                  category === c
                    ? "bg-primary text-black border-primary font-semibold"
                    : "border-white/15 text-white/70 hover:border-primary/60"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
            {shown.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
      <CartBar />
    </Page>
  );
};

export default BrowseMenu;
