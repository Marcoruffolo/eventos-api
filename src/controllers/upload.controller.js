import { getUploadSignature } from "../services/upload.service.js";

export const uploadSignature = async(req, res) => {
    res.status(200).json({ status: "success", data: getUploadSignature() })
}
