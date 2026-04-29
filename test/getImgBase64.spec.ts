import { expect } from 'chai';
import { getImgBase64 } from '../src/main';

describe('#getImgBase64() 获取图片base64 url', function () {
  it('should reject with error in Node environment', async function () {
    try {
      await getImgBase64('https://example.com/image.png');
      expect.fail('Should have thrown');
    } catch (err: any) {
      expect(err.message).to.equal('getImgBase64 can only run in browser environment');
    }
  });
});
