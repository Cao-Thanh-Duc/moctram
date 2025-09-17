import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

interface Translations {
  [key: string]: {
    vi: string;
    en: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.home': { vi: 'Trang chủ', en: 'Home' },
  'nav.products': { vi: 'Sản phẩm', en: 'Products' },
  'nav.about': { vi: 'Về chúng tôi', en: 'About Us' },
  'nav.contact': { vi: 'Liên hệ', en: 'Contact' },
  'nav.blog': { vi: 'Blog', en: 'Blog' },

  // Common
  'common.viewDetails': { vi: 'Xem chi tiết', en: 'View Details' },
  'common.addToCart': { vi: 'Thêm vào giỏ', en: 'Add to Cart' },
  'common.readMore': { vi: 'Đọc thêm', en: 'Read More' },
  'common.learnMore': { vi: 'Tìm hiểu thêm', en: 'Learn More' },
  'common.contact': { vi: 'Liên hệ', en: 'Contact' },
  'common.send': { vi: 'Gửi', en: 'Send' },
  'common.filter': { vi: 'Bộ lọc', en: 'Filter' },
  'common.price': { vi: 'Giá', en: 'Price' },
  'common.category': { vi: 'Danh mục', en: 'Category' },
  'common.rating': { vi: 'Đánh giá', en: 'Rating' },
  'common.showAll': { vi: 'Xem tất cả', en: 'Show All' },

  // Hero
  'hero.subtitle': { vi: 'Trầm hương tự nhiên cao cấp từ Việt Nam', en: 'Premium Natural Agarwood from Vietnam' },
  'hero.cta': { vi: 'Khám phá bộ sưu tập', en: 'Explore Collection' },

  // Brand
  'brand.title': { vi: 'Mộc Trầm Việt', en: 'Mộc Trầm Việt' },
  'brand.subtitle': { vi: 'Tinh hoa trầm hương Việt Nam', en: 'The Essence of Vietnamese Agarwood' },
  'brand.description': { 
    vi: 'Với hơn 15 năm kinh nghiệm trong ngành trầm hương, Mộc Trầm Việt tự hào là thương hiệu uy tín hàng đầu, mang đến những sản phẩm trầm hương tự nhiên cao cấp từ các vùng đất trầm nổi tiếng của Việt Nam.',
    en: 'With over 15 years of experience in the agarwood industry, Mộc Trầm Việt proudly stands as a leading trusted brand, bringing premium natural agarwood products from the famous agarwood regions of Vietnam.'
  },

  // Company
  'company.name': { 
    vi: 'CÔNG TY CỔ PHẦN ĐẦU TƯ VÀ PHÁT TRIỂN MỘC TRẦM VIỆT', 
    en: 'MOC TRAM VIET INVESTMENT AND DEVELOPMENT JOINT STOCK COMPANY' 
  },
  'company.taxCode': { vi: 'Mã số thuế: 5702200908', en: 'Tax Code: 5702200908' },
  'company.address': { 
    vi: 'Sun Square, dự án Ocean Park, phường Bai Chay, tỉnh Quảng Ninh, Việt Nam',
    en: 'Sun Square, Ocean Park Project, Bai Chay Ward, Quang Ninh Province, Vietnam'
  },

  // Philosophy
  'philosophy.title': { vi: 'Triết lý kinh doanh', en: 'Business Philosophy' },
  'philosophy.mission': { 
    vi: 'Sứ mệnh của chúng tôi là bảo tồn và phát huy giá trị văn hóa trầm hương Việt Nam, mang đến cho khách hàng những sản phẩm chất lượng cao nhất với sự chân thành và tận tâm.',
    en: 'Our mission is to preserve and promote the cultural value of Vietnamese agarwood, bringing customers the highest quality products with sincerity and dedication.'
  },

  // Products
  'products.featured': { vi: 'Sản phẩm nổi bật', en: 'Featured Products' },
  'products.categories': { vi: 'Danh mục sản phẩm', en: 'Product Categories' },
  'products.all': { vi: 'Tất cả sản phẩm', en: 'All Products' },
  'products.incense': { vi: 'Trầm hương', en: 'Agarwood Incense' },
  'products.bracelets': { vi: 'Vòng tay trầm', en: 'Agarwood Bracelets' },
  'products.burners': { vi: 'Bộ đốt trầm', en: 'Incense Burners' },
  'products.oil': { vi: 'Tinh dầu trầm', en: 'Agarwood Oil' },
  'products.powder': { vi: 'Bột trầm', en: 'Agarwood Powder' },
  'products.filters': { vi: 'Bộ lọc sản phẩm', en: 'Product Filters' },
  'products.priceRange': { vi: 'Khoảng giá', en: 'Price Range' },
  'products.minRating': { vi: 'Đánh giá tối thiểu', en: 'Minimum Rating' },

  // Certificates
  'certificates.title': { vi: 'Chứng nhận & Cam kết', en: 'Certificates & Guarantees' },
  'certificates.natural': { vi: '100% Tự nhiên', en: '100% Natural' },
  'certificates.quality': { vi: 'Chất lượng cao', en: 'Premium Quality' },
  'certificates.authentic': { vi: 'Chính hãng', en: 'Authentic' },
  'certificates.naturalDesc': { vi: 'Cam kết sản phẩm hoàn toàn từ thiên nhiên', en: 'Committed to 100% natural products' },
  'certificates.qualityDesc': { vi: 'Chất lượng được kiểm định nghiêm ngặt', en: 'Quality rigorously tested and certified' },
  'certificates.authenticDesc': { vi: 'Đảm bảo nguồn gốc xuất xứ rõ ràng', en: 'Guaranteed clear origin and authenticity' },

  // Blog
  'blog.title': { vi: 'Tin tức & Blog', en: 'News & Blog' },
  'blog.latest': { vi: 'Bài viết mới nhất', en: 'Latest Articles' },
  'blog.allPosts': { vi: 'Tất cả bài viết', en: 'All Posts' },

  // Achievements
  'achievements.title': { vi: 'Thành tựu của chúng tôi', en: 'Our Achievements' },
  'achievements.customers': { vi: 'Khách hàng', en: 'Customers' },
  'achievements.countries': { vi: 'Quốc gia', en: 'Countries' },
  'achievements.experience': { vi: 'Năm kinh nghiệm', en: 'Years Experience' },
  'achievements.products': { vi: 'Sản phẩm', en: 'Products' },

  // FAQ
  'faq.title': { vi: 'Câu hỏi thường gặp', en: 'Frequently Asked Questions' },

  // Footer
  'footer.company': { vi: 'Công ty', en: 'Company' },
  'footer.products': { vi: 'Sản phẩm', en: 'Products' },
  'footer.support': { vi: 'Hỗ trợ', en: 'Support' },
  'footer.follow': { vi: 'Theo dõi chúng tôi', en: 'Follow Us' },
  'footer.rights': { vi: 'Bản quyền thuộc về Mộc Trầm Việt', en: 'All rights reserved by Mộc Trầm Việt' },

  // About
  'about.title': { vi: 'Về Mộc Trầm Việt', en: 'About Mộc Trầm Việt' },
  'about.history': { vi: 'Lịch sử hình thành', en: 'Our History' },
  'about.team': { vi: 'Đội ngũ', en: 'Our Team' },
  'about.awards': { vi: 'Giải thưởng', en: 'Awards' },
  'about.vision': { vi: 'Tầm nhìn', en: 'Vision' },
  'about.mission': { vi: 'Sứ mệnh', en: 'Mission' },
  'about.values': { vi: 'Giá trị cốt lõi', en: 'Core Values' },

  // Contact
  'contact.title': { vi: 'Liên hệ với chúng tôi', en: 'Contact Us' },
  'contact.form': { vi: 'Gửi tin nhắn', en: 'Send Message' },
  'contact.info': { vi: 'Thông tin liên hệ', en: 'Contact Information' },
  'contact.name': { vi: 'Họ tên', en: 'Full Name' },
  'contact.email': { vi: 'Email', en: 'Email' },
  'contact.phone': { vi: 'Số điện thoại', en: 'Phone Number' },
  'contact.message': { vi: 'Tin nhắn', en: 'Message' },
  'contact.address': { vi: 'Địa chỉ', en: 'Address' },
  'contact.hours': { vi: 'Giờ làm việc', en: 'Business Hours' },
  'contact.hoursValue': { vi: 'Thứ 2 - Chủ nhật: 8:00 - 22:00', en: 'Monday - Sunday: 8:00 AM - 10:00 PM' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('vi');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};