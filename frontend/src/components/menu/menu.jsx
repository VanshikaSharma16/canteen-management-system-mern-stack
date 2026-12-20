import { Link } from "react-router-dom";
import { useAppContext } from "../../context/appContext";
import { btnGhost } from "../../lib/ui";
import MenuCard from "../MenuCard";
import MenuState from "../MenuState";

// A few favourites on the home page, with a link to the full menu.
const Menu = () => {
  const { menu, menuState } = useAppContext();
  const favourites = menu.filter((m) => m.available).slice(0, 8);

  return (
    <div className="space-y-6">
      <p className="text-center text-accent uppercase tracking-[0.4em] text-xs">curated for cravings</p>
      <h2 className="text-center text-3xl font-display font-semibold">Order Mayuri&apos;s Favourite Bites 😋</h2>
      {menuState.status !== "ready" ? (
        <MenuState />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favourites.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/menu" className={btnGhost}>
              See the full menu
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Menu;
