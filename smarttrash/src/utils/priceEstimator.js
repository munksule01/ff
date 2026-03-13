// Simple price estimation based on waste amount
// In a real implementation, this could use image analysis
// For now, it provides community-informed price ranges

export const estimatePrice = (wasteSize = 'medium') => {
  const priceRanges = {
    small: { min: 15, max: 25, description: '1-2 bags' },
    medium: { min: 25, max: 40, description: '3-5 bags' },
    large: { min: 40, max: 60, description: '6+ bags' }
  };

  return priceRanges[wasteSize] || priceRanges.medium;
};

// Format price in Ghana Cedis
export const formatPrice = (amount) => {
  return `GHS ${amount}`;
};

// Get price range string
export const getPriceRangeString = (wasteSize) => {
  const range = estimatePrice(wasteSize);
  return `${formatPrice(range.min)} - ${formatPrice(range.max)}`;
};
