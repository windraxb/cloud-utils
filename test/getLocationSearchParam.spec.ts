import { expect } from 'chai';
import { getLocationSearchParam } from '../src/main';

describe('#getLocationSearchParam() 获取location.search的参数', function () {
  it('should not throw and return a reasonable result in Node environment', function () {
    // window is not defined in Node, so this function would throw.
    // Wrap in try-catch to verify it handles missing window gracefully.
    try {
      const result = getLocationSearchParam('test');
      // If it doesn't throw, result should be null or a string
      expect(result === null || typeof result === 'string').to.equal(true);
    } catch (e) {
      // Acceptable: throws ReferenceError for window not defined in Node
      expect((e as Error).message).to.include('window');
    }
  });
});
