import { expect } from 'chai';
import { formatDate } from '../src/main';

describe('#formatDate() Date转化为指定格式的String', function () {
  it('should format date with default pattern yyyy-MM-dd HH:mm:ss', function () {
    const date = new Date(2020, 0, 1, 12, 30, 45);
    const result = formatDate(date);
    expect(result).to.equal('2020-01-01 12:30:45');
  });

  it('should format date with custom pattern', function () {
    const date = new Date(2020, 5, 15, 8, 5, 3);
    const result = formatDate(date, 'yyyy-MM-dd');
    expect(result).to.equal('2020-06-15');
  });

  it('should format date with 12-hour format', function () {
    const date = new Date(2020, 0, 1, 14, 30, 0);
    const result = formatDate(date, 'yyyy-MM-dd hh:mm:ss');
    expect(result).to.equal('2020-01-01 02:30:00');
  });

  it('should accept a timestamp number', function () {
    const timestamp = new Date(2020, 0, 1, 0, 0, 0).getTime();
    const result = formatDate(timestamp, 'yyyy-MM-dd');
    expect(result).to.equal('2020-01-01');
  });

  it('should accept a date string', function () {
    const result = formatDate('2020-01-01 12:00:00', 'yyyy-MM-dd');
    expect(result).to.equal('2020-01-01');
  });

  it('should include quarter', function () {
    const date = new Date(2020, 1, 15); // February = Q1
    const result = formatDate(date, 'q');
    expect(result).to.equal('1');
  });

  it('should include milliseconds', function () {
    const date = new Date(2020, 0, 1, 0, 0, 0, 123);
    const result = formatDate(date, 'S');
    expect(result).to.equal('123');
  });

  it('should include year with short format', function () {
    const date = new Date(2020, 0, 1);
    const result = formatDate(date, 'yy-MM-dd');
    expect(result).to.equal('20-01-01');
  });
});
