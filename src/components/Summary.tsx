import { useAppSelector } from "../app/hooks";
import { products } from "../data/products";

export default function Summary() {
  const items = useAppSelector((state) => state.basket.items);

  let subtotal = 0;
  let savings = 0;

  const getPrice = (id: string) =>
    products.find((p) => p.id === id)?.price || 0;

  Object.entries(items).forEach(([id, qty]) => {
    subtotal += getPrice(id) * qty;
  });

  if (items.cheese) {
    const freeCheese = Math.floor(items.cheese / 2);
    savings += freeCheese * getPrice("cheese");
  }

  if (items.soup && items.bread) {
    const eligible = Math.min(items.soup, items.bread);
    savings += eligible * (getPrice("bread") / 2);
  }

  if (items.butter) {
    savings += items.butter * getPrice("butter") * 0.33;
  }

  const total = subtotal - savings;

  return (
    <div className="mt-4">
      <hr />

      <div className="d-flex justify-content-between">
        <span>Sub Total</span>
        <strong>£{subtotal.toFixed(2)}</strong>
      </div>

      <div className="d-flex justify-content-between text-danger">
        <span>Savings</span>
        <strong>-£{savings.toFixed(2)}</strong>
      </div>

      <div className="d-flex justify-content-between fs-5 fw-bold mt-2">
        <span>Total</span>
        <span>£{total.toFixed(2)}</span>
      </div>
    </div>
  );
}
