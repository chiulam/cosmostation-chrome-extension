import type { RequestBase } from './index';

export const GNO_METHOD_TYPE = {
  GNO__REQUEST_ACCOUNT: 'gno_requestAccount',
  GNO__GET_ADDRESS: 'gno_getAddress',
  GNO__GET_ACCOUNTS: 'gno_getAccounts',
  GNO__GET_BALANCE: 'gno_getBalance',
  GNO__SIGN_MESSAGE: 'gno_signMessage',
  GNO__SEND_TRANSACTION: 'gno_sendTransaction',
} as const;

export interface GnoRequestAccount extends RequestBase {
  chainType: 'gno';
  method: typeof GNO_METHOD_TYPE.GNO__REQUEST_ACCOUNT;
  params?: unknown;
}

export interface GnoGetAddress extends RequestBase {
  chainType: 'gno';
  method: typeof GNO_METHOD_TYPE.GNO__GET_ADDRESS;
  params?: unknown;
}

export interface GnoGetAccounts extends RequestBase {
  chainType: 'gno';
  method: typeof GNO_METHOD_TYPE.GNO__GET_ACCOUNTS;
  params?: unknown;
}

export interface GnoGetBalance extends RequestBase {
  chainType: 'gno';
  method: typeof GNO_METHOD_TYPE.GNO__GET_BALANCE;
  params?: unknown;
}

export interface GnoSignMessage extends RequestBase {
  chainType: 'gno';
  method: typeof GNO_METHOD_TYPE.GNO__SIGN_MESSAGE;
  params: {
    message: string;
  };
}

export interface GnoSendTransaction extends RequestBase {
  chainType: 'gno';
  method: typeof GNO_METHOD_TYPE.GNO__SEND_TRANSACTION;
  params: {
    transaction: unknown;
  };
}

export type GnoRequest = GnoRequestAccount | GnoGetAddress | GnoGetAccounts | GnoGetBalance | GnoSignMessage | GnoSendTransaction;

export interface GnoRequestAccountResponse {
  address: string;
  publicKey: string;
  name: string;
}

export interface GnoGetAddressResponse {
  address: string;
}

export interface GnoGetAccountsResponse {
  accounts: string[];
}

export interface GnoGetBalanceResponse {
  balance: string;
}

export interface GnoSignMessageResponse {
  signature: string;
}

export interface GnoSendTransactionResponse {
  hash: string;
}

export interface GnoResponse {
  gno_requestAccount: GnoRequestAccountResponse;
  gno_getAddress: GnoGetAddressResponse;
  gno_getAccounts: GnoGetAccountsResponse;
  gno_getBalance: GnoGetBalanceResponse;
  gno_signMessage: GnoSignMessageResponse;
  gno_sendTransaction: GnoSendTransactionResponse;
}

export interface GnoProvider {
  connectWallet(): Promise<GnoRequestAccountResponse>;
  getAddress(): Promise<GnoGetAddressResponse>;
  getAccounts(): Promise<GnoGetAccountsResponse>;
  getBalance(): Promise<GnoGetBalanceResponse>;
  signMessage(message: string): Promise<GnoSignMessageResponse>;
  sendTransaction(transaction: unknown): Promise<GnoSendTransactionResponse>;
  on(eventName: string, eventHandler: (data: unknown) => void): void;
  off(eventName: string): void;
}
