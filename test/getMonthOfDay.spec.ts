import { expect } from 'chai';
import { getMonthOfDay } from '../src/main';

describe('#getMonthOfDay() 获取某月有多少天', function () {
  it('getMonthOfDay(\'2018-1-29\') should return 31', function () {
    expect(getMonthOfDay('2018-1-29')).to.eql(31);
  });
});

