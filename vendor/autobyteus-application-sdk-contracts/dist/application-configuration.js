/**
 * Application configuration: the typed settings an application declares in `application.json`
 * (`configurationFields`), their value validation, the Studio view/save contract, and the backend
 * context API (`context.configuration`). Secret fields never carry a value in any of these types
 * except the one write-only `SET_SECRET` change and the host-to-worker resolve result.
 */
export const APPLICATION_CONFIGURATION_REDACTION_MARKER = "<redacted-secret>";
export const APPLICATION_CONFIGURATION_FIELD_KEY_PATTERN = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;
export const APPLICATION_CONFIGURATION_FIELD_KINDS = [
    "text",
    "number",
    "boolean",
    "choice",
    "multiChoice",
    "secret",
];
export const APPLICATION_CONFIGURATION_ERROR_CODES = [
    "NOT_DECLARED",
    "NOT_SET",
    "VAULT_UNAVAILABLE",
];
export const isApplicationConfigurationErrorCode = (value) => typeof value === "string"
    && APPLICATION_CONFIGURATION_ERROR_CODES.includes(value);
/**
 * A value-free failure of `context.configuration`; the message never contains a value.
 *
 * `instanceof` recognises an error by its name and code, not by class identity: an application's self-contained backend
 * bundle carries its own copy of this class, and the worker's host bridge throws the host's copy.
 */
export class ApplicationConfigurationError extends Error {
    code;
    static [Symbol.hasInstance](value) {
        return value instanceof Error
            && value.name === "ApplicationConfigurationError"
            && isApplicationConfigurationErrorCode(value.code);
    }
    constructor(code, message) {
        super(message);
        this.name = "ApplicationConfigurationError";
        this.code = code;
    }
}
export class ApplicationConfigurationDeclarationParseError extends Error {
    constructor(message) {
        super(message);
        this.name = "ApplicationConfigurationDeclarationParseError";
    }
}
const isRecord = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const parseError = (message) => new ApplicationConfigurationDeclarationParseError(message);
const compilePattern = (pattern) => new RegExp(`^(?:${pattern})$`);
const isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);
const issue = (message) => ({ code: "INVALID_VALUE", message });
/**
 * The one definition of a valid non-secret value. Used for declaration defaults, saves, reads and the web form.
 * Returns null when the value is valid for the field.
 */
