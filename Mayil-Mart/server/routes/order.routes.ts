import { Router } from 'express';
import {
  createOrder,
  getUserOrdersService,
  getOrderByIdService,
  updateOrderStatusService,
} from '../services/order.sqlite.service';
import { protect } from '../middleware/auth.middleware';

const router = Router();

// @route   POST /api/orders/create
// @desc    Create a new order (protected route - users only)
// @access  Private
router.post('/orders/create', protect, async (req: any, res) => {
  console.log('[Order Routes] *** POST /orders/create endpoint hit! ***');
  try {
    console.log('[Order Routes] Creating order for user:', req.user);
    console.log('[Order Routes] User ID:', req.user?.id);
    console.log('[Order Routes] Request body:', req.body);
    
    const { items, total, addressId } = req.body;

    // Validation
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid items',
      });
    }

    if (!total || total <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid total amount',
      });
    }

    // Ensure user ID is a string
    const userId = String(req.user.id);
    console.log('[Order Routes] Using userId:', userId);

    const order = await createOrder(userId, {
      items,
      total,
      addressId,
    });

    console.log('[Order Routes] Order created successfully:', order.orderNumber);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order,
    });
  } catch (error: any) {
    console.error('[Order Routes] Error creating order:', error.message);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create order',
    });
  }
});

// @route   GET /api/orders/my-orders
// @desc    Get all orders for current user
// @access  Private
router.get('/orders/my-orders', protect, async (req: any, res) => {
  try {
    console.log('[Order Routes] Fetching orders for user:', req.user);
    console.log('[Order Routes] User ID:', req.user?.id);
    
    const userId = String(req.user.id);
    const orders = getUserOrdersService(userId);

    console.log('[Order Routes] Retrieved orders:', orders.length);

    res.json({
      success: true,
      orders,
    });
  } catch (error: any) {
    console.error('[Order Routes] Error fetching orders:', error.message);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch orders',
    });
  }
});

// @route   GET /api/orders/:orderId
// @desc    Get a specific order by ID
// @access  Private
router.get('/orders/:orderId', protect, async (req: any, res) => {
  try {
    const order = getOrderByIdService(req.params.orderId, req.user.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      order,
    });
  } catch (error: any) {
    console.error('[Order Routes] Error fetching order:', error.message);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch order',
    });
  }
});

// @route   PUT /api/orders/:orderId/status
// @desc    Update order status (admin only)
// @access  Private/Admin
router.put('/orders/:orderId/status', protect, async (req: any, res) => {
  try {
    const { status, tracking } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Please provide order status',
      });
    }

    const updated = updateOrderStatusService(
      req.params.orderId,
      status,
      tracking
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      message: 'Order status updated successfully',
      order: updated,
    });
  } catch (error: any) {
    console.error('[Order Routes] Error updating order:', error.message);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update order',
    });
  }
});

export default router;
