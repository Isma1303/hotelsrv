import type {
  HttpStatusCodeValue,
  HttpStatusInfo,
} from "./htttp-status-code.interface.ts";

export interface Response<TData = unknown> {
  ok: boolean;
  status: HttpStatusCodeValue;
  message: HttpStatusInfo;
  data?: TData;
  error?: string;
}
