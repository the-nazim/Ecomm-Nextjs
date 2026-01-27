import mongoose, {Schema, model, models} from "mongoose";

export interface IUser{
    email: string;
    password: string;
    role: 'user' | 'admin';
}

const UserSchema = new Schema<IUser>({
    email: {type: String, reqiured: true, unique: true},
    password: {type: String, required: true},
    role: {type: String, default: 'user'}
});

export const User = models.User || model<IUser>('User', UserSchema);