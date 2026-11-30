import { Interceptor } from '../types';
import * as grpc from '@grpc/grpc-js';

export const authInterceptor: Interceptor = async (context, next) => {
  const authHeader = context.metadata.get('authorization');
  
  /*if (!authHeader || authHeader.length === 0) {
    const error = new Error('Missing authorization header') as grpc.ServiceError;
    error.code = grpc.status.UNAUTHENTICATED;
    throw error;
  }

  const firstAuthValue = (authHeader as Array<string | Buffer>)[0];
  if (!firstAuthValue) {
    const error = new Error('Missing authorization header') as grpc.ServiceError;
    error.code = grpc.status.UNAUTHENTICATED;
    throw error;
  }
  const token = firstAuthValue.toString();
  
  // Simple token validation (in real world, use JWT or similar)
  if (token !== 'Bearer secret-token') {
    const error = new Error('Invalid token') as grpc.ServiceError;
    error.code = grpc.status.UNAUTHENTICATED;
    throw error;
  }*/

  // Add user info to context for downstream interceptors/handlers
  context.user = { id: '123', name: 'John Doe' };

  return next(context);
};