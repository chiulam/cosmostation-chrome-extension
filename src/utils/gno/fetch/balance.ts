import type { GnoAbciQueryResponse } from '@/types/gno/rpc';
import { fetchWithFailover } from '@/utils/fetch/fetchWithFailover';
import { removeTrailingSlash } from '@/utils/string';

import { requestRPC } from '../rpc';

/**
 * base64로 인코딩된 Go return 값을 파싱합니다.
 * 예: "(0 int64)" -> "0", "(10000000000 int64)" -> "10000000000"
 */
const parseGoReturnValue = (base64Data: string): string => {
  try {
    // base64 디코딩
    const decoded = atob(base64Data);

    // Go return 값 형식 파싱: (value type)
    const match = decoded.match(/^\((\d+)\s+\w+\)$/);

    if (match) {
      return match[1]; // 숫자 부분만 반환
    }

    // 매치되지 않으면 원본 반환
    return decoded;
  } catch (error) {
    // base64 디코딩 실패 시 원본 반환
    console.warn('Failed to parse Go return value:', error);
    return base64Data;
  }
};

export const fetchGnoBalance = async (address: string, rpcUrls: string[]): Promise<string> => {
  return await fetchWithFailover(rpcUrls, async (rpcUrl) => {
    const path = `auth/accounts/${address}`;

    const baseRpcUrl = removeTrailingSlash(rpcUrl);
    const response = await requestRPC<GnoAbciQueryResponse>(baseRpcUrl, 'abci_query', { path });

    if (response.error) {
      throw new Error(`[RPC Error] URL: ${baseRpcUrl}, Method: abci_query, Message: ${response.error?.message}`);
    }

    const base64Balance = response.result?.response?.ResponseBase?.Data;

    if (!base64Balance) {
      return '0';
    }

    const balance = parseGoReturnValue(base64Balance);
    return balance;
  });
};

export const fetchGrc20Balance = async (contract: string, address: string, rpcUrls: string[]): Promise<string> => {
  return await fetchWithFailover(rpcUrls, async (rpcUrl) => {
    const path = 'vm/qeval';
    const data = `${contract}.Balance("${address}")`;
    const base64Data = btoa(data);

    const baseRpcUrl = removeTrailingSlash(rpcUrl);
    const response = await requestRPC<GnoAbciQueryResponse>(baseRpcUrl, 'abci_query', { path, data: base64Data });

    if (response.error) {
      throw new Error(`[RPC Error] URL: ${baseRpcUrl}, Method: abci_query, Message: ${response.error?.message}`);
    }

    const base64Balance = response.result?.response?.ResponseBase?.Data;

    if (!base64Balance) {
      return '0';
    }

    const balance = parseGoReturnValue(base64Balance);
    return balance;
  });
};

/**
 * GNO 네이티브 토큰 잔액을 가져옵니다.
 * @param address - 잔액을 조회할 주소
 * @param rpcUrls - RPC URL 배열
 * @returns GNO 잔액 (문자열 형태)
 */
export const getGnoBalance = async (address: string, rpcUrls: string[]): Promise<string> => {
  try {
    const balance = await fetchGnoBalance(address, rpcUrls);
    return balance;
  } catch (error) {
    console.error('Failed to fetch GNO balance:', error);
    return '0';
  }
};

/**
 * GNO 네이티브 토큰 잔액을 숫자로 가져옵니다.
 * @param address - 잔액을 조회할 주소
 * @param rpcUrls - RPC URL 배열
 * @returns GNO 잔액 (숫자 형태)
 */
export const getGnoBalanceAsNumber = async (address: string, rpcUrls: string[]): Promise<number> => {
  try {
    const balance = await fetchGnoBalance(address, rpcUrls);
    return parseInt(balance, 10) || 0;
  } catch (error) {
    console.error('Failed to fetch GNO balance:', error);
    return 0;
  }
};
