import pluralize from 'pluralize';
import { ModuleConfig, FormField } from '@/modules/types';// adjust path if needed

/**
 * Dynamically generates a module config base from a model or route name.
 */

export function createModuleConfig<T>(
  modelOrRouteName: string,
  columns: any[] = [],
  formFields: FormField[] = []
): ModuleConfig<T> {
  const singular = pluralize.singular(modelOrRouteName);
  const plural = pluralize.plural(modelOrRouteName);

  return {
    title: `${plural.charAt(0).toUpperCase() + plural.slice(1)} List`,
    singular: singular.charAt(0).toUpperCase() + singular.slice(1),
    routePrefix: plural.toLowerCase(),
    permissionPrefix: singular.toLowerCase(),
    columns,
    formFields,
  };
}