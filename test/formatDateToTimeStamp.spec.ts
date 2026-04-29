import { expect } from 'chai';
import { formatDateToTimeStamp } from '../src/main';

describe('#formatDateToTimeStamp() 获取指定时间unix时间戳', function () {
  it('should convert "20160126 12:00:00" to timestamp', function () {
    expect(formatDateToTimeStamp('20160126 12:00:00')).to.equal(1453780800000);
  });

  it('should convert "2016-01-26 12:00:00" to timestamp', function () {
    expect(formatDateToTimeStamp('2016-01-26 12:00:00')).to.equal(1453780800000);
  });

  it('should convert "2016.01.26 12:00:00" to timestamp', function () {
    expect(formatDateToTimeStamp('2016.01.26 12:00:00')).to.equal(1453780800000);
  });

  it('should convert "20160126" (date only) to timestamp', function () {
    expect(formatDateToTimeStamp('20160126')).to.equal(1453737600000);
  });

  it('should handle trailing .0 in date string', function () {
    expect(formatDateToTimeStamp('2016-01-26 12:00:00.0')).to.equal(1453780800000);
  });

  it('should throw TypeError for non-string input', function () {
    expect(() => (formatDateToTimeStamp as any)(123)).to.throw(TypeError, '数据类型必须是 string');
  });
});
