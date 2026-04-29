import { expect } from 'chai';
import { inUCBrowser } from '../src/main';

describe('#inUCBrowser() 是否为UC浏览器内核', function () {
  it('should return false in Node environment', function () {
    expect(inUCBrowser()).to.equal(false);
  });
});
