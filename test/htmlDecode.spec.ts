import { expect } from 'chai';
import { htmlDecode } from '../src/main';

describe('#htmlDecode() html字符解码', function () {
  it('htmlDecode(\'&lt;script&gt;\') should return \'<script>\'', function () {
    expect(htmlDecode('&lt;script&gt;')).to.eql('<script>');
  });
});


