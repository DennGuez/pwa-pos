import { defineStore } from "pinia";
// import ProductService from '~/services/ProductService.js';

export const useProductsStore = defineStore("products", {
  state: () => ({
    items: [],
    item: {},
    loading: false,
  }),
  actions: {
    // async fetchProducts() {
    //   this.loading = true;
    //   const { data } = await ProductService.getProducts();
    //   this.items = data;
    //   this.loading = false;
    // },
    // async fetchProduct($id) {
    //   this.loading = true;
    //   const { data } = await ProductService.getProduct($id);
    //   this.item = data;
    //   this.loading = false;
    // }
  },
});
