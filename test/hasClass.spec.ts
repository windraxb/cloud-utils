import { expect } from 'chai';
import { hasClass } from '../src/main';

describe('#hasClass() 元素是否包含某个class', function () {
  it('should return false when element is null', function () {
    expect(hasClass(null, 'test')).to.equal(false);
  });

  it('should return false when cls is empty', function () {
    expect(hasClass({ className: 'box' }, '')).to.equal(false);
  });

  it('should return true when class is present via classList', function () {
    const el = {
      classList: {
        contains: (cls: string) => cls === 'flex'
      }
    };
    expect(hasClass(el as any, 'flex')).to.equal(true);
  });

  it('should return false when class is not present via classList', function () {
    const el = {
      classList: {
        contains: () => false
      }
    };
    expect(hasClass(el as any, 'other')).to.equal(false);
  });

  it('should return true when class is present via className fallback', function () {
    const el = { className: 'box flex active' };
    expect(hasClass(el as any, 'flex')).to.equal(true);
  });

  it('should return false when class is not present via className fallback', function () {
    const el = { className: 'box active' };
    expect(hasClass(el as any, 'flex')).to.equal(false);
  });

  it('should throw error when cls contains space', function () {
    expect(() => hasClass({ className: 'box' } as any, 'a b')).to.throw('className should not contain space.');
  });
});
