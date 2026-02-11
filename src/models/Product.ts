import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProduct extends Document {
    name: string;
    slug: string;
    description: string;
    price: number;
    salePrice?: number;
    images: string[];
    category: string;
    gender: 'Men' | 'Women' | 'Unisex';
    brand: string;
    stock: number;
    notes: {
        top: string[];
        middle: string[];
        base: string[];
    };
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
    {
        name: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        salePrice: { type: Number },
        images: [{ type: String }],
        category: { type: String, required: true },
        gender: { type: String, enum: ['Men', 'Women', 'Unisex'], default: 'Unisex' },
        brand: { type: String, required: true },
        stock: { type: Number, default: 0 },
        notes: {
            top: [{ type: String }],
            middle: [{ type: String }],
            base: [{ type: String }],
        },
    },
    { timestamps: true }
);

const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
