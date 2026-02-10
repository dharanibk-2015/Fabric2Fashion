import {
  createOrder as createOrderDB,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  IOrder,
} from '../models/order.sqlite';
import { findUserById } from '../models/user.model';

export const createOrder = async (
  userId: string,
  orderData: {
    items: Array<{
      productId: string;
      productName: string;
      quantity: number;
      price: number;
    }>;
    total: number;
    addressId?: number;
  }
): Promise<IOrder> => {
  try {
    const userIdNum = parseInt(userId);

    // Get user to retrieve address
    const user = findUserById(userIdNum);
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
      throw new Error(
        'No shipping address found. Please add an address to your profile.'
      );
    }

    // Create the order
    const order = await createOrderDB(userIdNum, {
      items: orderData.items,
      total: orderData.total,
      shippingAddress,
    });

    console.log(`[Order Service] Order created successfully: ${order.orderNumber}`);

    return order;
  } catch (error: any) {
    console.error('[Order Service] Error creating order:', error.message);
    throw error;
  }
};

export const getUserOrdersService = (userId: string): IOrder[] => {
  try {
    const userIdNum = parseInt(userId);
    const orders = getUserOrders(userIdNum);
    console.log(
      `[Order Service] Retrieved ${orders.length} orders for user ${userId}`
    );
    return orders;
  } catch (error: any) {
    console.error('[Order Service] Error fetching orders:', error.message);
    throw error;
  }
};

export const getOrderByIdService = (orderId: string, userId: string): IOrder | null => {
  try {
    const orderIdNum = parseInt(orderId);
    const userIdNum = parseInt(userId);
    const order = getOrderById(orderIdNum, userIdNum);
    return order;
  } catch (error: any) {
    console.error('[Order Service] Error fetching order:', error.message);
    throw error;
  }
};

export const updateOrderStatusService = (orderId: string, status: string, tracking?: string) => {
  try {
    const orderIdNum = parseInt(orderId);
    const updated = updateOrderStatus(orderIdNum, status, tracking);
    if (updated) {
      console.log(`[Order Service] Order ${orderId} status updated to ${status}`);
    }
    return updated;
  } catch (error: any) {
    console.error('[Order Service] Error updating order:', error.message);
    throw error;
  }
};

export default {
  createOrder,
  getUserOrdersService,
  getOrderByIdService,
  updateOrderStatusService,
};
