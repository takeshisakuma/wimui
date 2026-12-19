import { WimNamespace } from '../instance';
export type PasswordKey = "password_strength.fair" | "password_strength.name" | "password_strength.strong" | "password_strength.very_strong" | "password_strength.very_weak" | "password_strength.weak";
export declare const passwordNs: WimNamespace<"password", PasswordKey>;
