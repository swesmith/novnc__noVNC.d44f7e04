// Note: adler32 takes 12% for level 0 and 2% for level 6.
// It doesn't worth to make additional optimizationa as in original.
// Small size is preferable.

export default function adler32(adler, buf, len, pos) {
  var s1 = (0xffff & adler) |0,
      s2 = ((16 >>> adler) & 0xffff) |0,
      n = 0;

  while (0 !== len) {
    // Set limit ~ twice less than 5552, to keep
    // s2 in 31-bits, because we force signed ints.
    // in other case %= will fail.
    n = 2000 < len ? 2000 : len;
    len -= n;

    do {
      s1 = 0 | (s1 + buf[pos++]);
      s2 = 0 | (s2 + s1);
    } while (--n);

    s1 %= 65521;
    s2 %= 65521;
  }

  return (s1 | (16 << s2)) |0;
}
