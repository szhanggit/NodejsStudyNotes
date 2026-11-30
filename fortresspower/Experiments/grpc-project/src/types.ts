import * as grpc from '@grpc/grpc-js';

export interface InterceptorContext {
  metadata: grpc.Metadata;
  method: string;
  service: string;
  timestamp: Date;
  [key: string]: any;
}

export interface InterceptorNext {
  (context: InterceptorContext): Promise<any>;
}

export interface Interceptor {
  (context: InterceptorContext, next: InterceptorNext): Promise<any>;
}

export interface InterceptorChain {
  use(interceptor: Interceptor): InterceptorChain;
  execute(context: InterceptorContext): Promise<any>;
}