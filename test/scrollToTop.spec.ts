import { expect } from 'chai';
import { scrollToTop } from '../src/main';

describe('#scrollToTop() 滚动到顶部', function () {
  it('should not throw in Node environment', function () {
    expect(() => scrollToTop()).to.not.throw();
  });
});
