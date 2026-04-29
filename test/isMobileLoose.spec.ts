import { expect } from 'chai';
import { isMobileLoose } from '../src/main';

describe('#isMobileLoose() 是否为有效手机号(宽松)', function () {
  it('should return true for valid Chinese mobile with 0086 prefix', function () {
    expect(isMobileLoose('008618311006933')).to.equal(true);
  });

  it('should return true for valid Chinese mobile with +86 prefix', function () {
    expect(isMobileLoose('+8617888829981')).to.equal(true);
  });

  it('should return true for 11-digit number starting with 1', function () {
    expect(isMobileLoose('19119255642')).to.equal(true);
  });

  it('should return false for number not starting with 1', function () {
    expect(isMobileLoose('29119255642')).to.equal(false);
  });

  it('should return false for empty string', function () {
    expect(isMobileLoose('')).to.equal(false);
  });

  it('should return false for too short number', function () {
    expect(isMobileLoose('13800138')).to.equal(false);
  });
});
