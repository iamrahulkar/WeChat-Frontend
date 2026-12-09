import axios from "axios";
import API_URL from "../constants/apiUrl";

const uploadImage = async (image) => {
  if (!image) {
    return;
  }

  try {
    const formData = new FormData();
    formData.append("media", {
      uri: image.uri,
      name: image.fileName || "photo.jpg",
      type: image.mimeType || "image/jpeg",
    });

    const response = await axios.post(`${API_URL}/api/media/upload`, formData);

    return response;
  } catch (error) {
    console.log("ERROR: ", error);
  }
};

export default uploadImage;
