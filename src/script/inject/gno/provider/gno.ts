import type { EventDetail } from '@/types/message';
import type { GnoProvider } from '@/types/message/inject/gno';

import { gnoRequestApp } from '../request';

const connectWallet = async () => {
  const addressList = await gnoRequestApp({ method: 'gno_requestAccount', params: undefined });
  return addressList;
};

const getAddress = async () => {
  const address = await gnoRequestApp({ method: 'gno_getAddress', params: undefined });
  return address;
};

const getAccounts = async () => {
  const accounts = await gnoRequestApp({ method: 'gno_getAccounts', params: undefined });
  return accounts;
};

const getBalance = async () => {
  const balance = await gnoRequestApp({ method: 'gno_getBalance', params: undefined });
  return balance;
};

const signMessage = async (message: string) => {
  const signature = await gnoRequestApp({ method: 'gno_signMessage', params: { message } });
  return signature;
};

const sendTransaction = async (transaction: unknown) => {
  const result = await gnoRequestApp({ method: 'gno_sendTransaction', params: { transaction } });
  return result;
};

export class CosmostationGno implements GnoProvider {
  private static instance: GnoProvider;

  private accountsChangedEventHandler?: (event: CustomEvent<EventDetail>) => void;

  public static getInstance(): GnoProvider {
    if (!CosmostationGno.instance) {
      CosmostationGno.instance = new CosmostationGno() as GnoProvider;
    }
    return CosmostationGno.instance;
  }

  async connectWallet() {
    return (await connectWallet()) as Awaited<ReturnType<GnoProvider['connectWallet']>>;
  }
  async getAddress() {
    return (await getAddress()) as Awaited<ReturnType<GnoProvider['getAddress']>>;
  }
  async getAccounts() {
    return (await getAccounts()) as Awaited<ReturnType<GnoProvider['getAccounts']>>;
  }
  async getBalance() {
    return (await getBalance()) as Awaited<ReturnType<GnoProvider['getBalance']>>;
  }
  async signMessage(message: string) {
    return (await signMessage(message)) as Awaited<ReturnType<GnoProvider['signMessage']>>;
  }
  async sendTransaction(transaction: unknown) {
    return (await sendTransaction(transaction)) as Awaited<ReturnType<GnoProvider['sendTransaction']>>;
  }

  on(eventName: string, eventHandler: (data: unknown) => void) {
    if (eventName === 'accountChanged') {
      this.accountsChangedEventHandler = (event: CustomEvent<EventDetail>) => {
        if (event.detail.chainType === 'gno') {
          eventHandler(event.detail.data.result as string[]);
        }
      };

      window.addEventListener('accountChanged', this.accountsChangedEventHandler as EventListener);
    }
  }

  off(eventName: string) {
    if (eventName === 'accountChanged' && this.accountsChangedEventHandler) {
      window.removeEventListener('accountChanged', this.accountsChangedEventHandler as EventListener);
    }
  }
}
