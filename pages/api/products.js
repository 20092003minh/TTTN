import Product from '../../models/Product';
import '../../lib/mongodb';


export default async function handler(req, res) {
  try {
    switch (req.method) {
      case 'GET':
        const products = await Product.find({});
        res.status(200).json(products);
        break;
      
      case 'POST':
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.status(201).json(newProduct);
        break;
      
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}