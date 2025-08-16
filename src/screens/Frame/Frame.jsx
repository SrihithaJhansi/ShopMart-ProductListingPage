import React, { useState, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '../../contexts/AuthContext';
import { Header } from '../../components/Header';
import { Filters } from '../../components/Filters';
import { ProductGrid } from '../../components/ProductGrid';
import { useProducts } from '../../hooks/useProducts';
import { filterProducts } from '../../utils/filters';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
});

const ProductListingPage = () => {
  const { data: products = [], isLoading, error } = useProducts();
  const [filters, setFilters] = useState({
    categories: [],
    minPrice: 0,
    maxPrice: 0,
    searchTerm: '',
  });

  const filteredProducts = useMemo(() => {
    return filterProducts(products, filters);
  }, [products, filters]);

  const handleSearchChange = (searchTerm) => {
    setFilters(prev => ({ ...prev, searchTerm }));
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-semibold text-black mb-2">Something went wrong</h2>
          <p className="text-gray-500">Failed to load products. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header searchTerm={filters.searchTerm} onSearchChange={handleSearchChange} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <Filters filters={filters} onFiltersChange={handleFiltersChange} />
          <ProductGrid products={filteredProducts} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
};

export const Frame = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ProductListingPage />
      </AuthProvider>
    </QueryClientProvider>
  );
};