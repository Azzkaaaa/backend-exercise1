import mongoose, { Schema } from 'mongoose';

const userSchema = new Schema(
    {
        userName: { type: String, required: true, unique: true, trim: true, maxLength: 20},
        password: { type: String, required: true , minLength: 8},
        email: { type: String, required: true, unique: true , trim: true},
    },

    { timestamps: true }
)

export const User = mongoose.model('User', userSchema);
