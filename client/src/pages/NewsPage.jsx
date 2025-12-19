import React from "react";

const NewsPage = () => {
    return (
    <div className="pt-24 container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6">Latest News</h1>
        <div className="bg-white p-6 shadow rounded-lg">
        <h2 className="text-xl font-bold">New Service Center Opened!</h2>
        <p className="text-gray-500">We are happy to announce a new location in Almaty.</p>
        </div>
    </div>
    );
};

export default NewsPage;