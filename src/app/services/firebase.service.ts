//import { EnvironmentInjector, Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { User } from '../models/user.model';
import { getAuth, updateProfile } from 'firebase/auth';
import { UtilsService } from './utils.service';
import { Injectable, EnvironmentInjector, runInInjectionContext } from '@angular/core';



@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  constructor(
    private auth: AngularFireAuth,
    private db: AngularFirestore,
    private utilsSvc: UtilsService,
    private injector: EnvironmentInjector
  ) { }

  // autenticacion 
  login(user: User) {
    return this.auth.signInWithEmailAndPassword(user.email, user.password)
  }

  signUp(user: User) {
    return this.auth.createUserWithEmailAndPassword(user.email, user.password)
  }

  updateUser(user: any) {
    const auth = getAuth();
    return updateProfile(auth.currentUser, user)
  }

  getAuthState() {
    return this.auth.authState
  }

  async signOut() {
    await this.auth.signOut();
    this.utilsSvc.routerLink('/auth');
    localStorage.removeItem('user');
  }



  //firestore (base de datos) firebase.service.ts 
  //getSubCollection(path: string, subCollectionName: string) {
  //return this.db.doc(path).collection(subCollectionName).valueChanges(); 


  getSubCollection(path: string, subCollectionName: string) {
    // abre la puerta de angular para que firestore entre y trabaje correctamente 
    return runInInjectionContext(this.injector, () => {
      return this.db.doc(path).collection(subCollectionName).valueChanges({ idField: 'id' });
    })
  }
  //añadir nuevo documento a una subcoleccion de firestore
  addToSubCollection(path: string, subCollectionName: string, object: any) {
    // abre la puerta de angular para que firestore entre y trabaje correctamente 
    return runInInjectionContext(this.injector, () => {
      return this.db.doc(path).collection(subCollectionName).add(object);
    })
  }
  //actualizar documento de firestore
  updateDocument(path: string, object: any) {
    // abre la puerta de angular para que firestore entre y trabaje correctamente 
    return runInInjectionContext(this.injector, () => {
      return this.db.doc(path).update(object);
    })
  }
 //eliminar documento de firestore
  deleteDocument(path: string) {
    return runInInjectionContext(this.injector, () => {
      return this.db.doc(path).delete()
    })
  }


}
