import axios from "axios";

const productApi = axios.create({
    baseURL: "/api/products",
    withCredentials: true,
})

export const createProduct = async (formData) => {

    try {
        const response = await productApi.post("/", formData)
        return response.data
    } catch (error) {
        console.error('Prouduct creation failed:', error.response?.data || error.message);
        throw error;
    }
}



export const getSellerProducts = async () => {
    try {
        const response = await productApi.get("/seller")
        return response.data
    } catch (error) {
        console.error('Fetching seller products failed:', error.response?.data || error.message);
        throw error;
    }
}