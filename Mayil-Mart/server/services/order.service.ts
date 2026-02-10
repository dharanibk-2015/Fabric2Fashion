import Order, { IOrder } from '../models/order.model';

export const createOrder = async (userId: string, orderData: {
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  addressId?: number;
}): Promise<IOrder> => {
  try {
    // Get user to retrieve address
    const { findUserById } = await import('../models/user.model');
    const user = await findUserById(parseInt(userId));
    if (!user) {
      throw new Error('User not found');
    }

    // Get the shipping address from user's saved addresses
    let shippingAddress = null;
    let addresses: any[] = [];
    if (user.addresses) {
      addresses = JSON.parse(user.addresses);
    }
    
    if (orderData.addressId !== undefined && addresses.length > 0) {
      const address = addresses[orderData.addressId];
      if (address) {
        shippingAddress = {
          fullName: address.fullName,
          phone: address.phone,
          address: address.address,
          city: address.city,
          state: address.state,
          zipCode: address.zipCode,
        };
      }
    } else if (addresses.length > 0) {
      // Use default or first address
      const defaultAddr = addresses.find((addr: any) => addr.isDefault);
      const address = defaultAddr || addresses[0];
      shippingAddress = {
        fullName: address.fullName,
        phone: address.phone,
        address: address.address,
        city: address.city,
        state: address.state,
        zipCode: address.zipCode,
      };
    }

    if (!shippingAddress) {
      throw new Error('No shipping address found. Please add an address to your profile.');
    }

    // Generate unique order number
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    const orderNumber = `ORD-${timestamp.toString().slice(-8)}-${random.toString().padStart(4, '0')}`;

    // Generate tracking number
    const tracking = `TRK${Math.random().toString(36).substring(2, 15).toUpperCase()}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    // Calculate estimated delivery (5-7 days from now)
    const estimatedDelivery = new Date();
    estimatedDelivery.setDate(estimatedDelivery.getDate() + Math.floor(Math.random() * 3) + 5);

    const order = new Order({
      userId,
      orderNumber,
      items: orderData.items,
      total: orderData.total,
      shippingAddress,
      tracking,
      estimatedDelivery,
      status: 'processing',
    });

    await order.save();
    return order.toObject();
  } catch (error) {
    console.error('Error creating order:', error);
    throw error;
  }
};

export const getUserOrders = async (userId: string): Promise<IOrder[]> => {
  try {
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    return orders.map(order => order.toObject());
  } catch (error) {
    console.error('Error fetching user orders:', error);
    throw error;
  }
};

export const getOrderById = async (orderId: string): Promise<IOrder | null> => {
  try {
    const order = await Order.findById(orderId);
    return order ? order.toObject() : null;
  } catch (error) {
    console.error('Error fetching order:', error);
    throw error;
  }
};

export const updateOrderStatus = async (orderId: string, status: string): Promise<IOrder | null> => {
  try {
    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    return order ? order.toObject() : null;
  } catch (error) {
    console.error('Error updating order status:', error);
    throw error;
  }
};
