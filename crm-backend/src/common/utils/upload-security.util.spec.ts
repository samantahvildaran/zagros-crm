import { mkdtemp, writeFile } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';
import { validateUploadedFiles } from './upload-security.util';

describe('validateUploadedFiles', () => {
  it('accepts a file whose bytes match its declared MIME', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'foundry-upload-'));
    const path = join(directory, 'safe.pdf');
    await writeFile(path, Buffer.from('%PDF-1.7\n'));
    await expect(
      validateUploadedFiles([
        { path, mimetype: 'application/pdf', size: 9 } as Express.Multer.File,
      ]),
    ).resolves.toBeUndefined();
  });

  it('rejects spoofed content', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'foundry-upload-'));
    const path = join(directory, 'fake.pdf');
    await writeFile(path, Buffer.from('not a pdf'));
    await expect(
      validateUploadedFiles([
        { path, mimetype: 'application/pdf', size: 9 } as Express.Multer.File,
      ]),
    ).rejects.toThrow('محتوای واقعی فایل');
  });
});
