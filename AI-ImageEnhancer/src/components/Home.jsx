// Home.jsx
import ImageUpload from "./ImageUpload";
import ImagePreview from "./ImagePreview";
import { useState } from "react";
import EnhancedImageApi from "../Utils/EnhancedImageApi";

const Home = () => {
  const [uploadImage, setUploadImage] = useState(null);
  const [enhancedImage, setEnhancedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const updateImageHandler = async (file) => {
    setUploadImage(URL.createObjectURL(file));
    setLoading(true);
    try {
      const enhancedURL = await EnhancedImageApi(file);
      setEnhancedImage(enhancedURL.image);
      setLoading(false);
    } catch (error) {
      console.log("error", error);
      alert("Error while enhancing the image. Please try again later.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-5 px-6">
      <ImageUpload updateImageHandler={updateImageHandler} />
      <ImagePreview
        loading={loading}
        uploaded={uploadImage}
        enhanced={enhancedImage}
      />
    </div>
  );
};

export default Home;
