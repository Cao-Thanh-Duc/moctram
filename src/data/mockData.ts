import { Product, BlogPost, FAQ } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: {
      vi: 'Trầm hương Khánh Hòa cao cấp',
      en: 'Premium Khanh Hoa Agarwood'
    },
    description: {
      vi: 'Trầm hương tự nhiên từ Khánh Hòa với hương thơm đặc trưng, mang lại cảm giác thư thái và tĩnh tâm. Sản phẩm được chọn lọc kỹ càng từ những cây trầm già nhất.',
      en: 'Natural agarwood from Khanh Hoa with distinctive fragrance, bringing relaxation and peace of mind. Carefully selected from the oldest agarwood trees.'
    },
    price: 2500000,
    image: 'https://images.pexels.com/photos/6207708/pexels-photo-6207708.jpeg',
    category: 'incense',
    rating: 5,
    inStock: true
  },
  {
    id: '2',
    name: {
      vi: 'Vòng tay trầm hương 16ly',
      en: '16mm Agarwood Bracelet'
    },
    description: {
      vi: 'Vòng tay trầm hương 16ly được chế tác từ gỗ trầm tự nhiên cao cấp, mang lại may mắn và bình an. Thiết kế tinh xảo, phù hợp với mọi lứa tuổi.',
      en: '16mm agarwood bracelet crafted from premium natural agarwood, bringing luck and peace. Exquisite design suitable for all ages.'
    },
    price: 1800000,
    image: 'https://images.pexels.com/photos/1667088/pexels-photo-1667088.jpeg',
    category: 'bracelets',
    rating: 4.9,
    inStock: true
  },
  {
    id: '3',
    name: {
      vi: 'Bộ đốt trầm cao cấp',
      en: 'Premium Incense Burner Set'
    },
    description: {
      vi: 'Bộ đốt trầm được làm từ gốm sứ cao cấp, thiết kế tinh xảo và sang trọng. Tạo ra không gian thư giãn hoàn hảo cho gia đình bạn.',
      en: 'Incense burner set made from premium ceramics, with exquisite and luxurious design. Creates the perfect relaxing space for your family.'
    },
    price: 950000,
    image: 'https://images.pexels.com/photos/6207698/pexels-photo-6207698.jpeg',
    category: 'burners',
    rating: 4.8,
    inStock: true
  },
  {
    id: '4',
    name: {
      vi: 'Tinh dầu trầm hương Quảng Nam',
      en: 'Quang Nam Agarwood Essential Oil'
    },
    description: {
      vi: 'Tinh dầu trầm hương nguyên chất từ Quảng Nam, có tác dụng thư giãn và cải thiện giấc ngủ. Được chiết xuất bằng công nghệ hiện đại.',
      en: 'Pure agarwood essential oil from Quang Nam, helps relaxation and improves sleep quality. Extracted using modern technology.'
    },
    price: 3200000,
    image: 'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg',
    category: 'oil',
    rating: 4.9,
    inStock: true
  },
  {
    id: '5',
    name: {
      vi: 'Bột trầm hương Kiến Trúc',
      en: 'Kien Truc Agarwood Powder'
    },
    description: {
      vi: 'Bột trầm hương được nghiền từ gỗ trầm tự nhiên, phù hợp cho việc đốt trầm truyền thống. Hương thơm tinh khiết, lâu phai.',
      en: 'Agarwood powder ground from natural agarwood, suitable for traditional incense burning. Pure fragrance, long-lasting.'
    },
    price: 1200000,
    image: 'https://images.pexels.com/photos/7648047/pexels-photo-7648047.jpeg',
    category: 'powder',
    rating: 4.7,
    inStock: true
  },
  {
    id: '6',
    name: {
      vi: 'Trầm hương Nha Trang đặc biệt',
      en: 'Special Nha Trang Agarwood'
    },
    description: {
      vi: 'Trầm hương Nha Trang với độ ngậm dầu cao, hương thơm đậm đà và lâu phai. Sản phẩm quý hiếm, được tuyển chọn đặc biệt.',
      en: 'Nha Trang agarwood with high oil content, rich and long-lasting fragrance. Rare product, specially selected.'
    },
    price: 4500000,
    image: 'https://images.pexels.com/photos/6207708/pexels-photo-6207708.jpeg',
    category: 'incense',
    rating: 5,
    inStock: true
  },
  {
    id: '7',
    name: {
      vi: 'Vòng tay trầm hương 18ly',
      en: '18mm Agarwood Bracelet'
    },
    description: {
      vi: 'Vòng tay trầm hương 18ly dành cho nam giới, được chế tác từ trầm hương Việt Nam cao cấp. Mang lại sự mạnh mẽ và may mắn.',
      en: '18mm agarwood bracelet for men, crafted from premium Vietnamese agarwood. Brings strength and good luck.'
    },
    price: 2200000,
    image: 'https://images.pexels.com/photos/1667088/pexels-photo-1667088.jpeg',
    category: 'bracelets',
    rating: 4.8,
    inStock: true
  },
  {
    id: '8',
    name: {
      vi: 'Bộ trầm hương mini',
      en: 'Mini Agarwood Set'
    },
    description: {
      vi: 'Bộ trầm hương mini bao gồm nến trầm và bộ đốt nhỏ gọn, phù hợp cho không gian nhỏ hoặc làm quà tặng.',
      en: 'Mini agarwood set including incense candles and compact burner, suitable for small spaces or as gifts.'
    },
    price: 650000,
    image: 'https://images.pexels.com/photos/6207698/pexels-photo-6207698.jpeg',
    category: 'burners',
    rating: 4.6,
    inStock: true
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: {
      vi: 'Cách phân biệt trầm hương thật và giả',
      en: 'How to Distinguish Real and Fake Agarwood'
    },
    excerpt: {
      vi: 'Hướng dẫn chi tiết cách nhận biết trầm hương thật từ các đặc điểm về màu sắc, mùi hương và cấu trúc để tránh mua phải hàng giả.',
      en: 'Detailed guide on how to identify real agarwood from characteristics of color, fragrance and structure to avoid purchasing fake products.'
    },
    content: {
      vi: 'Trầm hương thật có những đặc điểm riêng biệt mà người am hiểu có thể nhận ra. Đầu tiên, hãy quan sát màu sắc - trầm thật thường có màu nâu đen tự nhiên với vân gỗ rõ ràng...',
      en: 'Real agarwood has distinctive characteristics that knowledgeable people can recognize. First, observe the color - real agarwood usually has a natural brown-black color with clear wood grain...'
    },
    image: 'https://images.pexels.com/photos/6207708/pexels-photo-6207708.jpeg',
    date: '2024-01-15',
    author: 'Chuyên gia Mộc Trầm Việt'
  },
  {
    id: '2',
    title: {
      vi: 'Lịch sử và văn hóa trầm hương Việt Nam',
      en: 'History and Culture of Vietnamese Agarwood'
    },
    excerpt: {
      vi: 'Tìm hiểu về lịch sử lâu đời và giá trị văn hóa sâu sắc của trầm hương trong đời sống tâm linh và y học cổ truyền Việt Nam.',
      en: 'Learn about the long history and deep cultural value of agarwood in Vietnamese spiritual life and traditional medicine.'
    },
    content: {
      vi: 'Trầm hương đã có mặt trong văn hóa Việt Nam từ hàng ngàn năm trước. Trong y học cổ truyền, trầm hương được coi là vị thuốc quý...',
      en: 'Agarwood has been present in Vietnamese culture for thousands of years. In traditional medicine, agarwood is considered a precious medicine...'
    },
    image: 'https://images.pexels.com/photos/6207698/pexels-photo-6207698.jpeg',
    date: '2024-01-10',
    author: 'Nhà nghiên cứu văn hóa'
  },
  {
    id: '3',
    title: {
      vi: 'Cách sử dụng và bảo quản trầm hương đúng cách',
      en: 'How to Use and Preserve Agarwood Properly'
    },
    excerpt: {
      vi: 'Hướng dẫn chi tiết về cách sử dụng và bảo quản trầm hương để giữ được chất lượng tốt nhất và kéo dài tuổi thọ sản phẩm.',
      en: 'Detailed guide on how to use and preserve agarwood to maintain the best quality and extend product lifespan.'
    },
    content: {
      vi: 'Việc sử dụng và bảo quản trầm hương đúng cách sẽ giúp duy trì chất lượng và hương thơm lâu dài. Trước tiên, cần lưu trữ ở nơi khô ráo...',
      en: 'Proper use and preservation of agarwood will help maintain quality and long-lasting fragrance. First, store in a dry place...'
    },
    image: 'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg',
    date: '2024-01-05',
    author: 'Chuyên gia Mộc Trầm Việt'
  },
  {
    id: '4',
    title: {
      vi: 'Tác dụng của trầm hương đối với sức khỏe',
      en: 'Health Benefits of Agarwood'
    },
    excerpt: {
      vi: 'Khám phá những tác dụng tích cực của trầm hương đối với sức khỏe thể chất và tinh thần, dựa trên nghiên cứu khoa học hiện đại.',
      en: 'Explore the positive effects of agarwood on physical and mental health, based on modern scientific research.'
    },
    content: {
      vi: 'Nghiên cứu khoa học đã chứng minh trầm hương có nhiều tác dụng tích cực đối với sức khỏe con người...',
      en: 'Scientific research has proven that agarwood has many positive effects on human health...'
    },
    image: 'https://images.pexels.com/photos/7648047/pexels-photo-7648047.jpeg',
    date: '2023-12-28',
    author: 'Tiến sĩ Nguyễn Văn A'
  },
  {
    id: '5',
    title: {
      vi: 'Nghệ thuật thưởng trầm của người Việt',
      en: 'The Art of Agarwood Appreciation by Vietnamese'
    },
    excerpt: {
      vi: 'Tìm hiểu về nghệ thuật thưởng trầm truyền thống của người Việt, một nét văn hóa tinh tế được truyền qua nhiều thế hệ.',
      en: 'Learn about the traditional art of agarwood appreciation by Vietnamese, a refined culture passed down through generations.'
    },
    content: {
      vi: 'Nghệ thuật thưởng trầm là một nét văn hóa đặc sắc của người Việt, đòi hỏi sự tinh tế và am hiểu sâu sắc...',
      en: 'The art of agarwood appreciation is a distinctive culture of Vietnamese, requiring refinement and deep understanding...'
    },
    image: 'https://images.pexels.com/photos/6207708/pexels-photo-6207708.jpeg',
    date: '2023-12-20',
    author: 'Nghệ nhân Trần Văn B'
  },
  {
    id: '6',
    title: {
      vi: 'Xu hướng thị trường trầm hương năm 2024',
      en: 'Agarwood Market Trends in 2024'
    },
    excerpt: {
      vi: 'Phân tích xu hướng và dự báo thị trường trầm hương năm 2024, bao gồm giá cả, nhu cầu và các sản phẩm mới.',
      en: 'Analysis of trends and forecasts for the agarwood market in 2024, including prices, demand and new products.'
    },
    content: {
      vi: 'Thị trường trầm hương năm 2024 dự kiến sẽ có những biến động tích cực với sự gia tăng nhu cầu...',
      en: 'The agarwood market in 2024 is expected to have positive fluctuations with increasing demand...'
    },
    image: 'https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg',
    date: '2023-12-15',
    author: 'Chuyên gia kinh tế'
  }
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: {
      vi: 'Làm thế nào để nhận biết trầm hương thật?',
      en: 'How to identify authentic agarwood?'
    },
    answer: {
      vi: 'Trầm hương thật có mùi hương đặc trưng, không gắt, không chói. Khi đốt sẽ có khói trắng và tro màu trắng xám. Ngoài ra, trầm thật có độ nặng nhẹ phù hợp và vân gỗ tự nhiên.',
      en: 'Authentic agarwood has a distinctive fragrance that is not harsh or pungent. When burned, it produces white smoke and gray-white ash. Additionally, real agarwood has appropriate weight and natural wood grain.'
    }
  },
  {
    id: '2',
    question: {
      vi: 'Trầm hương có tác dụng gì đối với sức khỏe?',
      en: 'What are the health benefits of agarwood?'
    },
    answer: {
      vi: 'Trầm hương có tác dụng thư giãn tinh thần, giảm stress, cải thiện giấc ngủ, tạo không gian thiền định và thanh lọc không khí. Trong y học cổ truyền, trầm còn được dùng để điều trị một số bệnh lý.',
      en: 'Agarwood helps with mental relaxation, stress reduction, sleep improvement, creating meditative atmosphere and air purification. In traditional medicine, agarwood is also used to treat certain conditions.'
    }
  },
  {
    id: '3',
    question: {
      vi: 'Làm thế nào để bảo quản trầm hương đúng cách?',
      en: 'How to preserve agarwood properly?'
    },
    answer: {
      vi: 'Bảo quản trầm hương ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và độ ẩm cao. Nên để trong hộp gỗ hoặc túi vải và kiểm tra định kỳ để tránh côn trùng.',
      en: 'Store agarwood in a dry, cool place, away from direct sunlight and high humidity. Keep in wooden boxes or cloth bags and check regularly to prevent insects.'
    }
  },
  {
    id: '4',
    question: {
      vi: 'Giá trầm hương được tính như thế nào?',
      en: 'How is agarwood priced?'
    },
    answer: {
      vi: 'Giá trầm hương phụ thuộc vào nhiều yếu tố như chất lượng, độ ngậm dầu, tuổi đời của cây, vùng miền xuất xứ và độ hiếm. Trầm chất lượng cao sẽ có giá trị lớn hơn.',
      en: 'Agarwood pricing depends on various factors such as quality, oil content, tree age, region of origin, and rarity. Higher quality agarwood has greater value.'
    }
  },
  {
    id: '5',
    question: {
      vi: 'Có nên mua trầm hương online không?',
      en: 'Should I buy agarwood online?'
    },
    answer: {
      vi: 'Nên mua trầm hương từ các nhà cung cấp uy tín có chứng nhận chất lượng. Khi mua online, hãy chọn những shop có đánh giá tốt và chính sách đổi trả rõ ràng.',
      en: 'You should buy agarwood from reputable suppliers with quality certification. When buying online, choose shops with good reviews and clear return policies.'
    }
  }
];

export const categories = [
  { id: 'all', name: { vi: 'Tất cả', en: 'All' } },
  { id: 'incense', name: { vi: 'Trầm hương', en: 'Incense' } },
  { id: 'bracelets', name: { vi: 'Vòng tay', en: 'Bracelets' } },
  { id: 'burners', name: { vi: 'Bộ đốt trầm', en: 'Burners' } },
  { id: 'oil', name: { vi: 'Tinh dầu', en: 'Essential Oil' } },
  { id: 'powder', name: { vi: 'Bột trầm', en: 'Powder' } }
];