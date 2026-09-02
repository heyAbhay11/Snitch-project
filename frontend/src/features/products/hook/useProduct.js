import { createProduct, getSellerProducts } from "../services/product.api"
import { setSellerProducts } from "../../state/product.slice"
import { useDispatch } from "react-redux"

export const useProduct = () => {

    const dispatch = useDispatch();

    async function handleCreateProduct(fromData) {
        try {
            const data = await createProduct(fromData)
            return data.product
        } catch (error) {
            throw error;
        }
    }

    async function handleGetSellerProducts() {
        try {
            const data = await getSellerProducts()
            dispatch(setSellerProducts(data.products))
            return data.products
        }
        catch (error) {
            throw error;
        }
    }

    return {handleCreateProduct, handleGetSellerProducts}
}
