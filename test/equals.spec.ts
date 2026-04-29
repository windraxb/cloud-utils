import { expect } from 'chai';
import { equals } from '../src/main';

describe('#equals() 深入比较两个值是否相等', function () {
  it('should return true for equal primitives', function () {
    expect(equals(1, 1)).to.equal(true);
    expect(equals('hello', 'hello')).to.equal(true);
    expect(equals(true, true)).to.equal(true);
  });

  it('should return false for different primitives', function () {
    expect(equals(1, 2)).to.equal(false);
    expect(equals('a', 'b')).to.equal(false);
  });

  it('should return true for deep equal objects', function () {
    const a = { a: [2, { e: 3 }], b: [4], c: 'foo' };
    const b = { a: [2, { e: 3 }], b: [4], c: 'foo' };
    expect(equals(a, b)).to.equal(true);
  });

  it('should return false for objects with different values', function () {
    expect(equals({ a: 1 }, { a: 2 })).to.equal(false);
  });

  it('should return false for objects with different keys', function () {
    expect(equals({ a: 1 }, { b: 1 })).to.equal(false);
  });

  it('should handle null and undefined', function () {
    expect(equals(null, null)).to.equal(true);
    expect(equals(undefined, undefined)).to.equal(true);
    expect(equals(null, undefined)).to.equal(false);
  });

  it('should handle 0 vs null', function () {
    expect(equals(0, null)).to.equal(false);
  });

  it('should compare Date instances', function () {
    const d1 = new Date('2020-01-01');
    const d2 = new Date('2020-01-01');
    expect(equals(d1, d2)).to.equal(true);
  });

  it('should compare arrays', function () {
    expect(equals([1, 2, 3], [1, 2, 3])).to.equal(true);
    expect(equals([1, 2, 3], [1, 2, 4])).to.equal(false);
    expect(equals([1, 2], [1, 2, 3])).to.equal(false);
  });
});
