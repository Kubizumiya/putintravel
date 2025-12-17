import { describe, expect, it } from 'vitest';
import { hashPassword, comparePassword } from '../password';

describe('password utils', () => {
  it('hashes and verifies password', async () => {
    const hash = await hashPassword('Secret123');
    expect(hash).toMatch(/^\$2[aby]\$/);
    await expect(comparePassword('Secret123', hash)).resolves.toBe(true);
    await expect(comparePassword('Wrong', hash)).resolves.toBe(false);
  });
});

