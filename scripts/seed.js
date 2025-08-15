require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const products = [
  {
    name: 'iPhone 13 Pro',
    price: 999,
    description: 'Mạnh mẽ và chuyên nghiệp với camera mới',
    image: '/iphone13.jpg',
    category: 'Điện thoại',
    stock: 50
  },
  {
    name: 'MacBook Pro 14"',
    price: 1999,
    description: 'Hiệu năng đột phá với chip M1 Pro',
    image: '/macbook14.jpg',
    category: 'Laptop',
    stock: 30
  },
  {
    name: 'Samsung Galaxy S22',
    price: 799,
    description: 'Camera 108MP, màn hình Dynamic AMOLED 2X',
    image: '/s22.jpg',
    category: 'Điện thoại',
    stock: 40
  },
  {
    name: 'AirPods Pro',
    price: 249,
    description: 'Tai nghe không dây chống ồn chủ động',
    image: '/airpodspro.jpg',
    category: 'Phụ kiện',
    stock: 100
  },
  {
    name: 'iPad Air',
    price: 599,
    description: 'Mạnh mẽ. Màu sắc. Đa nhiệm.',
    image: '/ipadair.jpg',
    category: 'Tablet',
    stock: 25
  },
  {
    name: 'Apple Watch Series 7',
    price: 399,
    description: 'Màn hình lớn hơn, thời lượng pin cả ngày',
    image: '/applewatch7.jpg',
    category: 'Đồng hồ',
    stock: 60
  },
];

async function seedDatabase() {
  try {
    await Product.deleteMany({});
    console.log('Đã xóa dữ liệu cũ');
    
    await Product.insertMany(products);
    console.log('Đã thêm dữ liệu mẫu');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Lỗi khi thêm dữ liệu:', error);
    process.exit(1);
  }
}

seedDatabase();