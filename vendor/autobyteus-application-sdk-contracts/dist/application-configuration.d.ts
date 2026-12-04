/**
 * Application configuration: the typed settings an application declares in `application.json`
 * (`configurationFields`), their value validation, the Studio view/save contract, and the backend
 * context API (`context.configuration`). Secret fields never carry a value in any of these types
 * except the one write-only `SET_SECRET` change and the host-to-worker resolve result.
 */
export declare const APPLICATION_CONFIGURATION_REDACTION_MARKER: "<redacted-secret>";
export declare const APPLICATION_CONFIGURATION_FIELD_KEY_PATTERN: RegExp;
export declare const APPLICATION_CONFIGURATION_FIELD_KINDS: readonly ["text", "number", "boolean", "choice", "multiChoice", "secret"];
export type ApplicationConfigurationFieldKind = (typeof APPLICATION_CONFIGURATION_FIELD_KINDS)[number];
export type ApplicationConfigurationOption = Readonly<{
    value: string;
    label: string;
}>;
type ApplicationConfigurationFieldBase = Readonly<{
    key: string;
    label: string;
    description?: string;
    required?: boolean;
}>;
export type ApplicationConfigurationTextField = ApplicationConfigurationFieldBase & Readonly<{
    kind: "text";
    default?: string;
    maxLength?: number;
    /** A full-match regular expression. */
    pattern?: string;
}>;
export type ApplicationConfigurationNumberField = ApplicationConfigurationFieldBase & Readonly<{
    kind: "number";
    default?: number;
    min?: number;
    max?: number;
    integer?: boolean;
}>;
export type ApplicationConfigurationBooleanField = ApplicationConfigurationFieldBase & Readonly<{
    kind: "boolean";
    default?: boolean;
}>;
export type ApplicationConfigurationChoiceField = ApplicationConfigurationFieldBase & Readonly<{
    kind: "choice";
    default?: string;
    options: readonly ApplicationConfigurationOption[];
}>;
export type ApplicationConfigurationMultiChoiceField = ApplicationConfigurationFieldBase & Readonly<{
    kind: "multiChoice";
    default?: readonly string[];
    options: readonly ApplicationConfigurationOption[];
}>;
/** A secret has no default: a default would ship a value in the package. */
export type ApplicationConfigurationSecretField = ApplicationConfigurationFieldBase & Readonly<{
    kind: "secret";
}>;
export type ApplicationConfigurationValueFieldDeclaration = ApplicationConfigurationTextField | ApplicationConfigurationNumberField | ApplicationConfigurationBooleanField | ApplicationConfigurationChoiceField | ApplicationConfigurationMultiChoiceField;
export type ApplicationConfigurationFieldDeclaration = ApplicationConfigurationValueFieldDeclaration | ApplicationConfigurationSecretField;
export type ApplicationConfigurationValue = string | number | boolean | readonly string[];
export type ApplicationConfigurationSecretState = "SET" | "NOT_SET" | "UNAVAILABLE";
export type ApplicationConfigurationValueIssue = Readonly<{
    code: "INVALID_VALUE";
    message: string;
}>;
export type ApplicationConfigurationFieldState = Readonly<{
    kind: "VALUE";
    source: "SAVED" | "DEFAULT" | "NONE";
    value: ApplicationConfigurationValue | null;
    issue: ApplicationConfigurationValueIssue | null;
}> | Readonly<{
    kind: "SECRET";
    secretState: ApplicationConfigurationSecretState;
}>;
export type ApplicationConfigurationReadinessIssueCode = "REQUIRED_MISSING" | "INVALID_VALUE" | "SECRET_NOT_SET" | "SECRET_UNAVAILABLE";
export type ApplicationConfigurationReadinessIssue = Readonly<{
    fieldKey: string;
    code: ApplicationConfigurationReadinessIssueCode;
    message: string;
}>;
export type ApplicationConfigurationReadiness = Readonly<{
    status: "READY" | "INCOMPLETE";
    issues: readonly ApplicationConfigurationReadinessIssue[];
}>;
export type ApplicationConfigurationFieldView = Readonly<{
    field: ApplicationConfigurationFieldDeclaration;
    state: ApplicationConfigurationFieldState;
}>;
export type ApplicationConfigurationView = Readonly<{
    fields: readonly ApplicationConfigurationFieldView[];
    readiness: ApplicationConfigurationReadiness;
}>;
export type ApplicationConfigurationChange = Readonly<{
    key: string;
    action: "SET_VALUE";
    value: ApplicationConfigurationValue;
}> | Readonly<{
    key: string;
    action: "SET_SECRET";
    secret: string;
}> | Readonly<{
    key: string;
    action: "CLEAR";
}>;
export type ApplicationConfigurationSaveRequest = Readonly<{
    changes: readonly ApplicationConfigurationChange[];
}>;
/** What the backend sees: non-secret effective values (null = no valid value) and each secret's state. */
export type ApplicationConfigurationSnapshot = Readonly<{
    values: Readonly<Record<string, ApplicationConfigurationValue | null>>;
    secrets: Readonly<Record<string, ApplicationConfigurationSecretState>>;
}>;
/** A resolved secret: renders as the redaction marker everywhere except an explicit `reveal()`. */
export interface ApplicationSecret {
    reveal(): string;
    toString(): string;
    toJSON(): string;
}
export type ApplicationConfiguration = {
    read: () => Promise<ApplicationConfigurationSnapshot>;
    resolveSecret: (key: string) => Promise<ApplicationSecret>;
};
export declare const APPLICATION_CONFIGURATION_ERROR_CODES: readonly ["NOT_DECLARED", "NOT_SET", "VAULT_UNAVAILABLE"];
export type ApplicationConfigurationErrorCode = (typeof APPLICATION_CONFIGURATION_ERROR_CODES)[number];
export declare const isApplicationConfigurationErrorCode: (value: unknown) => value is ApplicationConfigurationErrorCode;
/**
 * A value-free failure of `context.configuration`; the message never contains a value.
 *
 * `instanceof` recognises an error by its name and code, not by class identity: an application's self-contained backend
 * bundle carries its own copy of this class, and the worker's host bridge throws the host's copy.
 */
export declare class ApplicationConfigurationError extends Error {
    readonly code: ApplicationConfigurationErrorCode;
    static [Symbol.hasInstance](value: unknown): boolean;
    constructor(code: ApplicationConfigurationErrorCode, message: string);
}
export declare class ApplicationConfigurationDeclarationParseError extends Error {
    constructor(message: string);
}
/**
 * The one definition of a valid non-secret value. Used for declaration defaults, saves, reads and the web form.
 * Returns null when the value is valid for the field.
 */
export declare const validateApplicationConfigurationValue: (field: ApplicationConfigurationValueFieldDeclaration, value: unknown) => ApplicationConfigurationValueIssue | null;
/** Parses `configurationFields`. Absent or null means no fields. Throws `ApplicationConfigurationDeclarationParseError`. */
export declare const parseApplicationConfigurationFields: (value: unknown, fieldName?: string) => readonly ApplicationConfigurationFieldDeclaration[];
export {};
//# sourceMappingURL=application-configuration.d.ts.map