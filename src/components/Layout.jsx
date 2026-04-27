import { Outlet, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Layout() {
    const { cart, changeQty, clearCart, totalItems, totalPrice } = useCart();

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <nav className="bg-teal-400 px-6 py-3 flex gap-6">
                <Link className="text-white font-medium" to="/">Home</Link>
                <Link className="text-white font-medium" to="/about">About</Link>
                <Link className="text-white font-medium" to="/contact">Contact</Link>
                <Link className="text-white font-medium" to="/products">Products</Link>
            </nav>

            <div className="flex flex-1">
                <div className="p-6 max-w-4xl w-full mx-auto">
                    <Outlet />
                </div>

                {totalItems > 0 && (
                    <div className="w-72 bg-white border-l flex flex-col shrink-0">
                        <div className="bg-teal-500 text-white font-bold px-4 py-3">
                            Cart ({totalItems})
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-4">
                            {cart.map((item) => (
                                <div key={item.id} className="border-b pb-3">
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <button
                                            onClick={() => changeQty(item.id, -1)}
                                            className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
                                        >
                                            −
                                        </button>
                                        <span>{item.qty}</span>
                                        <button
                                            onClick={() => changeQty(item.id, 1)}
                                            className="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="px-4 py-4 border-t">
                            <p className="font-bold mb-3">Total: ${totalPrice.toFixed(2)}</p>
                            <button className="w-full bg-teal-500 hover:bg-teal-600 text-white font-medium py-2 rounded-lg transition-colors mb-2">
                                Checkout
                            </button>
                            <button
                                onClick={clearCart}
                                className="w-full text-gray-400 hover:text-gray-600 text-sm"
                            >
                                Clear cart
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
