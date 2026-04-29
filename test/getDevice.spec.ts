import { expect } from 'chai';
import { getDevice } from '../src/main';

describe('#getDevice() 获取移动设备信息', function () {
  it('should return default device info in Node environment', function () {
    const result = getDevice();
    expect(result).to.have.property('androidChrome', false);
    expect(result).to.have.property('ipad', false);
    expect(result).to.have.property('iphone', false);
    expect(result).to.have.property('android', false);
    expect(result).to.have.property('ios', false);
    expect(result).to.have.property('os', null);
    expect(result).to.have.property('osVersion', null);
    expect(result).to.have.property('webView', false);
  });
});
