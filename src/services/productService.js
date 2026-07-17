import api from "../api/axios";
import ENDPOINTS from "../api/endpoints";

// Get All Products
export const getProducts = async () => {
  try {
    const response = await api.get(ENDPOINTS.PRODUCTS);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Get Categories
export const getCategories = async () => {
  try {
    const response = await api.get(ENDPOINTS.CATEGORY_LIST);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Get Products By Category
export const getCategoryProducts = async (category) => {
  try {
    const response = await api.get(
      `${ENDPOINTS.CATEGORY_PRODUCTS}/${category}`
    );

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Get Single Product
export const getSingleProduct = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};