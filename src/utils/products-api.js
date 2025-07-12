import axios from "axios";
import { getBaseURL } from "../utils/apiConfig";

const BASE_URL = getBaseURL();
const SERVER_URL = `${BASE_URL}/admin-routes`;


export const getOrders = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/all-orders`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching orders.");
  }
};




export const getProductTypesByIds = async (ids) => {
  try {
    const response = await axios.get(`${SERVER_URL}/producttypes/bulk`, {
      params: { ids: ids.join(',') },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Error fetching product types.');
  }
};




export const getOrderItemsByOrderId = async (orderId) => {
  try {
    const response = await axios.get(`${SERVER_URL}/order-items/${orderId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching orders.");
  }
};




// export const getOrderItemsByOrderId = async () => {
//   try {
//     const response = await axios.get(`${SERVER_URL}/all-orders`);
//     return response.data;
//   } catch (error) {
//     throw new Error(error.response?.data?.message || "Error fetching orders.");
//   }
// };

export const updateOrderStatus = async (orderId, status) => {
  try {
    const { data } = await axios.patch(`${SERVER_URL}/orders/${orderId}/status`,
      { status }
    );
    return data;
  } catch (error) {
    throw new Error(
      error?.response?.data?.error ||
      'Error updating order status. Please try again.'
    );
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
  // console.log(id);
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


export const getCategories = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/categories`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching categories.");
  }
};


export const updateCategory = async (values) => {
  try {
    const formData = new FormData();
    if (values.categoryImage) {
      formData.append("categoryImage", values.categoryImage);
    }
    formData.append("category_name", values.categoryName);
    formData.append("description", values.description);

    const response = await axios.put(`${SERVER_URL}/update-category/${values.categoryId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error updating category.");
  }
};

export const updateBundle = async (values) => {
  try {
    const formData = new FormData();
    if (values.bundleImage) {
      formData.append("bundleImage", values.bundleImage);
    }
    formData.append("bundle_name", values.bundleName);
    formData.append("description", values.description);

    const response = await axios.put(`${SERVER_URL}/bundle/update-bundle/${values.bundleId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error updating bundle.");
  }
};









export const deleteCategory = async (id) => {
  try {
    const response = await axios.delete(`${SERVER_URL}/delete-category/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error deleting category.");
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



export const getProducts = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/all-products`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};








export const createBundle = async (values) => {
  try {
    const formData = new FormData();
    
    formData.append("bundleImage", values.bundleImage);
    formData.append("bundle_name", values.name);
    formData.append("description", values.description);
    // console.log("values: ", values);
    const response = await axios.post(`${SERVER_URL}/bundle/create-bundle`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};


export const getBundles = async () => {
  try {
    const response = await axios.get(`${SERVER_URL}/all-bundles`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};

export const addBundleItem = async (values) => {
  try {
    const response = await axios.post(`${SERVER_URL}/bundle/add-bundle-item`, {
      bundle_id: values.bundle_id,
      type_id: values.type_id,
      quantity: values.quantity,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error adding bundle item.");
  }
};


export const updateBundleItem = async (values) => {
  try {
    const formData = new FormData();
    formData.append("bundle_id", values.bundleId);
    formData.append("bundle_item_id", values.bundleItemId);
    formData.append("quantity", values.quantity);
    const response = await axios.put(`${SERVER_URL}/bundle/update-bundle-item`, formData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error updating bundle.");
  }
};

export const deleteBundleItem = async (id) => {
  try {
    const response = await axios.delete(`${SERVER_URL}/bundle/delete-bundle-item/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error deleting product.");
  }
};




export const getBundleItemsByBundleId = async (bundleId) => {
  try {
    const response = await axios.get(`${SERVER_URL}/bundle/${bundleId}/items`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};

export const searchProductTypes = async (query) => {
  try {
    const response = await axios.get(`${SERVER_URL}/producttypes/search/${query}`);
    return response.data.items;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error searching product types.");
  }
};
















export const updateProduct = async (values) => {
  try {
    const formData = new FormData();
    if (values.productImage) {
      formData.append("productImage", values.productImage);
    }
    formData.append("category_id", values.category_id);
    formData.append("name", values.name);
    formData.append("local_name", values.localName);
    formData.append("description", values.description);

    const response = await axios.put(`${SERVER_URL}/update-product/${values.productId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error updating product.");
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await axios.delete(`${SERVER_URL}/delete-product/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error deleting product.");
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
    formData.append("price", values.price);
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


export const getProductTypesByProductId = async (productId) => {
  try {
    const response = await axios.get(`${SERVER_URL}/producttypes/${productId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching products.");
  }
};

export const getProductTypesByTypeId = async (typeId) => {
  try {
    const response = await axios.get(`${SERVER_URL}/bundle/producttypes/${typeId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching item.");
  }
};

export const getBillingAddressById = async (userId) => {
  try {
    const response = await axios.get(`${SERVER_URL}/billingaddress/${userId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error fetching address.");
  }
};



export const updateProductType = async (typeId, values) => {
  try {
    const formData = new FormData();
    if (values.typeImage) {
      formData.append("typeImage", values.typeImage);
    }
    formData.append("name", values.name);
    formData.append("sku", values.sku);
    formData.append("discount", values.discount);
    formData.append("local_name", values.localName);
    formData.append("unit", values.unit);
    formData.append("quantity", values.quantity);
    formData.append("price", values.price);

    // console.log("formData: ", formData);

    const response = await axios.put(`${SERVER_URL}/update-producttype/${typeId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error updating product type.");
  }
};


export const deleteProductType = async (id) => {
  try {
    const response = await axios.delete(`${SERVER_URL}/delete-producttype/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Error deleting product type.");
  }
};


export const toggleAvailability = async (table, id) => {
  try {
    const response = await axios.patch(`${SERVER_URL}/availability/${table}/${id}`);
    return response.data; // returns { id, table, newAvailability }
  } catch (error) {
    throw new Error(error.response?.data?.error || "Error toggling availability.");
  }
};









// AUTH 

// export const adminLogin = async (payload) => {
//   try {
//     const response = await axios.post(`${SERVER_URL}/admin-login`, payload);
//     if (response.data.token) {
//       sessionStorage.setItem('isAuthenticated', 'true');
//       // sessionStorage.setItem('token', JSON.stringify(response.data.token));
//       sessionStorage.setItem('admin', JSON.stringify(response.data.admin));
//     }
//     return response.data;
//   } catch (error) {
//     if (error.response && error.response.data) {
//       throw new Error(error.response.data.message || 'Error logging in');
//     } else {
//       throw new Error('Error logging in');
//     }
//   }
// };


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

