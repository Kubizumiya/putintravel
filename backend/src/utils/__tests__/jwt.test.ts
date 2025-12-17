import { describe, expect, it } from 'vitest';
import { signToken } from '../jwt';
import jwt from 'jsonwebtoken';

describe('jwt utils', () => {
  it('signs payload with default secret', () => {
    const token = signToken({ userId: '123', role: 'customer' });
    const payload = jwt.decode(token) as jwt.JwtPayload;
    expect(payload.userId).toBe('123');
    expect(payload.role).toBe('customer');
  });
});

