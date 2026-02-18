export enum Role {
  admin = 'admin',
  superAdmin = 'superadmin',
}


export interface AuthRequest extends Request {
  admin: {
    adminId: string;
  };
}
