import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Leaf, Award, Heart, Shield } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const BrandSection: React.FC = () => {
  const { t } = useLanguage();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const features = [
    {
      icon: Leaf,
      title: { vi: '100% Tự nhiên', en: '100% Natural' },
      description: { vi: 'Sản phẩm từ thiên nhiên, không hóa chất', en: 'Natural products without chemicals' }
    },
    {
      icon: Award,
      title: { vi: 'Chất lượng cao', en: 'Premium Quality' },
      description: { vi: 'Được chứng nhận và kiểm định chặt chẽ', en: 'Certified and rigorously tested' }
    },
    {
      icon: Heart,
      title: { vi: 'Uy tín', en: 'Trustworthy' },
      description: { vi: 'Hơn 15 năm kinh nghiệm trong ngành', en: 'Over 15 years of industry experience' }
    },
    {
      icon: Shield,
      title: { vi: 'Đảm bảo chất lượng', en: 'Quality Guarantee' },
      description: { vi: 'Cam kết hoàn tiền 100% nếu không hài lòng', en: '100% money back guarantee if not satisfied' }
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            {t('brand.title')}
          </h2>
          <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
            {t('brand.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/6207708/pexels-photo-6207708.jpeg"
                alt="Agarwood crafting process"
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div 
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-gradient rounded-3xl flex items-center justify-center shadow-xl"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-center text-white">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-sm">Năm</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
                {t('philosophy.title')}
              </h3>
              <p className="text-text-secondary leading-relaxed">
                {t('philosophy.mission')}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <div className="w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-1">
                      {feature.title.vi}
                    </h4>
                    <p className="text-text-muted text-sm">
                      {feature.description.vi}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandSection;