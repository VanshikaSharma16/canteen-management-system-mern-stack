import React from "react";

const OrderSummary = ({
  items,
  totals,
  editable = false,
  onIncrement,
  onDecrement,
  emptyState = "Your cart is empty.",
}) => {
  const hasItems = items.length > 0;

  return (
    <div className="bg-gray-900 rounded-xl p-6 space-y-4">
      {!hasItems ? (
        <p className="text-center text-gray-400">{emptyState}</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-4"
            >
              <div>
                <p className="text-xl font-semibold">{item.name}</p>
                <p className="text-gray-400">
                  ₹{item.price.toFixed(2)} · Qty {item.qty}
                </p>
              </div>
              {editable ? (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onDecrement?.(item)}
                    className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:border-orange-500 transition-colors"
                  >
                    -
                  </button>
                  <span className="w-6 text-center">{item.qty}</span>
                  <button
                    onClick={() => onIncrement?.(item)}
                    className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:border-orange-500 transition-colors"
                  >
                    +
                  </button>
                </div>
              ) : (
                <p className="text-sm text-gray-400">x {item.qty}</p>
              )}
              <p className="text-lg font-semibold">
                ₹{(item.price * item.qty).toFixed(2)}
              </p>
            </div>
          ))}

          {hasItems && (
            <div className="text-right space-y-1">
              <p>Subtotal: ₹{totals.subtotal.toFixed(2)}</p>
              <p className="text-gray-400">Taxes: ₹{totals.taxes.toFixed(2)}</p>
              <p className="text-2xl font-bold">
                Total: ₹{totals.total.toFixed(2)}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default OrderSummary;

