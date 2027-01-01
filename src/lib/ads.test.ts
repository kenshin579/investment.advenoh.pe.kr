import { describe, expect, it } from 'vitest';
import { ADS } from './ads';

describe('광고 설정', () => {
  it('광고를 켰으면 광고 단위의 번호가 있다', () => {
    if (ADS.article) expect(ADS.article.slot).toMatch(/^\d{10}$/);
  });
});
