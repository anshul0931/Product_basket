import { describe, it, expect } from "vitest";
import basketReducer, {
  addItem,
  increase,
  decrease,
  removeItem,
} from "./basketSlice";

describe("basketSlice", () => {
  it("should return initial state", () => {
    const state = basketReducer(undefined, { type: "unknown" });
    expect(state.items).toEqual({});
  });

  it("should add item to basket", () => {
    const state = basketReducer({ items: {} }, addItem("bread"));
    expect(state.items.bread).toBe(1);
  });

  it("should increase item quantity", () => {
    const state = basketReducer(
      { items: { bread: 1 } },
      increase("bread")
    );
    expect(state.items.bread).toBe(2);
  });

  it("should decrease item quantity but not below 1", () => {
    const state = basketReducer(
      { items: { bread: 1 } },
      decrease("bread")
    );
    expect(state.items.bread).toBe(1);
  });

  it("should remove item from basket", () => {
    const state = basketReducer(
      { items: { bread: 2 } },
      removeItem("bread")
    );
    expect(state.items.bread).toBeUndefined();
  });
});
