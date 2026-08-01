import { Injectable } from '@nestjs/common';
import { imagekit } from '../imagekit/imagekit.provider';

@Injectable()
export class UploadService {
  async upload(file: Express.Multer.File) {
    const result = await imagekit.upload({
      file: file.buffer,
      fileName: `${Date.now()}-${file.originalname}`,
    });

    return result.url;
  }
}