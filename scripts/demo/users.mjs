// Demo accounts for local development only (npm run seed). Never seeded in
// production: seed.mjs refuses to run with NODE_ENV=production.
export const ADMIN = {
  email: 'admin@apsara-elearning.com',
  password: 'Admin@123',
};

export const STUDENT = {
  email: 'student@apsara-elearning.com',
  password: 'Student@123',
};

// Demo reviewers use this domain. `.test` is reserved (RFC 2606), so these can
// never be real inboxes, and it matches DEMO_EMAIL_DOMAIN in libs/contracts:
// in production the public reviews endpoint excludes it.
export const DEMO_EMAIL_DOMAIN = 'apsara-elearning.test';
