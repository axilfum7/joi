import {mongoose, Schema,model } from "mongoose";

const imageSchema = new Schema({
    image:{
        type:String
    },
    product: { ref: 'Product', type: mongoose.Schema.Types.ObjectId, required: true }
}, {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

export default model('Image', imageSchema);