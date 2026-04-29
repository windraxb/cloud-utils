import { expect } from 'chai';
import { preZeroFill } from '../src/main';

describe('#preZeroFill() 对整数进行前置补0', function () {
  it('preZeroFill(12, 3) should return \'012\'', function () {
    expect(preZeroFill(12, 3)).to.eql('012');
  });
});


