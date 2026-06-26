import { Injectable } from '@angular/core';
import { FirebaseService } from '../services/firebase.service';
import { map, Observable } from 'rxjs';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { UtilsService } from '../services/utils.service';


@Injectable({
  providedIn: 'root'
})

export class AuthGuard implements CanActivate {

  constructor(
    private firebaseSvc: FirebaseService,
    private utilsSvc: UtilsService
  ) { }

  canActivate(
    router: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):

  Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
   return this.firebaseSvc.getAuthState().pipe
    (map
      (auth => 
        {
          //Existe Usuario Logueado
          if (auth) {
              return true;
          } 
          else {
          //No Existe Usuario Logueado
            this.utilsSvc.routerLink('/auth')
              return false;
          }
        }
      )
    );
  }
}
