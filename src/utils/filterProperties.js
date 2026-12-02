export function filterProperties(list, { listingMode, searchQuery, filters }) {
  return list.filter((p) => {
    if (listingMode && p.listingType !== listingMode) return false;

    if (searchQuery?.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const hay = `${p.title} ${p.address} ${p.city} ${p.state} ${p.zip} ${p.neighborhood?.name || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    if (filters.minPrice && p.price < Number(filters.minPrice)) return false;
    if (filters.maxPrice && p.price > Number(filters.maxPrice)) return false;

    if (filters.beds && filters.beds !== 'Any') {
      const minBeds = parseInt(filters.beds, 10);
      if (p.beds < minBeds) return false;
    }

    if (filters.baths && filters.baths !== 'Any') {
      const minBaths = parseFloat(filters.baths);
      if (p.baths < minBaths) return false;
    }

    if (filters.propertyType && filters.propertyType !== 'All') {
      if (p.propertyType !== filters.propertyType) return false;
    }

    if (filters.minSqft && p.sqft < Number(filters.minSqft)) return false;
    if (filters.minLot && p.lotSize < Number(filters.minLot)) return false;
    if (filters.yearBuilt && p.yearBuilt < Number(filters.yearBuilt)) return false;

    if (filters.parking && filters.parking !== 'Any') {
      const minParking = parseInt(filters.parking, 10);
      if (p.parking < minParking) return false;
    }

    if (filters.pool && !p.pool) return false;
    if (filters.petFriendly && !p.petFriendly) return false;

    return true;
  });
}

export function sortProperties(list, sortBy) {
  const copy = [...list];
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'sqft-desc':
      return copy.sort((a, b) => b.sqft - a.sqft);
    case 'newest':
    default:
      return copy.sort((a, b) => b.yearBuilt - a.yearBuilt);
  }
}
