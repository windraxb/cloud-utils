import { expect } from 'chai';
import { deepMapKeys } from '../src/main';

describe('#deepMapKeys() 深层映射对象键', function () {
  it('should map keys to uppercase', function () {
    const obj = { foo: '1', bar: { baz: '2' } };
    const result = deepMapKeys(obj, key => key.toUpperCase());
    expect(result).to.eql({ FOO: '1', BAR: { BAZ: '2' } });
  });

  it('should map keys in nested arrays', function () {
    const obj = {
      nested: {
        child: {
          withArray: [
            { grandChild: ['hello'] }
          ]
        }
      }
    };
    const result = deepMapKeys(obj, key => key.toUpperCase());
    expect(result).to.eql({
      NESTED: {
        CHILD: {
          WITHARRAY: [
            { GRANDCHILD: ['hello'] }
          ]
        }
      }
    });
  });

  it('should return primitives as-is', function () {
    expect(deepMapKeys('string', key => key)).to.equal('string');
    expect(deepMapKeys(42, key => key)).to.equal(42);
    expect(deepMapKeys(null, key => key)).to.equal(null);
  });

  it('should handle arrays at top level', function () {
    const arr = [{ a: 1 }, { b: 2 }];
    const result = deepMapKeys(arr, key => key.toUpperCase());
    expect(result).to.eql([{ A: 1 }, { B: 2 }]);
  });

  it('should handle empty objects', function () {
    const result = deepMapKeys({}, key => key.toUpperCase());
    expect(result).to.eql({});
  });
});
