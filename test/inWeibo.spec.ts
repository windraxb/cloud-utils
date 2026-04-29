import { expect } from 'chai';
import { inWeibo } from '../src/main';

describe('#inWeibo() 是否为微博内核', function () {
  it('should return false in Node environment', function () {
    expect(inWeibo()).to.equal(false);
  });
});
