import { products } from "../data/products";
import { useAppDispatch } from "../app/hooks";
import { addItem } from "../features/basket/basketSlice";

export default function ProductList() {
  const dispatch = useAppDispatch();

  return (
    <div>
      <h5 className="mb-3 fw-bold">Products</h5>

          <ul className="list-group">
      {products.map((p) => (
        <li
          key={p.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <div className="fw-semibold">{p.name}</div>
            <div className="text-muted small">
              £ {p.price.toFixed(2)}
            </div>
          </div>

          <button
            className="btn btn-primary btn-sm px-3"
            onClick={() => dispatch(addItem(p.id))}
          >
            Add
          </button>
        </li>
      ))}
    </ul>

    </div>
  );
}
