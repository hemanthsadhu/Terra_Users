import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import dogfood from '../assets/dogFood.png';
import decoratioPlants from "../assets/decoratioPlants.png";
import birdcage from '../assets/birdsNest.png';
import dogToy from '../assets/dogToy.png';
import AuariumBox from '../assets/AuariumBox.png';
import ReptailFood from '../assets/ReptailFood.png';
import catFood from '../assets/catFood.png';
import fetrilizersPlants from '../assets/fetrilizersPlants.png';

const ProductCard = ({ product, onClick }) => {
    const { name, price, image, rating } = product;


    const renderStars = (rating) => {
        let stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <FaStar key={i} className={`text-yellow-500 ${i < rating ? 'fill-current' : 'text-gray-300'}`} />
            );
        }
        return stars;
    };

    return (
        <>
            <div className="max-w-xs text-center rounded overflow-hidden shadow-lg bg-white m-4 cursor-pointer" onClick={() => onClick(product.id)}>
                <img className="w-70 h-56 object-cover" src={image} alt={name} />
                <div className="p-4">
                    <h2 className="font-semibold text-lg">{name}</h2>
                    <p className="text-sm text-gray-500">{price}</p>
                    <div className="flex justify-center items-center">
                        {renderStars(rating)}
                    </div>
                </div>
            </div>
        </>
    );
};

const ProductList = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const products = [
        {
            name: "Organic Dog Food",
            price: 290.0,
            rating: 4,
            image: dogfood,
        },
        {
            name: "Feeding for plants",
            price: 250.0,
            rating: 5,
            image: decoratioPlants,
        },
        {
            name: "Bird cage",
            price: 300.0,
            rating: 4,
            image: birdcage
        },
        {
            name: "Electric Dog toy",
            price: 100.0,
            rating: 5,
            image: dogToy,
        },
        {
            name: "Aquarium Box",
            price: 1500.0,
            rating: 5,
            image: AuariumBox,
        },
        {
            name: "Reptile Food",
            price: 700.0,
            rating: 4,
            image: ReptailFood,
        },
        {
            name: "Cat Feeding Bowls",
            price: 100.0,
            rating: 4,
            image: catFood
        },
        {
            name: "Fertilization for plants",
            price: 50.0,
            rating: 4,
            image: fetrilizersPlants
        }
    ];

    const handleCardClick = (productId) => {
        const product = products.find((prod) => prod.id === productId);
        setSelectedProduct(product);
    };

    return (
        <div className="flex flex-wrap justify-center">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} onClick={handleCardClick} />
            ))}
            {selectedProduct && (
                <div className="modal">
                    <h2>{selectedProduct.name}</h2>
                </div>
            )}
        </div>
    );
};

export default ProductList;
