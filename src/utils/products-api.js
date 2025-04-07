import axios from "axios";
import { getBaseURL } from "../utils/apiConfig";

const BASE_URL = getBaseURL();
const SERVER_URL = `${BASE_URL}/admin-routes`;

export const getProducts = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/all-products`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};
export const getOrders = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/all-orders`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching orders.");
  }
};


export const getProductTypesByProductId = async (productId) => {
  try {
    const response = await axios.get(`${SERVER_URL}/producttypes/${productId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};

export const getCategories = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/categories`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching categories.");
  }
};

export const getHomeStats = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/home-stats`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching stats.");
  }
};

export const getProductsStats = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/products-stats`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching stats.");
  }
};

export const getReportStats = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/report-stats`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching stats.");
  }
};

export const getRevenueForLast30Days = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/revenue-last-30-days`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching stats.");
  }
};

export const getOrdersStats = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/orders-stats`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching orders.");
  }
};


// USER STATS

export const getUserStats = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/user-stats`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching user stats.");
  }
};
export const getUserAcquisitionLast30Days = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/user-acquisition`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching user acquisition stats.");
  }
};
export const getAllUsers = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/all-users`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching all users.");
  }
};


export const getAdminDetails = async (id) => {
  console.log(id);
  try {
    const response = await axios.get(`${SERVER_URL}/admin-details/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching admin.");
  }
};







export const createCategory = async (values) => {
  try {
    const formData = new FormData();
    
    formData.append("categoryImage", values.categoryImage);
    formData.append("category_name", values.categoryName);
    formData.append("description", values.description);
    // console.log("values: ", values); return;
    const response = await axios.post(`${SERVER_URL}/create-category`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};

export const addProduct = async (values) => {
  try {
    const formData = new FormData();
    
    formData.append("productImage", values.productImage);
    formData.append("name", values.name);
    formData.append("local_name", values.localName);
    formData.append("description", values.description);
    formData.append("category_id", values.category_id);
    // console.log("values: ", values);
    const response = await axios.post(`${SERVER_URL}/add-product`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",  // This is optional, Axios will set it automatically for FormData
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};

export const addProductTypes = async (values) => {
  try {
    const formData = new FormData();
    
    formData.append("product_id", values.product_id);
    formData.append("productImage", values.productImage);
    formData.append("name", values.name);
    formData.append("local_name", values.localName);
    formData.append("unit", values.unit);
    // console.log("values: ", values); return;
    
    const response = await axios.post(`${SERVER_URL}/add-product-type`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};




// AUTH 

export const adminLogin = async (payload) => {
  try {
    const response = await axios.post(`${SERVER_URL}/admin-login`, payload);
    if (response.data.token) {
      sessionStorage.setItem('isAuthenticated', 'true');
      // sessionStorage.setItem('token', JSON.stringify(response.data.token));
      sessionStorage.setItem('admin', JSON.stringify(response.data.admin));
    }
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Error logging in');
    } else {
      throw new Error('Error logging in');
    }
  }
};


export const updateProfile = async (values) => {
  try {
    const formData = new FormData();

    formData.append("profileImage", values.profileImage);
    formData.append("first_name", values.firstName);
    formData.append("last_name", values.lastName);
    formData.append("admin_id", values.adminId);
    // console.log("values: ", values);
    const response = await axios.post(`${SERVER_URL}/update-admin-profile`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error saving details.");
  }
};

export const adminLogout = () => {
  sessionStorage.removeItem('isAuthenticated');
  sessionStorage.removeItem('authToken');
  window.location.reload();
};

