import { expect } from 'chai';
import { isValidBase64Format } from '../src/main';

describe('#isValidBase64Format() 是否为有效base64格式', function () {
  it('should return true for valid base64 data URL', function () {
    expect(isValidBase64Format('data:image/gif;base64,xxxx==')).to.equal(true);
  });

  it('should return true for valid base64 with PNG mime type', function () {
    expect(isValidBase64Format('data:image/png;base64,iVBORw0KGgo=')).to.equal(true);
  });

  it('should return false for non-base64 string', function () {
    expect(isValidBase64Format('not a base64 string')).to.equal(false);
  });

  it('should return false for empty string', function () {
    expect(isValidBase64Format('')).to.equal(false);
  });

  it('should return true for data URL without base64 encoding', function () {
    expect(isValidBase64Format('data:text/plain,hello')).to.equal(true);
  });
});
