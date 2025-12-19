import React from 'react';
import { Link } from "react-router-dom";

const ProfileButton = () => {
    return (
        <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors">
            Account
        </Link>
    );
};

export default ProfileButton;