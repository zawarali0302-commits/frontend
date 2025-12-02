import { useForm } from "react-hook-form";
import type { ProductListType } from "../types/ProductListType";
interface AddProductFormComponentProps {
    data: ProductListType[];
    onClick: (newUser: ProductListType) => void;
}
const AddProductFormComponent = ({ data, onClick }: AddProductFormComponentProps) => {
    const { register, handleSubmit } = useForm<ProductListType>();


    const handleOnClick = (item: ProductListType) => {
        onClick(item);

    }

    return (
        <div>
            <h1 className="flex justify-center text-2xl font-bold mb-4 center">Add Product</h1>
            <form onSubmit={handleSubmit(handleOnClick)} className="max-w-md mx-auto p-4 border border-gray-300 rounded-lg">
                <h1>Name</h1>
                <input {...register("name", { required: true })} placeholder="Product Name" autoComplete="name" className="border border-gray-300 p-2 rounded mb-2 w-full" />
                <h1>Price</h1>
                <input {...register("price", { required: true })} placeholder="e.g., 300" autoComplete="off" className="border border-gray-300 p-2 rounded mb-2 w-full" />
                <h1>Category</h1>
                <select {...register("category")} autoComplete="off" className="border border-gray-300 p-2 rounded mb-2 w-full">


                    {data.map((cat) => (
                        <option key={cat.id} value={cat.category}>{cat.category}</option>
                    ))}

                </select>

                <h1>Quantity</h1>
                <input {...register("quantity", { required: true })} placeholder="e.g; 10" autoComplete="off" className="border border-gray-300 p-2 rounded mb-2 w-full" />
                <h1>Rating</h1>
                <input {...register("rating", { required: true })} placeholder="Rating" autoComplete="off" className="border border-gray-300 p-2 rounded mb-2 w-full" />
                <button type="submit" className="bg-blue-500 text-white p-2 rounded">Add Product</button>
            </form>
        </div>
    )
}

export default AddProductFormComponent
