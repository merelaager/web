const TEST_KEY = process.env.REGISTRATION_TEST_KEY;

// Allows submitting the registration form before registration opens.
export const hasTestAccess = (request: Request): boolean =>
  !!TEST_KEY && new URL(request.url).searchParams.get("test") === TEST_KEY;
