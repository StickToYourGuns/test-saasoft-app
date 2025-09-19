export type AccountType = 'ldap' | 'local';

export type Label = { text: string };

export interface Account {
    id: string;
    labels: Label[];
    type: AccountType;
    login: string;
    password: string | null;
}