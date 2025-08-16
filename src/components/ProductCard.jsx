import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Button } from './ui/Button';

export const ProductCard = ({ product }) => {
  const handleAddToCart = () => {
    // Mock add to cart functionality
    alert(`Added ${product.title} to cart!`);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-black text-black" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 fill-gray-400 text-black" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-300 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-black mb-2 line-clamp-2 min-h-[3.5rem]">
          {product.title}
        </h3>
        
        <p className="text-2xl font-bold text-black mb-2">
          ${product.price.toFixed(2)}
        </p>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center mr-2">
            {renderStars(product.rating.rate)}
          </div>
          <span className="text-sm text-gray-600">
            ({product.rating.count} reviews)
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <Button
          onClick={handleAddToCart}
          variant="primary"
          className="w-full"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
};