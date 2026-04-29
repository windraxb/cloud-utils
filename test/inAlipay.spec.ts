import { expect } from 'chai';
import { inAlipay } from '../src/main';

describe('#inAlipay() 是否为支付宝内核', function () {
  it('inAlipay() should return false', function () {
    expect(inAlipay()).to.not.be.ok;
  });
});
