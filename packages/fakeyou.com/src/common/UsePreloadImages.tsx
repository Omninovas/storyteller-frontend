import { useEffect } from "react";

const usePreloadImages = (imageUrls: string[]): void => {
  useEffect(() => {
    const preloadImage = (url: string) => {
      const img = new Image();
      img.src = url;
    };

    imageUrls.forEach((imageUrl) => {
      preloadImage(imageUrl);
    });
  }, [imageUrls]);
};

export default usePreloadImages;
