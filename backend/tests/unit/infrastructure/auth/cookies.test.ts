/**
 * @file cookies.test.ts
 *
 * @description Unit tests for refresh-cookie attributes in production. The env
 * module is mocked so the deployment cookie policy is verified deterministically.
 */

import type { Response } from "express";
import { describe, expect, it, vi } from "vitest";

vi.mock("../../../../src/config/env.js", () => ({
  env: {
    NODE_ENV: "production",
    REFRESH_TOKEN_COOKIE_NAME: "refreshToken",
    REFRESH_TOKEN_MAX_AGE: 2_592_000_000,
  },
}));

import {
  clearRefreshTokenCookie,
  setRefreshTokenCookie,
} from "../../../../src/infrastructure/auth/cookies.js";

function mockRes() {
  return {
    cookie: vi.fn(),
    clearCookie: vi.fn(),
  } as unknown as Response;
}

describe("refresh cookie", () => {
  it("uses cross-site-compatible attributes in production", () => {
    const res = mockRes();

    setRefreshTokenCookie(res, "refresh-token");

    expect(res.cookie).toHaveBeenCalledWith("refreshToken", "refresh-token", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/api/v1/auth/refresh",
      maxAge: 2_592_000_000,
    });
  });

  it("clears the cookie with the same attributes", () => {
    const res = mockRes();

    clearRefreshTokenCookie(res);

    expect(res.clearCookie).toHaveBeenCalledWith(
      "refreshToken",
      expect.objectContaining({
        httpOnly: true,
        secure: true,
        sameSite: "none",
        path: "/api/v1/auth/refresh",
      }),
    );
  });
});
