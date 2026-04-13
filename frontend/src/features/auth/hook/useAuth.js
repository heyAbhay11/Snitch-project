import { setUser, setloading, setError } from "../state/auth.slice";
import { registerUser } from "../service/auth.api";
import { useDispatch } from "react-redux"

export const useAuth = () => {

    const dspatch = useDispatch();


    async function handleRegister({ email, contact, password, fullname, isSeller = false }) {
        try {
            const data = await registerUser(email, contact, password, fullname, isSeller);
            disp(setUser(data));
        } catch (error) {
            throw error;
        }
    }

    return { handleRegister };
}
