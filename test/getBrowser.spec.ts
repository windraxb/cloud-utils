import { expect } from 'chai';
import { getBrowser } from '../src/main';

describe('#getBrowser() 获取浏览器类型和版本号', function () {
  it('should return UNKNOW type and version in Node environment', function () {
    const result = getBrowser();
    expect(result).to.have.property('type');
    expect(result).to.have.property('version');
    expect(result.type).to.equal('UNKNOW');
    expect(result.version).to.equal('UNKNOW');
  });
});
