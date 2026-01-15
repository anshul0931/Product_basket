import { useAppDispatch, useAppSelector } from "../app/hooks";
import { products } from "../data/products";
import { increase, decrease, removeItem } from "../features/basket/basketSlice";
import Summary from "./Summary";

export default function Basket() {
  const items = useAppSelector((state) => state.basket.items);
  const dispatch = useAppDispatch();

  const basketItems = Object.entries(items);

  return (
    <div>
      <h5 className="mb-3 fw-bold">Basket</h5>

      {basketItems.length === 0 && (
        <p className="text-muted">No items added</p>
      )}

      {basketItems.map(([id, qty]) => {
        const product = products.find((p) => p.id === id)!;

        return (
          <div key={id} className="mb-4 border-bottom pb-3">
            <div className="d-flex justify-content-between align-items-center">
              <strong>{product.name}</strong>
              <span>£ {product.price.toFixed(2)}</span>
            </div>

            <div className="d-flex align-items-center gap-2 mt-8">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => dispatch(decrease(id))}
              >
                −
              </button>

              <span className="fw-semibold">{qty}</span>

              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => dispatch(increase(id))}
              >
                +
              </button>

              <button
                className="btn btn-link text-danger ms-auto p-0"
                onClick={() => dispatch(removeItem(id))}
              >
                Remove
              </button>
            </div>

            <div className="text-muted small mt-2">
              Item price £{product.price.toFixed(2)} × {qty} = £
              {(product.price * qty).toFixed(2)}
            </div>
          </div>
        );
      })}

      <Summary />
    </div>
  );
}
