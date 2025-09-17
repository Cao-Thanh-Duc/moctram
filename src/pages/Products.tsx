import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Filter, Search, SlidersHorizontal, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { products, categories } from '../data/mockData';
import ProductCard from '../components/ui/ProductCard';
import Button from '../components/ui/Button';

const Products: React.FC = () => {
  const { language, t } = useLanguage();
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [filterRef, filterInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [productsRef, productsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [minRating, setMinRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesRating = product.rating >= minRating;
      const matchesSearch = searchQuery === '' || 
        product.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description[language].toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesPrice && matchesRating && matchesSearch;
    });
  }, [selectedCategory, priceRange, minRating, searchQuery, language]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <section className="pt-24 pb-12 bg-gradient-to-b from-background-primary to-white" ref={headerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              {t('nav.products')}
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Khám phá bộ sưu tập trầm hương cao cấp được tuyển chọn kỹ lưỡng từ các vùng đất trầm nổi tiếng Việt Nam
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filter Sidebar */}
          <motion.aside
            className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}
            ref={filterRef}
            initial={{ opacity: 0, x: -30 }}
            animate={filterInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-text-primary mb-6 flex items-center">
                <Filter className="w-5 h-5 mr-2" />
                {t('products.filters')}
              </h3>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Tìm kiếm
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-primary/20 focus:border-gold-primary transition-colors duration-300"
                    placeholder="Tìm sản phẩm..."
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-secondary mb-3">
                  {t('common.category')}
                </label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors duration-300 ${
                        selectedCategory === category.id
                          ? 'bg-gold-gradient text-white'
                          : 'text-text-secondary hover:bg-gray-50'
                      }`}
                    >
                      {category.name[language]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-secondary mb-3">
                  {t('products.priceRange')}
                </label>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="5000000"
                    step="100000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-text-muted">
                    <span>{formatPrice(0)}</span>
                    <span>{formatPrice(priceRange[1])}</span>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-text-secondary mb-3">
                  {t('products.minRating')}
                </label>
                <div className="space-y-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setMinRating(rating)}
                      className={`flex items-center w-full px-4 py-2 rounded-lg transition-colors duration-300 ${
                        minRating === rating
                          ? 'bg-gold-gradient text-white'
                          : 'text-text-secondary hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < rating ? 'text-gold-highlight fill-current' : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="ml-2">
                        {rating === 0 ? 'Tất cả' : `${rating}+ sao`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Mobile Filter Toggle & Results Count */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-text-secondary">
                Hiển thị {filteredProducts.length} sản phẩm
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                icon={SlidersHorizontal}
                className="lg:hidden"
              >
                Bộ lọc
              </Button>
            </div>

            {/* Products */}
            <motion.div
              ref={productsRef}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={productsInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
            >
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>

            {/* No Results */}
            {filteredProducts.length === 0 && (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Search className="w-8 h-8 text-text-muted" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  Không tìm thấy sản phẩm
                </h3>
                <p className="text-text-muted mb-4">
                  Thử điều chỉnh bộ lọc để tìm thấy sản phẩm phù hợp
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory('all');
                    setPriceRange([0, 5000000]);
                    setMinRating(0);
                    setSearchQuery('');
                  }}
                >
                  Xóa bộ lọc
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c3922e 0%, #e7b713 100%);
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #c3922e 0%, #e7b713 100%);
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
};

export default Products;