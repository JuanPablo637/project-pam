import { Injectable } from '@angular/core';
import { FirebaseService } from '../services/firebase.service';
import { map, Observable } from 'rxjs';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { UtilsService } from '../services/utils.service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})

export class NoAuthGuard implements CanActivate {

  constructor(
    private firebaseSvc: FirebaseService,
    private utilsSvc: UtilsService,
    private router: Router
  ) { }

  canActivate(
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): Observable<boolean> {

  return this.firebaseSvc.getAuthState().pipe(
    map(auth => {

      // ❌ NO LOGUEADO → deja entrar a welcome-login
      if (!auth) {
        return true;
      }

      // ✔ LOGUEADO → manda a tabs
      this.router.navigateByUrl('/tabs/home');
      return false;

    })
  );

}
}
