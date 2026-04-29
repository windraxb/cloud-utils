import { expect } from 'chai';
import { deepClone } from '../src/main';

describe('#deepClone() 深层克隆对象', function () {
  it('should return null when input is null', function () {
    expect(deepClone(null)).to.equal(null);
  });

  it('should return primitive values as-is', function () {
    expect(deepClone(42)).to.equal(42);
    expect(deepClone('hello')).to.equal('hello');
    expect(deepClone(true)).to.equal(true);
    expect(deepClone(undefined)).to.equal(undefined);
  });

  it('should clone Date instances', function () {
    const date = new Date('2020-01-01');
    const cloned = deepClone(date);
    expect(cloned).to.not.equal(date);
    expect(cloned.getTime()).to.equal(date.getTime());
  });

  it('should clone RegExp instances', function () {
    const regex = /test/gi;
    const cloned = deepClone(regex);
    expect(cloned).to.not.equal(regex);
    expect(cloned.source).to.equal(regex.source);
    expect(cloned.flags).to.equal(regex.flags);
  });

  it('should clone arrays', function () {
    const arr = [1, 'two', { three: 3 }];
    const cloned = deepClone(arr);
    expect(cloned).to.not.equal(arr);
    expect(cloned).to.eql(arr);
    expect(cloned[2]).to.not.equal(arr[2]);
  });

  it('should deep clone nested objects', function () {
    const obj = { foo: 'bar', obj: { a: 1, b: [2, 3] } };
    const cloned = deepClone(obj);
    expect(cloned).to.eql(obj);
    expect(cloned).to.not.equal(obj);
    expect(cloned.obj).to.not.equal(obj.obj);
    expect(cloned.obj.b).to.not.equal(obj.obj.b);
  });

  it('should clone an empty object', function () {
    const obj = {};
    const cloned = deepClone(obj);
    expect(cloned).to.eql({});
    expect(cloned).to.not.equal(obj);
  });
});
