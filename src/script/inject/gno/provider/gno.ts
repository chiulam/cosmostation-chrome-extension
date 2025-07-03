import { RESPONSE_CODE, RESPONSE_MESSAGE, RESPONSE_STATUS } from '@/constants/gno';
import type {
  GnoConnectResponse,
  GnoSignAndSendTransactionResponse,
  GnoSignTransactionResponse,
  GnoSwitchNetworkResponse,
  GnoTransactionParams,
} from '@/types/message/inject/gno';

import { gnoRequestApp } from '../request';

const connect = async () => {
  try {
    const result = (await gnoRequestApp({ method: 'gno_connect', params: undefined })) as GnoConnectResponse;
    return result;
  } catch {
    const result: GnoConnectResponse = {
      code: RESPONSE_CODE.CONNECTION_FAILURE,
      status: RESPONSE_STATUS.FAILURE,
      message: RESPONSE_MESSAGE.CONNECTION_FAILURE,
      data: {},
    };
    return result;
  }
};

const switchNetwork = async (chainId: string) => {
  const result = (await gnoRequestApp({ method: 'gno_switchNetwork', params: [chainId] })) as GnoSwitchNetworkResponse;
  return result;
};

const signTransaction = async (data: GnoTransactionParams) => {
  const result = (await gnoRequestApp({ method: 'gno_signTransaction', params: data })) as GnoSignTransactionResponse;
  return result;
};

const signAndSendTransaction = async (data: GnoTransactionParams) => {
  const result = (await gnoRequestApp({ method: 'gno_signAndSendTransaction', params: data })) as GnoSignAndSendTransactionResponse;
  return result;
};

export class CosmostationGno implements GnoProvider {
  private static instance: GnoProvider;

  public static getInstance(): GnoProvider {
    if (!CosmostationGno.instance) {
      CosmostationGno.instance = new CosmostationGno();
    }
    return CosmostationGno.instance;
  }

  SwitchNetwork = switchNetwork;
  AddEstablish = connect;
  DoContract = signAndSendTransaction;
  Sign = signTransaction;
  SignTx = signTransaction;

  // custom
  Connect = connect;
  SignAndSendTransaction = signAndSendTransaction;
  SignTransaction = signTransaction;
}
