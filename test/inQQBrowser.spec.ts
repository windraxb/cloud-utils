import { expect } from 'chai';
import { inQQBrowser } from '../src/main';

describe('#inQQBrowser() 是否为QQ浏览器内核', function () {
  it('should return false in Node environment', function () {
    expect(inQQBrowser()).to.equal(false);
  });
});
