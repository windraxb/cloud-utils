import { expect } from 'chai';
import { isValidBankNo } from '../src/main';

describe('#isValidBankNo() 是否为有效银行卡号', function () {
  it('should return true for valid 10-digit bank card number', function () {
    expect(isValidBankNo('6234567890')).to.equal(true);
  });

  it('should return true for valid 19-digit bank card number', function () {
    expect(isValidBankNo('6222026006705354217')).to.equal(true);
  });

  it('should return false for number starting with 0', function () {
    expect(isValidBankNo('0234567890')).to.equal(false);
  });

  it('should return false for too short number', function () {
    expect(isValidBankNo('123456789')).to.equal(false);
  });

  it('should return false for too long number (31 digits)', function () {
    expect(isValidBankNo('1234567890123456789012345678901')).to.equal(false);
  });

  it('should return false for number with letters', function () {
    expect(isValidBankNo('623456789a')).to.equal(false);
  });
});
