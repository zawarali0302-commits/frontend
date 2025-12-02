import { useEffect, useState } from "react";
import type { ProductListType } from "../types/ProductListType";
import AddProductFormComponent from "./AddProductFormComponent";
import ProductListTableComponent from "./ProductListTableComponent";




const ContainerComponent = () => {
    const [products, setProducts] = useState<ProductListType[]>([])
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("")

    const fetchData = async () => {

        try {
            setLoading(true);
            const response = await fetch("http://localhost:3000");
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching user:", error)
            setError("Error fetching user");
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const onAddProduct = (newProduct: ProductListType) => {
        setProducts((prev) => [...prev, newProduct]);
    }
    return (
        <div>
            <AddProductFormComponent data={products} onClick={onAddProduct} />

            {loading && <p>page is loading</p>}
            {error && <p className="text-red-800">There are some errors </p>}
            
            <ProductListTableComponent data={products} />
        </div>
    )
}

export default ContainerComponent
