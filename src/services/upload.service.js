import { v2 as cloudinary } from "cloudinary";
import { AppError } from "../utils/AppError.js";

const FOLDER = "agendate/events"

export const getUploadSignature = () => {
    const [CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET] = ["CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET"]
        .map((name) => process.env[name]?.trim())

    if(!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET){
        throw new AppError("La subida de imágenes no está configurada", 503)
    }

    const timestamp = Math.round(Date.now() / 1000)
    const signature = cloudinary.utils.api_sign_request({ timestamp, folder: FOLDER }, CLOUDINARY_API_SECRET)

    return {
        cloudName: CLOUDINARY_CLOUD_NAME,
        apiKey: CLOUDINARY_API_KEY,
        timestamp,
        folder: FOLDER,
        signature
    }
}
