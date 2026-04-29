import { expect } from 'chai';
import { getDayOfYear } from '../src/main';

describe('#getDayOfYear() 获取某个日期是当年中的第几天', function () {
  it('should return 1 for Jan 1st', function () {
    expect(getDayOfYear('2014-01-01')).to.equal(1);
  });

  it('should return 10 for Jan 10th', function () {
    expect(getDayOfYear('2014-01-10')).to.equal(10);
  });

  it('should return correct day for mid-year date', function () {
    // July 1 in a non-leap year = day 182
    expect(getDayOfYear('2014-07-01')).to.equal(182);
  });

  it('should return correct day for Dec 31 in non-leap year', function () {
    expect(getDayOfYear('2014-12-31')).to.equal(365);
  });

  it('should return correct day for Dec 31 in leap year', function () {
    expect(getDayOfYear('2016-12-31')).to.equal(366);
  });

  it('should accept Date object input', function () {
    const date = new Date('2014-01-10');
    expect(getDayOfYear(date)).to.equal(10);
  });
});
