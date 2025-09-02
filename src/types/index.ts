/* eslint-disable @typescript-eslint/no-explicit-any */
import type { LucideIcon } from "lucide-react";
import type { ComponentType } from "react";

export type Theme = "dark" | "light" | "system";
export type TRole = "SUPER_ADMIN" | "ADMIN" | "PERSONAL" | "AGENT";

export interface IRouteItem {
  id?: number | string;
  title: string;
  url: string;
  component?: ComponentType;
  requiredRoles: string[] | null;

  // optional property
  icon?: LucideIcon;
  color?: string;
  textColor?: string;
}

export interface ISidebarItem {
  title: string;
  items: {
    title: string;
    url: string;
    component: ComponentType;
    [key: string]: any;
  }[];
}

interface TMeta {
  totalPage?: number;
  currentPage?: number;
  limit?: number;
  [key: string]: any;
}

export interface IResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  error?: any;
  meta?: TMeta;
}

type ZodIssue = {
  code: string;
  expected: string;
  received: string;
  path: string[];
  message: string;
};

type ErrorSource = {
  path: string;
  message: string;
};

export interface IErrorResponseData {
  success: boolean;
  message: string;
  errorSources?: ErrorSource[];
  err?: {
    issues: ZodIssue[];
    name: string;
  };
  stack?: string;
}

export interface IErrorResponse {
  status: number;
  data: IErrorResponseData;
}
