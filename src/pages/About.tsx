import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Users, Target, Heart, Leaf, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [historyRef, historyInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [teamRef, teamInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [awardsRef, awardsInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const coreValues = [
    {
      icon: Heart,
      title: 'Chất lượng',
      description: 'Cam kết mang đến sản phẩm trầm hương chất lượng cao nhất từ các vùng đất trầm nổi tiếng.'
    },
    {
      icon: Leaf,
      title: 'Tự nhiên',
      description: 'Bảo tồn và phát huy giá trị tự nhiên của trầm hương Việt Nam một cách bền vững.'
    },
    {
      icon: Shield,
      title: 'Uy tín',
      description: 'Xây dựng lòng tin với khách hàng thông qua sự minh bạch và chân thành trong kinh doanh.'
    },
    {
      icon: Users,
      title: 'Tận tâm',
      description: 'Phục vụ khách hàng bằng tất cả sự tận tâm và chuyên nghiệp trong từng sản phẩm.'
    }
  ];

  const milestones = [
    {
      year: '2009',
      title: 'Thành lập công ty',
      description: 'Mộc Trầm Việt được thành lập với tầm nhìn trở thành thương hiệu trầm hương hàng đầu Việt Nam.'
    },
    {
      year: '2012',
      title: 'Mở rộng thị trường',
      description: 'Bắt đầu xuất khẩu sản phẩm ra thị trường quốc tế, khẳng định chất lượng trầm hương Việt Nam.'
    },
    {
      year: '2015',
      title: 'Chứng nhận chất lượng',
      description: 'Đạt được các chứng nhận chất lượng quốc tế, khẳng định vị thế trong ngành.'
    },
    {
      year: '2018',
      title: 'Phát triển dòng sản phẩm',
      description: 'Ra mắt các dòng sản phẩm mới: tinh dầu, vòng tay và các phụ kiện trầm hương cao cấp.'
    },
    {
      year: '2021',
      title: 'Chuyển đổi số',
      description: 'Triển khai nền tảng thương mại điện tử và hệ thống quản lý hiện đại.'
    },
    {
      year: '2024',
      title: 'Mở rộng toàn cầu',
      description: 'Hiện diện tại hơn 20 quốc gia, phục vụ hơn 10,000 khách hàng trên toàn thế giới.'
    }
  ];

  const awards = [
    {
      year: '2020',
      title: 'Thương hiệu uy tín Việt Nam',
      organization: 'Hiệp hội Doanh nghiệp Việt Nam'
    },
    {
      year: '2021',
      title: 'Top 100 sản phẩm xuất khẩu uy tín',
      organization: 'Bộ Công thương'
    },
    {
      year: '2022',
      title: 'Doanh nghiệp xuất sắc châu Á',
      organization: 'Asia Business Excellence Awards'
    },
    {
      year: '2023',
      title: 'Chứng nhận ISO 9001:2015',
      organization: 'Tổ chức Tiêu chuẩn Quốc tế'
    }
  ];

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
              {t('about.title')}
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Câu chuyện về hành trình 15 năm bảo tồn và phát huy giá trị trầm hương Việt Nam
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 bg-white" ref={historyRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={historyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
                {t('about.history')}
              </h2>
              <p className="text-text-secondary leading-relaxed mb-6">
                {t('brand.description')}
              </p>
              <p className="text-text-secondary leading-relaxed">
                Từ những ngày đầu thành lập, chúng tôi đã đặt chất lượng và uy tín lên hàng đầu. 
                Qua 15 năm phát triển, Mộc Trầm Việt đã trở thành cầu nối đưa tinh hoa trầm hương 
                Việt Nam ra thế giới, đồng thời góp phần bảo tồn và phát huy giá trị văn hóa truyền thống.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6207708/pexels-photo-6207708.jpeg"
                alt="Company History"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-gradient rounded-2xl flex items-center justify-center shadow-xl">
                <div className="text-center text-white">
                  <div className="text-2xl font-bold">2009</div>
                  <div className="text-sm">Thành lập</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            className="relative"
            initial={{ opacity: 0 }}
            animate={historyInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gold-primary"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  className="flex items-start"
                  initial={{ opacity: 0, x: -30 }}
                  animate={historyInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                >
                  <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center shadow-lg flex-shrink-0 z-10">
                    <span className="text-white font-bold text-sm">{milestone.year}</span>
                  </div>
                  <div className="ml-6 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex-1">
                    <h3 className="text-xl font-bold text-text-primary mb-2">{milestone.title}</h3>
                    <p className="text-text-secondary">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50" ref={valuesRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {t('about.values')}
            </h2>
            <p className="text-xl text-text-secondary">
              Những giá trị cốt lõi định hướng mọi hoạt động của chúng tôi
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-gold-gradient rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-gold-primary transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white" ref={teamRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {t('about.team')}
            </h2>
            <p className="text-xl text-text-secondary">
              Đội ngũ chuyên gia tận tâm với nghề
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={teamInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src="https://images.pexels.com/photos/6207698/pexels-photo-6207698.jpeg"
                alt="Our Team"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </motion.div>
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={teamInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div>
                <h3 className="text-2xl font-bold text-text-primary mb-4">
                  Đội ngũ chuyên gia nhiều kinh nghiệm
                </h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  Mộc Trầm Việt tự hao với đội ngũ chuyên gia giàu kinh nghiệm trong lĩnh vực 
                  trầm hương, từ khâu tuyển chọn nguyên liệu, chế biến đến kiểm định chất lượng.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  Mỗi thành viên trong đội ngũ đều được đào tạo bài bản và có passion mãnh liệt 
                  với trầm hương Việt Nam, đảm bảo mỗi sản phẩm đều đạt chất lượng hoàn hảo.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-2xl font-bold text-gold-primary mb-1">50+</div>
                  <div className="text-sm text-text-secondary">Nhân viên</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-xl">
                  <div className="text-2xl font-bold text-gold-primary mb-1">10+</div>
                  <div className="text-sm text-text-secondary">Chuyên gia</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-gray-50" ref={awardsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={awardsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
              {t('about.awards')}
            </h2>
            <p className="text-xl text-text-secondary">
              Những ghi nhận và vinh danh cho chất lượng sản phẩm
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-4 group"
                initial={{ opacity: 0, y: 20 }}
                animate={awardsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <div className="text-sm text-gold-primary font-semibold mb-1">{award.year}</div>
                  <h3 className="text-lg font-bold text-text-primary mb-1 group-hover:text-gold-primary transition-colors duration-300">
                    {award.title}
                  </h3>
                  <p className="text-sm text-text-muted">{award.organization}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;