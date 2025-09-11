import { createSlice } from "@reduxjs/toolkit";

const initialState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find(i => i.id === product.id);
      if (existing) existing.qty += 1;
      else state.items.push({ ...product, qty: 1 });
    },
    increment(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.qty += 1;
    },
    decrement(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) state.items = state.items.filter(i => i.id !== action.payload);
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
  },
});

export const { addToCart, increment, decrement, removeItem } = cartSlice.actions;
export default cartSlice.reducer;

