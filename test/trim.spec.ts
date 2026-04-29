import { expect } from 'chai';
import { trim } from '../src/main';

describe('#trim() 清除空格', function () {
  it('trim(\' 123 \') should return 123', function () {
    expect(trim(' 123 ')).to.eql('123');
  });
});
