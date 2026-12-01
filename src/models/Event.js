import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    title: {type: String, required: true},
    description: {type: String},
    category: {type: String, required: true},
    date: {type: Date, required: true},
    location: {type: String, required: true},
    capacity: {type: Number, required: true},
    price: {type: Number, required: true},
    image: {type: String},
    status: {type: String, enum: ["draft","published","cancelled","finished"], default: "draft"},
    organizer: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true}
})

const Event = mongoose.model("Event",eventSchema)

export default Event;