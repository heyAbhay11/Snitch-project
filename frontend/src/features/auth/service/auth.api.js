import axios from "axios";

const authApi = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true,
})

export const registerUser = async (email, countryCode, contact, password, fullname, isSeller) => {
    try {
        const response = await authApi.post("/register", { email, countryCode, contact, password, fullname, isSeller });
        return response.data;
    } catch (error) {
        console.error('Registration failed:', error.response?.data || error.message);
        throw error;
    }
}


export const loginUser = async (email, password) => {
    try {
        const response = await authApi.post('/login', { email, password })
        return response.data;

    } catch (error) {
        console.error('Login failed:', error.response?.data || error.message);
        throw error;
    }
}


export default authApi;