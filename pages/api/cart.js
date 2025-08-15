import Cart from '../../models/Cart';
import Product from '../../models/Product';
import '../../lib/mongodb';

export default async function handler(req, res) {
  const { sessionId } = req.query;

  try {
    let cart; // Khai báo một lần ở đây, dùng cho mọi case

    switch (req.method) {
      case 'GET':
        cart = await Cart.findOne({ sessionId }).populate('items.productId');
        res.status(200).json(cart || { sessionId, items: [] });
        break;

      case 'POST':
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);
        if (!product) {
          return res.status(404).json({ error: 'Product not found' });
        }

        cart = await Cart.findOne({ sessionId });
        if (!cart) {
          cart = new Cart({ sessionId, items: [] });
        }

        const existingItemIndex = cart.items.findIndex(
          item => item.productId.toString() === productId
        );

        if (existingItemIndex >= 0) {
          cart.items[existingItemIndex].quantity += quantity;
        } else {
          cart.items.push({ productId, quantity });
        }

        cart.updatedAt = new Date();
        await cart.save();

        res.status(200).json(await Cart.populate(cart, { path: 'items.productId' }));
        break;

      case 'PUT':
        const { productId: updateProductId, quantity: newQuantity } = req.body;

        cart = await Cart.findOne({ sessionId });
        if (!cart) {
          return res.status(404).json({ error: 'Cart not found' });
        }

        const itemToUpdate = cart.items.find(
          item => item.productId.toString() === updateProductId
        );

        if (!itemToUpdate) {
          return res.status(404).json({ error: 'Item not found in cart' });
        }

        itemToUpdate.quantity = newQuantity;
        cart.updatedAt = new Date();
        await cart.save();

        res.status(200).json(await Cart.populate(cart, { path: 'items.productId' }));
        break;

      case 'DELETE':
        const { productId: deleteProductId } = req.body;

        cart = await Cart.findOne({ sessionId });
        if (!cart) {
          return res.status(404).json({ error: 'Cart not found' });
        }

        cart.items = cart.items.filter(
          item => item.productId.toString() !== deleteProductId
        );

        cart.updatedAt = new Date();
        await cart.save();

        res.status(200).json(await Cart.populate(cart, { path: 'items.productId' }));
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
