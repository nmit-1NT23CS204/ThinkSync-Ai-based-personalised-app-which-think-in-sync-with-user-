import express from 'express';
import { authenticate } from '../../middleware/auth.js';
import { Item, Cart, Purchase, Interaction, Profile } from '../../database/models.js';
import getContextSignals from '../../utils/context.js';
import emitter from '../../events/emitter.js';

const router = express.Router();

// Get shopping catalog
router.get('/products', authenticate, async (req, res, next) => {
  try {
    const products = await Item.findAll({ where: { type: 'shopping' } });
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// Get product details
router.get('/products/:id', authenticate, async (req, res, next) => {
  try {
    const item = await Item.findOne({ where: { id: req.params.id, type: 'shopping' } });
    if (!item) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const context = getContextSignals(req);
    await Interaction.create({
      userId: req.userId,
      itemId: item.id,
      domain: 'shopping',
      type: 'view',
      context
    });

    emitter.emit('item_viewed', { userId: req.userId, item });

    res.json(item);
  } catch (error) {
    next(error);
  }
});

// Get user cart & offer smart upsells
router.get('/cart', authenticate, async (req, res, next) => {
  try {
    const [cart] = await Cart.findOrCreate({
      where: { userId: req.userId },
      defaults: { items: [] }
    });

    const detailedItems = [];
    let subtotal = 0;

    for (const cartItem of cart.items || []) {
      const item = await Item.findByPk(cartItem.productId);
      if (item) {
        detailedItems.push({
          product: item,
          quantity: cartItem.quantity
        });
        subtotal += item.price * cartItem.quantity;
      }
    }

    // Smart Savings Upsell
    let upsellOffer = null;
    if (subtotal > 0 && subtotal < 35000) {
      const difference = 35000 - subtotal;
      const recommendedUpsell = await Item.findOne({ where: { id: 'product_laptop_bag' } });

      if (recommendedUpsell) {
        upsellOffer = {
          message: `Add ${difference.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} more to claim an additional ₹1,500 bulk discount!`,
          difference,
          suggestedProduct: recommendedUpsell
        };
      }
    }

    res.json({ cart: detailedItems, subtotal, upsellOffer });
  } catch (error) {
    next(error);
  }
});

// Update cart items
router.post('/cart', authenticate, async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId || quantity === undefined) {
      return res.status(400).json({ error: 'ProductId and quantity are required' });
    }

    const item = await Item.findByPk(productId);
    if (!item || item.type !== 'shopping') {
      return res.status(404).json({ error: 'Product not found' });
    }

    const [cart] = await Cart.findOrCreate({
      where: { userId: req.userId },
      defaults: { items: [] }
    });

    let currentItems = [...(cart.items || [])];
    const index = currentItems.findIndex(i => i.productId === productId);

    if (quantity <= 0) {
      currentItems = currentItems.filter(i => i.productId !== productId);
    } else {
      if (index > -1) {
        currentItems[index].quantity = quantity;
      } else {
        currentItems.push({ productId, quantity });
      }
    }

    cart.items = currentItems;
    await cart.save();

    const context = getContextSignals(req);
    await Interaction.create({
      userId: req.userId,
      itemId: productId,
      domain: 'shopping',
      type: 'click',
      value: { action: 'cart_update', quantity },
      context
    });

    res.json({ message: 'Cart updated successfully', cart: currentItems });
  } catch (error) {
    next(error);
  }
});

// Checkout and complete purchase
router.post('/checkout', authenticate, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ where: { userId: req.userId } });
    if (!cart || !cart.items || cart.items.length === 0) {
      return res.status(400).json({ error: 'Your cart is empty' });
    }

    const purchaseItems = [];
    let total = 0;

    for (const cartItem of cart.items) {
      const item = await Item.findByPk(cartItem.productId);
      if (item) {
        purchaseItems.push({
          productId: item.id,
          title: item.title,
          price: item.price,
          quantity: cartItem.quantity
        });
        total += item.price * cartItem.quantity;
      }
    }

    // Apply loyalty discount if high engagement
    const profile = await Profile.findOne({ where: { userId: req.userId } });
    let discount = 0;
    if (profile && profile.engagementLevel && profile.engagementLevel.overall > 0.7) {
      discount = 1500;
      total = Math.max(0, total - discount);
    }

    const purchase = await Purchase.create({
      userId: req.userId,
      items: purchaseItems,
      total,
      paymentMethod: req.body.paymentMethod || 'credit_card'
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    // Log purchase interactions
    const context = getContextSignals(req);
    for (const item of purchaseItems) {
      await Interaction.create({
        userId: req.userId,
        itemId: item.productId,
        domain: 'shopping',
        type: 'purchase',
        value: { total, quantity: item.quantity, discountApplied: discount > 0 },
        context
      });
    }

    res.status(201).json({
      message: 'Order placed successfully!',
      purchase,
      discountApplied: discount
    });
  } catch (error) {
    next(error);
  }
});

// Get purchase history
router.get('/purchases', authenticate, async (req, res, next) => {
  try {
    const purchases = await Purchase.findAll({
      where: { userId: req.userId },
      order: [['createdAt', 'DESC']]
    });
    res.json(purchases);
  } catch (error) {
    next(error);
  }
});

export default router;
