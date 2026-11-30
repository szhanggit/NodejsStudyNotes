import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import * as path from 'path';

// Define the proto service interface
interface SiteDataService {
  listSiteDataDefinitions: (
    request: any,
    callback: (error: grpc.ServiceError | null, response?: any) => void
  ) => void;
  getTimeseries: (
    request: any,
    callback: (error: grpc.ServiceError | null, response?: any) => void
  ) => void;
}

export class GrpcClient {
  private client: SiteDataService;
  private static instance: GrpcClient;

  constructor(serverAddress: string = 'localhost:50051') {
    // Load the proto file
    const protoPath = path.join(__dirname, '../../../src/public/protos/site_data.proto');
    const packageDefinition = protoLoader.loadSync(protoPath, {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
    });

    const protoDescriptor = grpc.loadPackageDefinition(packageDefinition) as any;
    const siteDataService = protoDescriptor.sitedata.SiteDataService;

    this.client = new siteDataService(
      serverAddress,
      grpc.credentials.createInsecure()
    ) as SiteDataService;
  }

  public static getInstance(serverAddress?: string): GrpcClient {
    if (!GrpcClient.instance) {
      GrpcClient.instance = new GrpcClient(serverAddress);
    }
    return GrpcClient.instance;
  }

  public async listSiteDataDefinitions(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.client.listSiteDataDefinitions(request, (error, response) => {
        if (error) {
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  public async getTimeseries(request: any): Promise<any> {
    return new Promise((resolve, reject) => {
      this.client.getTimeseries(request, (error, response) => {
        if (error) {
          reject(error);
        } else {
          resolve(response);
        }
      });
    });
  }

  public async waitForConnection(timeoutMs: number = 30000): Promise<void> {
    return new Promise((resolve, reject) => {
      const deadline = Date.now() + timeoutMs;
      let attemptCount = 0;
      
      const checkConnection = () => {
        attemptCount++;
        console.log(`Connection attempt ${attemptCount}...`);
        
        // Try a simple call to test connectivity with connection test parameters
        const testRequest = {
          request_sid: 'connection-test', // Special request ID that triggers minimal processing
          user_sid: 'test-user-connection',
          site_id: '999'
        };
        
        this.client.listSiteDataDefinitions(testRequest, (error: any) => {
          if (!error) {
            // Success response
            console.log('Service connection test successful');
            resolve();
          } else if (Date.now() > deadline) {
            // Real connection/network error after timeout
            reject(new Error(`Failed to connect to gRPC server within ${timeoutMs}ms after ${attemptCount} attempts. Last error: ${error.message}`));
          } else {
            // Network-level error, retry after a short delay
            console.log(`Connection attempt ${attemptCount} failed: ${error.message}. Retrying in 2 seconds...`);
            setTimeout(checkConnection, 2000);
          }
        });
      };

      checkConnection();
    });
  }

  public close(): void {
    if (this.client && typeof (this.client as any).close === 'function') {
      (this.client as any).close();
    }
  }
}
