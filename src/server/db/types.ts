import type { ColumnType } from "kysely";
export type Generated<T> = T extends ColumnType<infer S, infer I, infer U>
  ? ColumnType<S, I | undefined, U>
  : ColumnType<T, T | undefined, T>;
export type Timestamp = ColumnType<Date, Date | string, Date | string>;

export type PasswordResetToken = {
    id: string;
    userId: string;
    token: string;
    expiresAt: Timestamp;
    createdAt: Generated<Timestamp>;
};
export type Report = {
    id: string;
    key: string;
    name: string;
};
export type ReportPermission = {
    id: string;
    userId: string;
    reportId: string;
};
export type Session = {
    id: string;
    userId: string;
    expiresAt: Timestamp;
    createdAt: Generated<Timestamp>;
};
export type User = {
    id: string;
    email: string;
    name: string | null;
    isActive: Generated<boolean>;
    passwordHash: string | null;
    provider: Generated<string>;
    providerId: string | null;
    accessLevel: Generated<string>;
    createdAt: Generated<Timestamp>;
    updatedAt: Timestamp;
};
export type Database = {
    PasswordResetTokens: PasswordResetToken;
    Reports: Report;
    ReportPermissions: ReportPermission;
    Sessions: Session;
    Users: User;
};
