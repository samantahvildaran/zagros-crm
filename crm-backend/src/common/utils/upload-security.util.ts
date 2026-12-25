import { BadRequestException, Logger } from '@nestjs/common';
import { readFile, unlink } from 'fs/promises';
const logger = new Logger('UploadSecurity');
export async function validateUploadedFiles(files: Express.Multer.File[]) {
  for (const file of files) {
    const bytes = await readFile(file.path);
    const valid =
      file.mimetype === 'application/pdf'
        ? bytes.subarray(0, 4).toString() === '%PDF'
        : file.mimetype === 'image/jpeg'
          ? bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
          : file.mimetype === 'image/png'
            ? bytes
                .subarray(0, 8)
                .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
            : file.mimetype === 'image/webp'
              ? bytes.subarray(0, 4).toString() === 'RIFF' &&
                bytes.subarray(8, 12).toString() === 'WEBP'
              : file.mimetype === 'text/plain'
                ? !bytes.subarray(0, 4096).includes(0)
                : false;
    if (!valid) {
      logger.warn(
        JSON.stringify({
          event: 'upload_rejected',
          mimeType: file.mimetype,
          size: file.size,
        }),
      );
      await Promise.allSettled(files.map((item) => unlink(item.path)));
      throw new BadRequestException(
        'محتوای واقعی فایل با فرمت مجاز مطابقت ندارد',
      );
    }
  }
}
