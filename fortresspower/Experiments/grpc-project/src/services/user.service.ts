import * as grpc from '@grpc/grpc-js';
import 'reflect-metadata';
import { container } from '../container/ioc-container';
import { Knight } from '../entities/Knight';

interface GetUserInfoRequest {
  request_id: string;
  user_id: number;
}

interface GetUserInfoResponse {
  request_id: string;
  user_id: number;
  first_name: string;
  last_name: string;
  success: boolean;
  message: string;  
}

export class UserService {
    private knight: Knight;
    constructor(){
        // Resolve dependencies from container
        this.knight = container.get<Knight>(Knight);
    }

    GetUserInfo(call: grpc.ServerUnaryCall<GetUserInfoRequest, GetUserInfoResponse>, callback: grpc.sendUnaryData<GetUserInfoResponse>): void {
        try {
            this.knight.battle();
            console.log('');
            this.knight.inspectGear();
            const { request_id, user_id } = call.request;
            const response: GetUserInfoResponse = {
                request_id: "laksjdflskjdf",
                user_id: 23,
                first_name: "Chris",
                last_name: "Doe",
                success: true,
                message: "OK"
            };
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

}