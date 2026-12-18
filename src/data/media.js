// Image/video file er naam ekhane. Case-sensitive! (Vercel Linux e 7.JPG ar 7.jpg alada)
// Files rakho: public/image/travel/, public/image/guitar/, public/video/

export const travelPhotos = Array.from({ length: 35 }, (_, i) => `${i + 1}.jpg`)

export const guitarPhotos = [
  '1.jpg', '2.webp', '3.jpg', '4.jpg', '5.jpeg', '6.jpeg',
  '7.JPG', '8.JPG', '9.JPG', '10.jpg', '11.JPG', '12.JPG',
]

export const guitarVideos = Array.from({ length: 7 }, (_, i) => `${i + 1}.mp4`)
