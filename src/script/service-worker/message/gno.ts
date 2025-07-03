import { ETHEREUM_RPC_ERROR_MESSAGE, RPC_ERROR, RPC_ERROR_MESSAGE } from '@/constants/error';
import { RESPONSE_MESSAGE, RESPONSE_STATUS } from '@/constants/gno';
import { GNO_METHOD_TYPE, GNO_NO_POPUP_METHOD_TYPE, GNO_POPUP_METHOD_TYPE } from '@/constants/gno/message';
// import { getAddress, getKeypair } from '@/libs/address';
// import { getChains } from '@/libs/chain';
import { sendMessage } from '@/libs/extension';
import type { ResponseAppMessage } from '@/types/message/content';
import type { GnoConnect, GnoConnectResponse, GnoRequest } from '@/types/message/inject/gno';
import { GnoRPCError } from '@/utils/error';
import { refreshOriginConnectionTime } from '@/utils/origins';
import { processRequest } from '@/utils/requestApp';
import { extensionLocalStorage } from '@/utils/storage';
// import { isEqualsIgnoringCase } from '@/utils/string';

export async function gnoProcess(message: GnoRequest) {
  const { method, requestId, tabId, origin } = message;

  // const { gnoChains } = await getChains();

  // const gnoChain = gnoChains[0];

  const gnoMethods = Object.values(GNO_METHOD_TYPE) as string[];
  const gnoPopupMethods = Object.values(GNO_POPUP_METHOD_TYPE) as string[];
  const gnoNoPopupMethods = Object.values(GNO_NO_POPUP_METHOD_TYPE) as string[];

  const { currentAccountAllowedOrigins, currentAccount } = await extensionLocalStorage();

  // const { currentPassword } = await extensionSessionStorage();

  try {
    if (!message?.method || !gnoMethods.includes(message.method)) {
      throw new GnoRPCError(RPC_ERROR.UNSUPPORTED_METHOD, ETHEREUM_RPC_ERROR_MESSAGE[RPC_ERROR.UNSUPPORTED_METHOD], message.requestId);
    }

    if (gnoPopupMethods.includes(method)) {
      if (method === 'gno_connect') {
        try {
          if (currentAccountAllowedOrigins.includes(origin)) {
            void refreshOriginConnectionTime(currentAccount.id, origin);

            const result: GnoConnectResponse = {
              code: 0,
              status: RESPONSE_STATUS.SUCCESS,
              message: RESPONSE_MESSAGE.CONNECTION_SUCCESS,
              data: {},
            };

            await sendMessage<ResponseAppMessage<GnoConnect>>({
              target: 'CONTENT',
              method: 'responseApp',
              origin,
              requestId,
              tabId,
              params: {
                id: requestId,
                result,
              },
            });
          } else {
            await processRequest({ ...message, method: method, params: undefined });
          }
        } catch (e) {
          if (e instanceof GnoRPCError) {
            throw e;
          }

          throw new GnoRPCError(RPC_ERROR.INVALID_PARAMS, `${e as string}`, requestId);
        }
      }

      if (method === 'gno_signAndSendTransaction' || method === 'gno_signTransaction') {
        const { params } = message;
        try {
          await processRequest({ ...message, method: method, params });
        } catch (e) {
          if (e instanceof GnoRPCError) {
            throw e;
          }

          throw new GnoRPCError(RPC_ERROR.INVALID_PARAMS, `${e as string}`, requestId);
        }
      }
    } else if (gnoNoPopupMethods.includes(method)) {
      console.log('dddd');
    } else {
      throw new GnoRPCError(RPC_ERROR.INVALID_REQUEST, RPC_ERROR_MESSAGE[RPC_ERROR.INVALID_REQUEST], message.requestId);
    }
  } catch (e) {
    if (e instanceof GnoRPCError) {
      sendMessage({
        target: 'CONTENT',
        method: 'responseApp',
        origin,
        requestId,
        tabId,
        params: {
          id: requestId,
          error: e.rpcMessage.error,
        },
      });
      return;
    }

    sendMessage({
      target: 'CONTENT',
      method: 'responseApp',
      origin,
      requestId,
      tabId,
      params: {
        id: requestId,
        error: {
          code: RPC_ERROR.INTERNAL,
          message: `${RPC_ERROR_MESSAGE[RPC_ERROR.INTERNAL]}`,
        },
      },
    });
  }
}
