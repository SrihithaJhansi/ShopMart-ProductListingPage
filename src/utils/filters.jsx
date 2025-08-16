export const filterProducts = (products, filters) => {
  return products.filter(product => {
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      const matchesSearch = 
        product.title.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower);
      
      if (!matchesSearch) return false;
    }

    // Category filter
    if (filters.categories.length > 0) {
      if (!filters.categories.includes(product.category)) return false;
    }

    // Price range filter
    if (filters.minPrice > 0 && product.price < filters.minPrice) return false;
    if (filters.maxPrice > 0 && product.price > filters.maxPrice) return false;

    return true;
  });
};