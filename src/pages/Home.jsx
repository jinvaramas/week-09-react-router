import { Link, useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate("/about");

    };

    return (
        <div className="text-center">
            <h1 className="text-3xl font-bold mb-6">Home Page</h1>
            <div className="flex justify-center gap-4">
                <button
                    onClick={handleNavigate}
                    className="bg-teal-500 hover:bg-teal-600 text-white font-medium px-6 py-2 rounded-lg transition-colors"
                >
                    Go to About
                </button>
                <Link
                    to="/contact"
                    className="bg-indigo-500 hover:bg-indigo-600 text-white font-medium px-6 py-2 rounded-lg transition-colors"
                >
                    Go to Contact
                </Link>
            </div>
        </div>
        );
    }