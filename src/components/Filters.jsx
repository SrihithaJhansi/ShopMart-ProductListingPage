import React, { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { productsApi } from '../services/api';

export const Filters = ({ filters, onFiltersChange }) => {
  const [categories, setCategories] = useState([]);
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesData = await productsApi.getCategories();
        setCategories(categoriesData);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleCategoryChange = (category, checked) => {
    const updatedCategories = checked
      ? [...localFilters.categories, category]
      : localFilters.categories.filter(c => c !== category);

    setLocalFilters(prev => ({
      ...prev,
      categories: updatedCategories,
    }));
  };

  const handlePriceChange = (field, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [field]: value === '' ? 0 : parseFloat(value),
    }));
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      categories: [],
      minPrice: 0,
      maxPrice: 0,
      searchTerm: filters.searchTerm, // Keep search term
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  return (
    <aside className="w-full lg:w-64 bg-white p-6 rounded-lg border border-gray-300 h-fit">
      <h2 className="text-xl font-semibold mb-6 text-black">Filters</h2>
      
      {/* Categories */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-3 text-black">Categories</h3>
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={localFilters.categories.includes(category)}
                onChange={(e) => handleCategoryChange(category, e.target.checked)}
                className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
              />
              <span className="text-sm text-black capitalize">{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-3 text-black">Price Range</h3>
        <div className="flex space-x-2">
          <Input
            type="number"
            placeholder="Min"
            value={localFilters.minPrice || ''}
            onChange={(e) => handlePriceChange('minPrice', e.target.value)}
            className="text-sm"
          />
          <span className="self-center text-black">-</span>
          <Input
            type="number"
            placeholder="Max"
            value={localFilters.maxPrice || ''}
            onChange={(e) => handlePriceChange('maxPrice', e.target.value)}
            className="text-sm"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button onClick={applyFilters} className="w-full">
          Apply Filters
        </Button>
        <Button onClick={clearFilters} variant="outline" className="w-full">
          Clear Filters
        </Button>
      </div>
    </aside>
  );
};