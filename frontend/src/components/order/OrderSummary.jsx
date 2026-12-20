import { formatPrice } from "../../lib/cart";
import QtyStepper from "../QtyStepper";

// Lists items and totals. With onChangeQty, each line gets +/- buttons.
const OrderSummary = ({ items, totals, onChangeQty }) => (
  <div className="bg-midnight-muted/80 border border-white/5 rounded-3xl p-5 sm:p-6 space-y-4">
    <ul className="divide-y divide-white/5">
      {items.map((item) => (
        <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0">
          <div className="min-w-0 flex-1">
            <p className="font-semibold">
              {item.name}
              {item.available === false && (
                <span className="ml-2 text-xs font-semibold uppercase text-red-300">Sold out</span>
              )}
            </p>
            <p className="text-sm text-white/50">
              {formatPrice(item.price)}
              {!onChangeQty && ` × ${item.qty}`}
            </p>
          </div>
          {onChangeQty && (
            <QtyStepper size="sm" name={item.name} qty={item.qty} onChange={(n) => onChangeQty(item, n)} />
          )}
          <p className="w-20 text-right font-semibold">{formatPrice(item.price * item.qty)}</p>
        </li>
      ))}
    </ul>
    <dl className="border-t border-white/10 pt-4 space-y-1 text-right">
      <div className="flex justify-end gap-6 text-white/70">
        <dt>Subtotal</dt>
        <dd className="w-24">{formatPrice(totals.subtotal)}</dd>
      </div>
      <div className="flex justify-end gap-6 text-white/50 text-sm">
        <dt>GST (5%)</dt>
        <dd className="w-24">{formatPrice(totals.tax)}</dd>
      </div>
      <div className="flex justify-end gap-6 text-xl font-bold">
        <dt>Total</dt>
        <dd className="w-24">{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  </div>
);

export default OrderSummary;
