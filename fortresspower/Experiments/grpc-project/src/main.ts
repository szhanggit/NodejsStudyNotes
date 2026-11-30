import { Greeter } from './greeter';
import { UserService } from './services/user.service';
import { SiteService } from './services/site.service';
import { PermissionService } from './services/permission.service';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import * as path from 'path';

let greeter = new Greeter('Oh, hey');
greeter.greet('Chris');

const USER_PROTO_PATH = path.join(__dirname, '../public/protos/user_site.proto');
const PERMISSION_PROTO_PATH = path.join(__dirname, '../public/protos/permission.proto');

async function startServer() {
  try {
    // Load the protobuf
    const userPackageDefinition = protoLoader.loadSync(USER_PROTO_PATH, {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
    });

    const permissionPackageDefinition = protoLoader.loadSync(PERMISSION_PROTO_PATH, {
      keepCase: true,
      longs: String,
      enums: String,
      defaults: true,
      oneofs: true,
    });

    const siteDataProto = grpc.loadPackageDefinition(userPackageDefinition).usersite as any;
    const permissionProto = grpc.loadPackageDefinition(permissionPackageDefinition).permission as any;

     // Create the server
    const server = new grpc.Server();

    // Create and initialize the service
    const _userService = new UserService();
    const _siteService = new SiteService();
    const _permissionService = new PermissionService();
    
    server.addService(siteDataProto.SiteDataService.service, {
      getUserInfo: _userService.GetUserInfo.bind(_userService),
      getSiteInfo: _siteService.GetSiteInfo.bind(_siteService),
    });

    server.addService(permissionProto.PermissionService.service, {
      checkPermission: _permissionService.CheckPermission.bind(_permissionService),
    });

    // Start the server
    const port = process.env.PORT ?? '50058';
    server.bindAsync(`0.0.0.0:${port}`, grpc.ServerCredentials.createInsecure(), (err, boundPort) => {
      if (err) {
        console.error('Failed to bind gRPC server:', err);
        return;
      }
      console.log(`gRPC server listening on 0.0.0.0:${boundPort}`);
      server.start();
    });
  } catch (error) {
    throw error;
  }
}

// Handle shutdown gracefully
process.on('SIGINT', () => {
  process.exit(0);
});

process.on('SIGTERM', () => {
  process.exit(0);
});

// Start the server
startServer().catch((error) => {
  process.exit(1);
});