import { expect } from 'chai';
import { formatTimeAgo } from '../src/main';

describe('#formatTimeAgo() 将时间转化为几天前、几小时前、几分钟前', function () {
  it('should return "刚刚" for current time', function () {
    const result = formatTimeAgo(Date.now());
    expect(result).to.equal('刚刚');
  });

  it('should return "刚刚" for a few seconds ago', function () {
    const fiveSecondsAgo = Date.now() - 5 * 1000;
    const result = formatTimeAgo(fiveSecondsAgo);
    expect(result).to.equal('刚刚');
  });

  it('should return minutes ago format', function () {
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    const result = formatTimeAgo(fiveMinutesAgo);
    expect(result).to.match(/分钟前/);
  });

  it('should return hours ago format', function () {
    const threeHoursAgo = Date.now() - 3 * 60 * 60 * 1000;
    const result = formatTimeAgo(threeHoursAgo);
    expect(result).to.match(/小时前/);
  });

  it('should return a formatted date string for dates far in the past', function () {
    const longAgo = new Date('2020-01-01 12:00:00').getTime();
    const result = formatTimeAgo(longAgo);
    expect(result).to.match(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);
  });

  it('should accept string input', function () {
    const now = String(Date.now());
    const result = formatTimeAgo(now);
    expect(result).to.equal('刚刚');
  });
});
