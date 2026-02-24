import mongoose, { Schema, Document } from 'mongoose';

export interface ISource extends Document {
  sourceId: string;
  name: string;
  description: string;
  url: string;
  category: string;
  language: string;
  country: string;
  createdAt: Date;
  updatedAt: Date;
}

const SourceSchema: Schema = new Schema(
  {
    sourceId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String },
    url: { type: String, required: true },
    category: { type: String, index: true },
    language: { type: String, index: true },
    country: { type: String, index: true },
  },
  {
    timestamps: true,
  }
);

export const Source = mongoose.model<ISource>('Source', SourceSchema);
