import * as dotenv from 'dotenv';
import ImageKit from 'imagekit';

dotenv.config();

console.log('PUBLIC:', process.env.IMAGEKIT_PUBLIC_KEY);
console.log('PRIVATE:', process.env.IMAGEKIT_PRIVATE_KEY ? 'FOUND' : 'NOT FOUND');
console.log('URL:', process.env.IMAGEKIT_URL_ENDPOINT);

export const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY as string,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT as string,
});