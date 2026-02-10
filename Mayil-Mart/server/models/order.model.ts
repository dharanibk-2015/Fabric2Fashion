import mongoose, { Document, Schema, Model } from 'mongoose';

// Interface for Order Document
export interface IOrder extends Document {
  userId: string;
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
  tracking: string;
  estimatedDelivery: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Interface for Order Model
interface IOrderModel extends Model<IOrder> {
  // Add static methods here if needed
}

const orderSchema = new Schema<IOrder, IOrderModel>(
  {
    userId: { type: String, required: true, index: true },
    orderNumber: { type: String, required: true, unique: true },
    items: [
      {
        productId: String,
        productName: String,
        quantity: { type: Number, default: 1 },
        price: Number,
      }
    ],
    total: { type: Number, required: true },
    shippingAddress: {
      fullName: String,
      phone: String,
      address: String,
      city: String,
      state: String,
      zipCode: String,
    },
    status: { 
      type: String, 
      enum: ['pending', 'processing', 'in-transit', 'delivered', 'cancelled'], 
      default: 'pending' 
    },
    tracking: { type: String },
    estimatedDelivery: { type: Date },
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

const Order = mongoose.model<IOrder, IOrderModel>('Order', orderSchema);

export default Order;
