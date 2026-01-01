import mongoose,{Schema} from "mongoose";

const urlSchema = new Schema({
    shortId: {
        type: String,
        required: true
    },
    redirectUrl: {
        type: String,
        required: true
    },
    
})

export default mongoose.model("UrlBot", urlSchema)
