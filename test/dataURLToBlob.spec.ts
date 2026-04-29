import { expect } from 'chai';
import { dataURLToBlob } from '../src/main';

describe('#dataURLToBlob() base64转blob', function () {
  it('should convert a non-base64 data URL to a Blob', function () {
    const uri = 'data:text/plain,hello%20world';
    const result = dataURLToBlob(uri);
    expect(result).to.be.instanceOf(Blob);
    expect(result.type).to.equal('text/plain');
  });

  // Base64 path requires window.atob which is not available in Node
  it('should convert a base64 data URL to a Blob when window is available', function () {
    if (typeof window === 'undefined') {
      this.skip();
    }
    const uri = 'data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTAyNCAxMDI0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZGVmcz48c3R5bGUvPjwvZGVmcz48cGF0aCBkPSJNOTU5LjQzNiAyNDMuNUwzNzcuNDEzIDg3MC4yNyA2NC4wMiA0NjcuMzQ0bDExNC43MjctOTcuOTMgMTk4LjY2NiAyMDcuMDYgNDkyLjQ4Mi00MjIuNTEgODkuNTQgODkuNTM3em0wIDAiIGZpbGw9IiM0M2E5ZjEiLz48L3N2Zz4=';
    const result = dataURLToBlob(uri);
    expect(result).to.be.instanceOf(Blob);
    expect(result.type).to.equal('image/svg+xml');
    expect(result.size).to.be.greaterThan(0);
  });
});
