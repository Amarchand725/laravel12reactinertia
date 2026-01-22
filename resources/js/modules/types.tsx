export interface Permission {
  id: number;
  name: string;
}

export type PermissionOptions = {
  [module: string]: Permission[];
};

export interface FormField {
  key: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'checkbox';

  // simple checkbox
  options?: string[];

  // permission checkbox
  permissionOptions?: PermissionOptions;
  isPermission?: boolean;
}

export interface ModuleConfig<T = any> {
  title: string;                  // Page title
  routePrefix: string;            // e.g., 'users', 'roles'
  permissionPrefix: string;       // e.g., 'user', 'role'
  columns: {
    key: keyof T | string;        // The property in the data
    label: string;                 // Column header
    render?: (row: T) => React.ReactNode; // Optional custom render (like badges)
  }[];
  formFields?: FormField[];

  // 👇 NEW
  searchable?: string[];
  perPage?: number;
}