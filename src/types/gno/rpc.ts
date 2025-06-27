export interface GnoRpc<T> {
  jsonrpc: '2.0';
  id: number | string;
  result?: T;
  error?: GnoRpcError;
}

export interface GnoRpcError {
  code: number;
  message: string;
  data: string;
}

export interface GnoAbciQueryResult {
  response: {
    ResponseBase: {
      Error: string | null;
      Data: string;
      Events: unknown;
      Log: string;
      Info: string;
    };
    Key: null;
    Value: null;
    Proof: null;
    Height: string;
  };
}

export interface GnoAbciQueryResponse extends GnoRpc<GnoAbciQueryResult> {}
