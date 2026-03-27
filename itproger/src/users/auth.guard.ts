import { Injectable } from "@nestjs/common";
import { CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";

@Injectable()
export class AuthGuard {
  canActivate(context: ExecutionContext): boolean {
    //
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];
    if(authHeader =='secret-token'){
        return true;
    }else{
        throw new UnauthorizedException('Invalid token');
    }
  }
}
