import { sendMessage } from '@/libs/extension';
import type { GnoRequest } from '@/types/message/inject/gno';
import { devLogger } from '@/utils/devLogger';

export async function gnoProcess(message: GnoRequest) {
  try {
    devLogger.log('gnoProcess', message);

    // TODO: Implement Gno specific logic
    // For now, just send a placeholder response
    await sendMessage({
      target: 'CONTENT',
      method: 'responseApp',
      origin: message.origin,
      requestId: message.requestId,
      tabId: message.tabId,
      params: {
        id: message.requestId,
        error: {
          code: 4001,
          message: 'Gno functionality not yet implemented',
        },
      },
    });
  } catch (e) {
    devLogger.error('gnoProcess error', e);

    await sendMessage({
      target: 'CONTENT',
      method: 'responseApp',
      origin: message.origin,
      requestId: message.requestId,
      tabId: message.tabId,
      params: {
        id: message.requestId,
        error: {
          code: 4001,
          message: 'Gno process error',
        },
      },
    });
  }
}