export const validateApplicationConfigurationValue = (field, value) => {
    switch (field.kind) {
        case "text": {
            if (typeof value !== "string")
                return issue(`${field.label} must be text.`);
            if (field.maxLength !== undefined && value.length > field.maxLength) {
                return issue(`${field.label} must be at most ${field.maxLength} characters.`);
            }
            if (field.pattern !== undefined && !compilePattern(field.pattern).test(value)) {
                return issue(`${field.label} does not match the required format.`);
            }
            return null;
        }
        case "number": {
            if (!isFiniteNumber(value))
                return issue(`${field.label} must be a number.`);
            if (field.integer && !Number.isInteger(value))
                return issue(`${field.label} must be a whole number.`);
            if (field.min !== undefined && value < field.min)
                return issue(`${field.label} must be at least ${field.min}.`);
            if (field.max !== undefined && value > field.max)
                return issue(`${field.label} must be at most ${field.max}.`);
            return null;
        }
        case "boolean":
            return typeof value === "boolean" ? null : issue(`${field.label} must be on or off.`);
        case "choice":
            return typeof value === "string" && field.options.some((option) => option.value === value)
                ? null
                : issue(`${field.label} must be one of the listed options.`);
        case "multiChoice":
            return Array.isArray(value)
                && new Set(value).size === value.length
                && value.every((item) => field.options.some((option) => option.value === item))
                ? null
                : issue(`${field.label} must be a set of the listed options.`);
    }
};
const COMMON_KEYS = ["key", "label", "description", "kind", "required"];
const KIND_KEYS = {
    text: ["default", "maxLength", "pattern"],
    number: ["default", "min", "max", "integer"],
    boolean: ["default"],
    choice: ["default", "options"],
    multiChoice: ["default", "options"],
    secret: [],
};
const parseOptions = (value, at) => {
    if (!Array.isArray(value) || value.length === 0)
        throw parseError(`${at}.options must not be empty.`);
    const seen = new Set();
    return Object.freeze(value.map((entry, index) => {
        const optionAt = `${at}.options[${index}]`;
        if (!isRecord(entry))
            throw parseError(`${optionAt} must be an object.`);
        const unknown = Object.keys(entry).find((key) => key !== "value" && key !== "label");
        if (unknown)
            throw parseError(`${optionAt} contains unsupported key '${unknown}'.`);
        if (typeof entry.value !== "string" || !entry.value)
            throw parseError(`${optionAt}.value must be a non-empty string.`);
        if (typeof entry.label !== "string" || !entry.label.trim())
            throw parseError(`${optionAt}.label must be a non-empty string.`);
        if (seen.has(entry.value))
            throw parseError(`${at}.options contains duplicate value '${entry.value}'.`);
        seen.add(entry.value);
        return Object.freeze({ value: entry.value, label: entry.label });
    }));
};
const optionalFiniteNumber = (value, at) => {
    if (value === undefined)
        return undefined;
    if (!isFiniteNumber(value))
        throw parseError(`${at} must be a finite number.`);
    return value;
};
const parseField = (entry, index, fieldName) => {
    const at = `${fieldName}[${index}]`;
    if (!isRecord(entry))
        throw parseError(`${at} must be an object.`);
    if (typeof entry.key !== "string" || !APPLICATION_CONFIGURATION_FIELD_KEY_PATTERN.test(entry.key)) {
        throw parseError(`${at}.key must match ${APPLICATION_CONFIGURATION_FIELD_KEY_PATTERN.source}.`);
    }
    const key = entry.key;
    const named = `${at} ('${key}')`;
    const kind = entry.kind;
    if (typeof kind !== "string" || !APPLICATION_CONFIGURATION_FIELD_KINDS.includes(kind)) {
        throw parseError(`${named}.kind is unsupported.`);
    }
    const fieldKind = kind;
    const allowed = new Set([...COMMON_KEYS, ...KIND_KEYS[fieldKind]]);
    const unknownKey = Object.keys(entry).find((candidate) => !allowed.has(candidate));
    if (unknownKey === "default" && fieldKind === "secret") {
        throw parseError(`${named}: a secret field cannot have a default.`);
    }
    if (unknownKey)
        throw parseError(`${named} contains unsupported key '${unknownKey}'.`);
    if (typeof entry.label !== "string" || !entry.label.trim())
        throw parseError(`${named}.label must be a non-empty string.`);
    if (entry.description !== undefined && (typeof entry.description !== "string" || !entry.description.trim())) {
        throw parseError(`${named}.description must be a non-empty string.`);
    }
    if (entry.required !== undefined && typeof entry.required !== "boolean") {
        throw parseError(`${named}.required must be a boolean.`);
    }
    const base = {
        key,
        label: entry.label,
        ...(entry.description !== undefined ? { description: entry.description } : {}),
        ...(entry.required !== undefined ? { required: entry.required } : {}),
    };
    let field;
    switch (fieldKind) {
        case "text": {
            const maxLength = optionalFiniteNumber(entry.maxLength, `${named}.maxLength`);
            if (maxLength !== undefined && (!Number.isInteger(maxLength) || maxLength < 1)) {
                throw parseError(`${named}.maxLength must be a positive integer.`);
            }
            if (entry.pattern !== undefined) {
                if (typeof entry.pattern !== "string")
                    throw parseError(`${named}.pattern must be a string.`);
                try {
                    compilePattern(entry.pattern);
                }
                catch {
                    throw parseError(`${named}.pattern is not a valid regular expression.`);
                }
            }
            field = {
                ...base,
                kind: "text",
                ...(entry.default !== undefined ? { default: entry.default } : {}),
                ...(maxLength !== undefined ? { maxLength } : {}),
                ...(entry.pattern !== undefined ? { pattern: entry.pattern } : {}),
            };
            break;
        }
        case "number": {
            const min = optionalFiniteNumber(entry.min, `${named}.min`);
            const max = optionalFiniteNumber(entry.max, `${named}.max`);
            if (min !== undefined && max !== undefined && min > max)
                throw parseError(`${named}.min must not exceed max.`);
            if (entry.integer !== undefined && typeof entry.integer !== "boolean") {
                throw parseError(`${named}.integer must be a boolean.`);
            }
            field = {
                ...base,
                kind: "number",
                ...(entry.default !== undefined ? { default: entry.default } : {}),
                ...(min !== undefined ? { min } : {}),
                ...(max !== undefined ? { max } : {}),
                ...(entry.integer !== undefined ? { integer: entry.integer } : {}),
            };
            break;
        }
        case "boolean":
            field = { ...base, kind: "boolean", ...(entry.default !== undefined ? { default: entry.default } : {}) };
            break;
        case "choice":
            field = {
                ...base,
                kind: "choice",
                ...(entry.default !== undefined ? { default: entry.default } : {}),
                options: parseOptions(entry.options, named),
            };
            break;
        case "multiChoice":
            field = {
                ...base,
                kind: "multiChoice",
                ...(entry.default !== undefined ? { default: entry.default } : {}),
                options: parseOptions(entry.options, named),
            };
            break;
        case "secret":
            field = { ...base, kind: "secret" };
            break;
    }
    if (field.kind !== "secret" && field.default !== undefined && validateApplicationConfigurationValue(field, field.default)) {
        throw parseError(`${named}: default does not satisfy the field's validation.`);
    }
    return Object.freeze(field);
};
/** Parses `configurationFields`. Absent or null means no fields. Throws `ApplicationConfigurationDeclarationParseError`. */
export const parseApplicationConfigurationFields = (value, fieldName = "configurationFields") => {
    if (value === undefined || value === null)
        return Object.freeze([]);
    if (!Array.isArray(value))
        throw parseError(`${fieldName} must be an array.`);
    const keys = new Set();
    const fields = value.map((entry, index) => {
        const field = parseField(entry, index, fieldName);
        if (keys.has(field.key))
            throw parseError(`${fieldName} contains duplicate key '${field.key}'.`);
        keys.add(field.key);
        return field;
    });
    return Object.freeze(fields);
};
//# sourceMappingURL=application-configuration.js.map