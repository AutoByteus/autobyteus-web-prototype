import type { Identity } from '~/prototype/runtime-accounts/accountsWorld';

/** Only where two accounts have the same email: the organization that tells them apart. */
export const sharedEmailOrganization = (accounts: readonly Identity[], who: Identity): string | null =>
  who.email !== null && accounts.filter((one) => one.email?.toLowerCase() === who.email?.toLowerCase()).length > 1 ? who.organization : null;

/** An account in a sentence: "alex@gmail.com", or "alex@gmail.com (Northwind)" where two have the same email. */
export const accountNameOf = (accounts: readonly Identity[], who: Identity, unknown: string): string => {
  if (who.email === null) return unknown;
  const organization = sharedEmailOrganization(accounts, who);
  return organization ? `${who.email} (${organization})` : who.email;
};
