import { describe, expect, it } from 'vitest';
import { csvEscape, csvSerialize } from '../../utils/csv';

describe('CSV utilities', () => {
  it('escapes fields and serializes headers and rows', () => {
    expect(csvEscape('A "quoted", value')).toBe('"A ""quoted"", value"');
    expect(csvSerialize(
      ['name', 'city', 'active'],
      [['One', 'Nashville', true], ['Two\nLine', null, false]],
    )).toBe(
      'name,city,active\n' +
      'One,Nashville,true\n' +
      '"Two\nLine",,false\n',
    );
  });
});
