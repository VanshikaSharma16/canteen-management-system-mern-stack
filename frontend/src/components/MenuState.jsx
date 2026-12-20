import { useAppContext } from "../context/appContext";
import { btnGhost } from "../lib/ui";

// Shown instead of the menu while it loads, or if the server can't be reached.
const MenuState = () => {
  const { menuState, loadMenu } = useAppContext();
  if (menuState.status === "loading") {
    return (
      <div className="text-center py-16 text-white/60" role="status">
        <div className="mx-auto mb-4 w-10 h-10 border-4 border-white/10 border-t-primary rounded-full animate-spin" />
        Loading the menu…
        <p className="text-xs text-white/40 mt-2">The first visit can take up to a minute while the server wakes up.</p>
      </div>
    );
  }
  if (menuState.status === "error") {
    return (
      <div className="text-center py-16 space-y-4" role="alert">
        <p className="text-white/70">{menuState.error}</p>
        <button type="button" onClick={loadMenu} className={btnGhost}>
          Try again
        </button>
      </div>
    );
  }
  return null;
};

export default MenuState;
