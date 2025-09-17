import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-text-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gold-gradient rounded-full flex items-center justify-center">
                <span className="text-white font-bold">M</span>
              </div>
              <div>
                <h3 className="text-lg font-bold bg-gold-gradient bg-clip-text text-transparent">
                  {t('brand.title')}
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('brand.description')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('nav.products')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('nav.blog')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.products')}</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('products.incense')}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('products.bracelets')}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('products.burners')}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  {t('products.oil')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('contact.info')}</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold-highlight mt-0.5 flex-shrink-0" />
                <p className="text-gray-400 text-sm">
                  {t('company.address')}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold-highlight" />
                <a href="tel:0918257568" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  0918 257 568
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold-highlight" />
                <a href="mailto:contact@moctramviet.com" className="text-gray-400 hover:text-gold-highlight transition-colors duration-300 text-sm">
                  contact@moctramviet.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 {t('company.name')}. {t('footer.rights')}.
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0">
            {t('company.taxCode')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;