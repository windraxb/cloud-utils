import { expect } from 'chai';
import { getPixelRatio } from '../src/main';

describe('#getPixelRatio() 获取设备像素比', function () {
  it('should return 1 in Node environment', function () {
    const result = getPixelRatio();
    expect(result).to.equal(1);
  });
});
