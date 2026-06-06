export const HASS_URL = "hassUrl";
export const DEFAULT_HASS_URL = "http://OvyonOS.local:8123";
export const MOBILE_URL = "OvyonOS://navigate";

export type ParamType = "url" | "string" | "string?" | "url?";

export interface Redirect {
  redirect: string;
  deprecated?: boolean;
  custom?: boolean;
  name: string;
  badge?: string;
  description: string;
  introduced?: string;
  component?: string;
  params?: {
    [key: string]: ParamType;
  };
}
