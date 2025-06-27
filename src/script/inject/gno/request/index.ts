import { v4 as uuidv4 } from 'uuid';

import type {
  GnoGetAccounts,
  GnoGetAddress,
  GnoGetBalance,
  GnoRequest,
  GnoRequestAccount,
  GnoSendTransaction,
  GnoSignMessage,
} from '@/types/message/inject/gno';

import { requestApp } from '../../request';

const createGnoRequest = (method: GnoRequest['method'], params?: unknown): GnoRequest => {
  const baseRequest = {
    chainType: 'gno' as const,
    requestId: uuidv4(),
    origin: window.location.origin,
    tabId: undefined,
  };

  switch (method) {
    case 'gno_requestAccount':
      return { ...baseRequest, method, params } as GnoRequestAccount;
    case 'gno_getAddress':
      return { ...baseRequest, method, params } as GnoGetAddress;
    case 'gno_getAccounts':
      return { ...baseRequest, method, params } as GnoGetAccounts;
    case 'gno_getBalance':
      return { ...baseRequest, method, params } as GnoGetBalance;
    case 'gno_signMessage':
      return { ...baseRequest, method, params } as GnoSignMessage;
    case 'gno_sendTransaction':
      return { ...baseRequest, method, params } as GnoSendTransaction;
    default:
      throw new Error(`Unknown method: ${method}`);
  }
};

export const gnoRequestApp = async <T = unknown>(request: { method: GnoRequest['method']; params?: unknown }): Promise<T> => {
  const fullRequest = createGnoRequest(request.method, request.params);
  return requestApp(fullRequest) as Promise<T>;
};
