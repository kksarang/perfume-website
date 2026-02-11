import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOrder extends Document {
    userId?: mongoose.Types.ObjectId; // Optional for guest checkout
    guestInfo?: {
        email: string;
        name: string;
    };
    items: {
        productId: mongoose.Types.ObjectId;
        name: string;
        price: number;
        quantity: number;
    }[];
    total: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    shippingAddress: {
        address: string;
        city: string;
        postalCode: string;
        country: string;
    };
    createdAt: Date;
    updatedAt: Date;
}

const OrderSchema: Schema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: 'User' },
        guestInfo: {
            email: String,
            name: String
        },
        items: [
            {
                productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
                name: String,
                price: Number,
                quantity: Number,
            },
        ],
        total: { type: Number, required: true },
        status: {
            type: String,
            enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
            default: 'pending'
        },
        shippingAddress: {
            address: String,
            city: String,
            postalCode: String,
            country: String,
        },
    },
    { timestamps: true }
);

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
