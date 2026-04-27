import { useState } from "react";

export default function Contact() {
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Message sent: ${message}`);
        setMessage("");
    };

    return (
        <div className="max-w-lg">
            <h1 className="text-2xl font-bold mb-4">Contact Us</h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div>
                    <label className="block mb-1">Message:</label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                        className="w-full border border-gray-300 rounded-lg outline-none py-2 px-3 resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                <button
                    type="submit"
                    className="w-fit bg-teal-500 hover:bg-teal-600 text-white font-medium px-6 py-2 rounded-lg transition-colors"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
}
