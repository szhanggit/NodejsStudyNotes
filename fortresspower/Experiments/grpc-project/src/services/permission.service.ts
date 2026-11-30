import * as grpc from '@grpc/grpc-js';
import { InterceptorContext, InterceptorChain } from '../types';
import { GrpcInterceptorChain } from '../interceptors';
import { authInterceptor } from '../interceptors/auth.interceptor';
import { errorInterceptor } from '../interceptors/error.interceptor';
import { loggingInterceptor } from '../interceptors/logging.interceptor';

interface CheckPermissionRequest {
  request_id: string;
  permission_id: number;
}

interface CheckPermissionResponse {
  request_id: string;
  allow: boolean;
  success: boolean;
  message: string;  
}

export class PermissionService {
    private interceptorChain: InterceptorChain;
    constructor(){
        this.interceptorChain = GrpcInterceptorChain.create()
        .use(errorInterceptor)
        .use(loggingInterceptor)
        .use(authInterceptor);
    }

    async CheckPermission(call: grpc.ServerUnaryCall<CheckPermissionRequest, CheckPermissionResponse>, callback: grpc.sendUnaryData<CheckPermissionResponse>): Promise<void> {
        try {
            // const { request_id, permission_id } = call.request;
            const context: InterceptorContext = {
                metadata: call.metadata,
                method: 'CheckPermission',
                service: 'PermissionService',
                timestamp: new Date(),
                call,
                callback
              };

            // Add the actual handler as the final interceptor
            const response = await this.interceptorChain
                .use(this.handleCheckPermission.bind(this))
                .execute(context);

            callback(null, response);
        } catch (error) {
            const serviceError: grpc.ServiceError = {
                name: 'Internal',
                message: error instanceof Error ? error.message : String(error),
                code: grpc.status.INTERNAL
            } as grpc.ServiceError;
            callback(serviceError);
        }
    }

    private async handleCheckPermission(context: InterceptorContext): Promise<CheckPermissionResponse> 
    {
        const request = context.call.request as CheckPermissionRequest;
        const response: CheckPermissionResponse = {
            request_id: "laksjdflskjdf",
            allow: true,
            success: true,
            message: "OK"
        };
        return response;
    }

}