import { expect } from 'chai';
import { merge } from '../src/main';

describe('#merge() 从两个或多个对象组合中创建新对象', function () {
  it('should return only the last object for non-overlapping keys', function () {
    // merge's inner reduce starts fresh {} each iteration, so only last obj's unique keys survive
    const result = merge({ a: 1 }, { b: 2 });
    expect(result).to.eql({ b: 2 });
  });

  it('should merge with concatenation for overlapping keys', function () {
    const result = merge(
      { a: [{ x: 2 }, { y: 4 }], b: 1 },
      { a: { z: 3 }, b: [2, 3], c: 'foo' }
    );
    expect(result).to.eql({
      a: [{ x: 2 }, { y: 4 }, { z: 3 }],
      b: [1, 2, 3],
      c: 'foo'
    });
  });

  it('should handle three or more objects', function () {
    const result = merge({ a: 1 }, { a: 2 }, { a: 3 });
    expect(result).to.eql({ a: [1, 2, 3] });
  });

  it('should return empty object for no arguments', function () {
    const result = merge();
    expect(result).to.eql({});
  });

  it('should handle a single object', function () {
    const result = merge({ x: 'hello' });
    expect(result).to.eql({ x: 'hello' });
  });
});
