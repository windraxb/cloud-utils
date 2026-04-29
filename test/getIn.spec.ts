import { expect } from 'chai';
import { getIn } from '../src/main';

describe('#getIn() 主动防御', function () {
  it('getIn', function () {
    var props = {
      user: {
        post: [{
          comments: 'test'
        }]
      }
    };
    expect(getIn(['user', 'post', 0, 'comments'], props)).to.eql('test');
  });
});


