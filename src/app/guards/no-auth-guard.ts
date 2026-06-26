import { Injectable } from '@angular/core';
import { FirebaseService } from '../services/firebase.service';
import { map, Observable } from 'rxjs';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { UtilsService } from '../services/utils.service';


@Injectable({
  providedIn: 'root'
})

export class NoAuthGuard implements CanActivate {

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
          //No Existe Usuario Logueado
          if (!auth) {
              return true;
          } 
          else {
          //Existe Usuario Logueado
            this.utilsSvc.routerLink('/tabs/home')
              return false;
          }
        }
      )
    );
  }
}
