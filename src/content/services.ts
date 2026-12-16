import { residential } from "./services-residential";
import { commercial } from "./services-commercial";

export { residential, commercial };
export const services = [...residential, ...commercial];
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicePath = (slug: string) => `/services/${slug}/`;
