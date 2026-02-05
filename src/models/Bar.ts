import { Schema, model } from 'mongoose';

export interface IBar {
  name: string;
  address: string;
  rating: number;
  lat: number;
  long: number;
}

const barSchema = new Schema<IBar>({
  name: { type: String, required: true },
  address: { type: String, required: true },
  rating: { type: Number, default: 0 },
  lat: { type: Number, required: true },
  long: { type: Number, required: true },
});

export const Bar = model<IBar>('Bar', barSchema);