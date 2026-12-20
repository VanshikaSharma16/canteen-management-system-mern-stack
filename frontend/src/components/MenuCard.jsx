import { useAppContext } from "../context/appContext";
import { formatPrice, quantityOf } from "../lib/cart";
import { btnPrimary } from "../lib/ui";
import QtyStepper from "./QtyStepper";

const MenuCard = ({ item }) => {
  const { cart, addToCart, setQuantity, isStaff } = useAppContext();
  const qty = quantityOf(cart, item.id);

  return (
    <article
      className={`rounded-3xl overflow-hidden bg-card-light/80 border border-white/5 shadow-glow flex flex-col transition duration-300 ${
        item.available ? "hover:-translate-y-1" : "opacity-60"
      }`}
    >
      <div className="relative">
        <img src={item.image} alt={item.name} loading="lazy" className="h-48 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute top-3 left-3 text-[11px] uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full">
          {item.category}
        </span>
        {!item.available && (
          <span className="absolute top-3 right-3 text-xs font-semibold uppercase tracking-wide bg-red-500/80 px-3 py-1 rounded-full">
            Sold out
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{item.name}</h3>
          <span className="text-primary font-bold whitespace-nowrap">{formatPrice(item.price)}</span>
        </div>
        <p className="text-sm text-white/60 flex-1">{item.description}</p>
        {isStaff ? null : !item.available ? (
          <p className="text-sm text-white/50 text-center py-3">Back soon</p>
        ) : qty === 0 ? (
          <button type="button" onClick={() => addToCart(item.id)} className={`${btnPrimary} w-full`}>
            Add to cart
          </button>
        ) : (
          <div className="flex items-center justify-between rounded-full bg-white/5 border border-primary/30 px-2 py-1">
            <QtyStepper name={item.name} qty={qty} onChange={(n) => setQuantity(item.id, n)} />
            <span className="pr-3 text-sm text-white/70">In cart</span>
          </div>
        )}
      </div>
    </article>
  );
};

export default MenuCard;
