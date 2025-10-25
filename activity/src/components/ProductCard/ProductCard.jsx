import React from 'react'
import './ProductCard.css'

const ProductCard = ({ name, age, location }) => {
    return (
        <div className="profile-card">
            <div className="profile-avatar">
               
                <img
                    src="https://img.freepik.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80"
                    alt="avatar"
                    className="avatar-img"
                />
            </div>
            <div className="profile-info">
                <h2>{name}</h2>
                <p>Age: {age}</p>
                <p>Location: {location}</p>
            </div>
        </div>
    );
}

export default ProductCard