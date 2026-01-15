import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
type BasketState = {
  items: Record<string, number>;
};

const initialState: BasketState = {
  items: {},
};

const basketSlice = createSlice({
  name: "basket",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<string>) {
      state.items[action.payload] =
        (state.items[action.payload] ?? 0) + 1;
    },

    removeItem(state, action: PayloadAction<string>) {
      delete state.items[action.payload];
    },

    increase(state, action: PayloadAction<string>) {
      state.items[action.payload] =
        (state.items[action.payload] ?? 0) + 1;
    },

    decrease(state, action: PayloadAction<string>) {
      const current = state.items[action.payload];
      if (current && current > 1) {
        state.items[action.payload] = current - 1;
      }
    },
  },
});

export const {
  addItem,
  removeItem,
  increase,
  decrease,
} = basketSlice.actions;

export default basketSlice.reducer;