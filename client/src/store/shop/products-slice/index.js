import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  productList: [],
  productDetails: null,
};

// ✅ FIXED FETCH FILTERED PRODUCTS
export const fetchAllFilteredProducts = createAsyncThunk(
  "/products/fetchAllProducts",
  async ({ filterParams, sortParams }) => {
    try {
      let query = "";

      // 🔥 FIX: convert array → string
      if (filterParams?.category) {
        const category = Array.isArray(filterParams.category)
          ? filterParams.category[0]
          : filterParams.category;

        query += `category=${category}`;
      }

      // 🔥 ADD SORT PARAM
      if (sortParams) {
        query += `${query ? "&" : ""}sortBy=${sortParams}`;
      }

      console.log("FINAL QUERY:", query);

      const result = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/shop/products/get?${query}`
      );

      return result?.data;
    } catch (error) {
      console.log(error);
      return { data: [] };
    }
  }
);

// ✅ FETCH PRODUCT DETAILS
export const fetchProductDetails = createAsyncThunk(
  "/products/fetchProductDetails",
  async (id) => {
    try {
      const result = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/shop/products/get/${id}`
      );

      return result?.data;
    } catch (error) {
      console.log(error);
      return { data: null };
    }
  }
);

const shoppingProductSlice = createSlice({
  name: "shoppingProducts",
  initialState,
  reducers: {
    setProductDetails: (state) => {
      state.productDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🔄 FETCH ALL PRODUCTS
      .addCase(fetchAllFilteredProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllFilteredProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productList = action.payload?.data || [];
      })
      .addCase(fetchAllFilteredProducts.rejected, (state) => {
        state.isLoading = false;
        state.productList = [];
      })

      // 🔄 FETCH PRODUCT DETAILS
      .addCase(fetchProductDetails.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productDetails = action.payload?.data || null;
      })
      .addCase(fetchProductDetails.rejected, (state) => {
        state.isLoading = false;
        state.productDetails = null;
      });
  },
});

export const { setProductDetails } = shoppingProductSlice.actions;

export default shoppingProductSlice.reducer;