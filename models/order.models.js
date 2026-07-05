import mongoose from "mongoose"

const orderItemSchema = new mongoose.Schema({
  contents:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"product"
  },
  quantity:{
    type: Number,
    required: true
  }
})

const orderSchema = new mongoose.Schems({
  orderPrice:{
    tpye: Number,
    required:true

  },
  costumer:{
    type : mongoose.Schema.Types.ObjectId,
    ref :"User"
  },
  OrderItem:{
    type:[orderItemSchema],
  },
  address:{
    type:String,
    required: true
  },
  status: {
    type:String,
    enum:["PENDING","CANCELLED","DELIVERED"]
  }

},{timestamps:true})

export const order = mongoose.Schema("order", orderSchema)