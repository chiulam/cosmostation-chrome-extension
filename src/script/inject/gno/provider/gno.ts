import type { GnoSwitchNetworkResponse } from '@/types/message/inject/gno';

import { gnoRequestApp } from '../request';

const switchNetwork = async (chainId: string) => {
  const result = (await gnoRequestApp({ method: 'gno_switchNetwork', params: [chainId] })) as GnoSwitchNetworkResponse;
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
}
