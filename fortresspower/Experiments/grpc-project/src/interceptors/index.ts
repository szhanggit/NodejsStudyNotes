import { Interceptor, InterceptorContext, InterceptorNext, InterceptorChain } from '../types';

export class GrpcInterceptorChain implements InterceptorChain {
  private interceptors: Interceptor[] = [];

  use(interceptor: Interceptor): InterceptorChain {
    this.interceptors.push(interceptor);
    return this;
  }

  async execute(context: InterceptorContext): Promise<any> {
    const chain = this.interceptors.reduceRight<InterceptorNext>(
      (next, interceptor) => {
        return async (ctx: InterceptorContext) => interceptor(ctx, next);
      },
      async () => {
        throw new Error('No final handler set');
      }
    );

    return chain(context);
  }

  static create(): GrpcInterceptorChain {
    return new GrpcInterceptorChain();
  }
}