import { fakerEN_ZA as faker } from '@faker-js/faker';

export interface NewUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  group: string;
}

/** The group the assessment says to register into. */
export const REGISTRATION_GROUP = 'Do Not Use';

/**
 * Admin account used to approve the new user and make it an admin.
 * The password is never in the code: set ADMIN_PASSWORD in .env (local) or GitHub secrets (CI).
 */
export const adminUser = {
  get email(): string {
    return process.env.ADMIN_EMAIL || 'jugzin@gmail.com';
  },
  get password(): string {
    return required('ADMIN_PASSWORD');
  },
};

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. Add it to .env locally or as a GitHub Actions secret.`);
  return value;
}

/**
 * A realistic South African user on every run, e.g. Lisa Nair, lisa.nair.ceejay48213077@mailinator.com.
 * The email is unique on every run (clock digits + random digits) and carries "ceejay" so test users are easy to find.
 * mailinator.com is a public test inbox, so any approval email the site sends goes nowhere private.
 */
export function createUniqueUser(): NewUser {
  const firstName = faker.person.firstName().replace(/[^A-Za-z]/g, '') || 'Thabo';
  const lastName = faker.person.lastName().replace(/[^A-Za-z]/g, '') || 'Mokoena';
  // Last 6 digits of the clock + 2 random digits: unique on every run, but still looks like a normal address.
  const tag = `${String(Date.now()).slice(-6)}${faker.number.int({ min: 10, max: 99 })}`;
  return {
    firstName,
    lastName,
    email: `${firstName}.${lastName}.ceejay${tag}@mailinator.com`.toLowerCase(),
    password: `${firstName}@${faker.number.int({ min: 100000, max: 999999 })}`,
    group: REGISTRATION_GROUP,
  };
}git sta