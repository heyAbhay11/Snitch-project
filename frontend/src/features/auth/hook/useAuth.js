import { setUser, setloading, setError } from "../../state/auth.slice";
import { loginUser, registerUser } from "../service/auth.api";
import { useDispatch } from "react-redux"


export const useAuth = () => {

    const dispatch = useDispatch();


    async function handleRegister({ email, countryCode, contact, password, fullname, isSeller = false }) {
        try {
            const data = await registerUser(email, countryCode, contact, password, fullname, isSeller);
            dispatch(setUser(data));
        } catch (error) {
            throw error;
        }
    }

    
    async function handleLogin({ email, password }) {
        try {
            const data = await loginUser(email, password)
            dispatch(setUser(data))
        } catch (error) {
            throw error;
        }

    }


    return { handleRegister, handleLogin };




}
