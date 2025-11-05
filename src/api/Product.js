import axios from "axios";

const API_URL = 'https://dummyjson.com';
const PRODUCTS_PER_PAGE = 10;

export const getProducts = async (page = 1, category = "All") => {
  if (category === "All") {
    const skip = (page - 1) * PRODUCTS_PER_PAGE;
    const response = await axios.get(`${API_URL}/products?limit=${PRODUCTS_PER_PAGE}&skip=${skip}`);
    return response.data; 
  } else {
    const response = await axios.get(`${API_URL}/products/category/${category}`);
    return { 
      products: response.data.products, 
      total: response.data.products.length, 
      skip: 0, 
      limit: response.data.products.length
    };
  }
}

export const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data;
}

export const getCategories = async () => {
  const response = await axios.get(`${API_URL}/products/categories`);
  return response.data;
}

