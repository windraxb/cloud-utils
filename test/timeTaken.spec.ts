import { expect } from 'chai';
import { timeTaken } from '../src/main';

describe('#timeTaken() 测试函数所花费的时间', function () {
  it('should return the result of the callback', function () {
    const result = timeTaken(() => Math.pow(2, 10));
    expect(result).to.equal(1024);
  });

  it('should return the result of a simple callback', function () {
    const result = timeTaken(() => 42);
    expect(result).to.equal(42);
  });

  it('should return string result from callback', function () {
    const result = timeTaken(() => 'hello');
    expect(result).to.equal('hello');
  });

  it('should throw error when callback is not a function', function () {
    expect(() => (timeTaken as any)('not a function')).to.throw('callback 必须为可执行的函数');
  });

  it('should throw error when no argument is provided', function () {
    expect(() => (timeTaken as any)()).to.throw('callback 必须为可执行的函数');
  });
});
