import { Interceptor } from '../types';

export const loggingInterceptor: Interceptor = async (context, next) => {
  const startTime = Date.now();
  
  console.log(`[GRPC] ${context.service}.${context.method} started`, {
    timestamp: context.timestamp,
    metadata: context.metadata.getMap()
  });

  try {
    const result = await next(context);
    const duration = Date.now() - startTime;

    console.log(`[GRPC] ${context.service}.${context.method} completed`, {
      duration: `${duration}ms`,
      status: 'success'
    });

    return result;
  } catch (error: unknown) {
    const duration = Date.now() - startTime;

    const message = error instanceof Error ? error.message : String(error);

    console.error(`[GRPC] ${context.service}.${context.method} failed`, {
      duration: `${duration}ms`,
      error: message,
      status: 'error'
    });

    throw error;
  }
};