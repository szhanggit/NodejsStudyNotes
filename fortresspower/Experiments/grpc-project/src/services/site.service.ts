import * as grpc from '@grpc/grpc-js';

interface GetSiteInfoRequest {
  request_id: string;
  site_id: number;
}

interface GetSiteInfoResponse {
  request_id: string;
  site_id: number;
  site_code: string;
  site_name: string;
  success: boolean;
  message: string;  
}

export class SiteService {
    constructor(){
        
    }

    GetSiteInfo(call: grpc.ServerUnaryCall<GetSiteInfoRequest, GetSiteInfoResponse>, callback: grpc.sendUnaryData<GetSiteInfoResponse>): void {
        try {
            const { request_id, site_id } = call.request;
            const response: GetSiteInfoResponse = {
                request_id: "laksjdflskjdf",
                site_id: 2300,
                site_code: "Chris",
                site_name: "Doe",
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