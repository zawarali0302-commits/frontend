import type { ProductListType } from "../types/ProductListType";

interface ProductListTableComponentProps {
    data: ProductListType[];
}

const ProductListTableComponent = ({ data }: ProductListTableComponentProps) => {
    return (
        <div className="overflow-x-auto p-4">
            <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 border">Name</th>
                        <th className="px-4 py-2 border">Price</th>
                        <th className="px-4 py-2 border">Category</th>
                        <th className="px-4 py-2 border">Quantity</th>
                        <th className="px-4 py-2 border">Rating</th>
                    </tr>
                </thead>

                <tbody className="[&>tr:nth-child(even)]:bg-gray-200">
                    {data.map((d) => (
                        <tr key={d.id} className="hover:bg-gray-50 transition">
                            <td className="px-4 py-2 border">{d.name}</td>
                            <td className="px-4 py-2 border">${d.price}</td>
                            <td className="px-4 py-2 border">{d.category}</td>
                            <td className="px-4 py-2 border">{d.quantity}</td>
                            <td className="px-4 py-2 border">{d.rating}</td>
                        </tr>
                    ))}
                </tbody>
                
            </table>
        </div>
    );
};

export default ProductListTableComponent
