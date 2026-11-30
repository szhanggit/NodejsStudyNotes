import { Interceptor } from '../types';
import * as grpc from '@grpc/grpc-js';

export const errorInterceptor: Interceptor = async (context, next) => {
  try {
    return await next(context);
  } catch (error: unknown) {
    // Convert application errors to proper gRPC errors
    const isGrpcServiceError =
      typeof error === 'object' &&
      error !== null &&
      'code' in error;

    if (isGrpcServiceError) throw error as grpc.ServiceError;

    // Log unexpected errors
    console.error('Unexpected error:', error);

    // Convert to internal error for client
    const serviceError = new Error('Internal server error') as grpc.ServiceError;
    serviceError.code = grpc.status.INTERNAL;
    throw serviceError;
  }
};