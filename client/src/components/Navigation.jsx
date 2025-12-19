import React from 'react';
import { Link } from "react-router-dom";

const Navigation = ({ title, link }) => {
    return (
        <Link to={link} className="hover:text-blue-400 transition-colors">
            {title}
        </Link>
    );
};

export default Navigation;