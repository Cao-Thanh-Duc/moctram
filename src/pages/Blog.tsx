import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { blogPosts } from '../data/mockData';
import Button from '../components/ui/Button';

const Blog: React.FC = () => {
  const { language, t } = useLanguage();
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [postsRef, postsInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter posts based on search and category
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = searchQuery === '' || 
      post.title[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt[language].toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const categories = [
    { id: 'all', name: { vi: 'Tất cả', en: 'All' } },
    { id: 'guide', name: { vi: 'Hướng dẫn', en: 'Guide' } },
    { id: 'culture', name: { vi: 'Văn hóa', en: 'Culture' } },
    { id: 'health', name: { vi: 'Sức khỏe', en: 'Health' } },
    { id: 'market', name: { vi: 'Thị trường', en: 'Market' } }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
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
              {t('blog.title')}
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Khám phá những kiến thức bổ ích về trầm hương, từ cách nhận biết, sử dụng đến những câu chuyện văn hóa thú vị
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Search and Filter */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white rounded-2xl p-6 shadow-lg">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-primary/20 focus:border-gold-primary transition-colors duration-300"
                  placeholder="Tìm kiếm bài viết..."
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gold-gradient text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  {category.name[language]}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Blog Posts */}
        <motion.div
          ref={postsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={postsInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={postsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Featured Image */}
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title[language]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center text-sm text-text-muted mb-3 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <time>{formatDate(post.date)}</time>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    <span>{post.author}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-text-primary mb-3 line-clamp-2 group-hover:text-gold-primary transition-colors duration-300">
                  {post.title[language]}
                </h2>

                {/* Excerpt */}
                <p className="text-text-secondary mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt[language]}
                </p>

                {/* Read More */}
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="sm" icon={ArrowRight}>
                    {t('common.readMore')}
                  </Button>
                  
                  <div className="w-8 h-8 bg-gold-gradient rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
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
              Không tìm thấy bài viết
            </h3>
            <p className="text-text-muted mb-4">
              Thử từ khóa khác hoặc xóa bộ lọc để xem tất cả bài viết
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              Xóa bộ lọc
            </Button>
          </motion.div>
        )}

        {/* Load More Button */}
        {filteredPosts.length > 0 && filteredPosts.length >= 6 && (
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button variant="outline" size="lg">
              Xem thêm bài viết
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Blog;