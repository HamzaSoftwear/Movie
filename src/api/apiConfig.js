const apiConfig = {
  baseUrl: "https://api.themoviedb.org/3/",
  apiKey: "6ae23862f7f1ed4002838276f82f5e30",
  originalImage: (imgPath) => `https://image.tmdb.org/t/p/original/${imgPath}`,
  w500Image: (imgPath) => `https://image.tmdb.org/t/p/w500/${imgPath}`,
};

export default apiConfig;
// 086cfe05dd16828e37291d2f37293a38