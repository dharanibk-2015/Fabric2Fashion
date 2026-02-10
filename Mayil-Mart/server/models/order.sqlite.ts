import { getDb } from '../config/db.config';

// Order interface
export interface IOrder {
  id?: number;
  userId: number;
  orderNumber: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  shippingAddress: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  status: 'pending' | 'processing' | 'in-transit' | 'delivered' | 'cancelled';
  tracking?: string;
  estimatedDelivery?: string;
  createdAt?: string;
  updatedAt?: string;
}

const db = getDb();

export const createOrder = async (
  userId: number,
  orderData: {
    items: Array<{
      productId: string;
      productName: string;
      quantity: number;
      price: number;
    }>;
    total: number;
    shippingAddress: {
      fullName: string;
      phone: string;
      address: string;
      city: string;
      state: string;
      zipCode: string;
    };
  }
): Promise<IOrder> => {
  // Generate unique order number
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  const orderNumber = `ORD-${timestamp}-${random}`;

  // Calculate estimated delivery (5-7 business days)
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);

  const stmt = db.prepare(`
    INSERT INTO orders (
      userId, orderNumber, items, total, shippingAddress,
      status, estimatedDelivery
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    userId,
    orderNumber,
    JSON.stringify(orderData.items),
    orderData.total,
    JSON.stringify(orderData.shippingAddress),
    'pending',
    estimatedDelivery.toISOString()
  );

  // Get the created order
  const order = db
    .prepare('SELECT * FROM orders WHERE id = ?')
    .get(result.lastInsertRowid) as any;

  return {
    ...order,
    items: JSON.parse(order.items),
    shippingAddress: JSON.parse(order.shippingAddress),
  };
};

export const getUserOrders = (userId: number): IOrder[] => {
  const orders = db
    .prepare(`
      SELECT * FROM orders 
      WHERE userId = ? 
      ORDER BY createdAt DESC
    `)
    .all(userId) as any[];

  return orders.map((order) => ({
    ...order,
    items: JSON.parse(order.items),
    shippingAddress: JSON.parse(order.shippingAddress),
  }));
};

export const getOrderById = (orderId: number, userId: number): IOrder | null => {
  const order = db
    .prepare('SELECT * FROM orders WHERE id = ? AND userId = ?')
    .get(orderId, userId) as any;

  if (!order) return null;

  return {
    ...order,
    items: JSON.parse(order.items),
    shippingAddress: JSON.parse(order.shippingAddress),
  };
};

export const updateOrderStatus = (
  orderId: number,
  status: string,
  tracking?: string
): IOrder | null => {
  const stmt = db.prepare(`
    UPDATE orders
    SET status = ?, tracking = ?, updatedAt = CURRENT_TIMESTAMP
    WHERE id = ?
  `);

  stmt.run(status, tracking || null, orderId);

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as any;

  if (!order) return null;

  return {
    ...order,
    items: JSON.parse(order.items),
    shippingAddress: JSON.parse(order.shippingAddress),
  };
};

export default {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
};
