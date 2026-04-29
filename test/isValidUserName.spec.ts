import { expect } from 'chai';
import { isValidUserName } from '../src/main';

describe('#isValidUserName() 是否为有效用户名', function () {
  it('should return true for valid username with underscore', function () {
    expect(isValidUserName('xiaohua_qq')).to.equal(true);
  });

  it('should return true for valid username with hyphen', function () {
    expect(isValidUserName('my-user')).to.equal(true);
  });

  it('should return true for alphanumeric username', function () {
    expect(isValidUserName('user123')).to.equal(true);
  });

  it('should return false for username that is too short', function () {
    expect(isValidUserName('abc')).to.equal(false);
  });

  it('should return false for username that is too long', function () {
    expect(isValidUserName('a'.repeat(17))).to.equal(false);
  });

  it('should return false for username with special characters', function () {
    expect(isValidUserName('user@name')).to.equal(false);
  });

  it('should respect custom minLength and maxLength', function () {
    expect(isValidUserName('abc', 3, 10)).to.equal(true);
    expect(isValidUserName('abcdefghijk', 3, 10)).to.equal(false);
  });

  it('should return false for empty string', function () {
    expect(isValidUserName('')).to.equal(false);
  });
});
