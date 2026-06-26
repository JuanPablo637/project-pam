import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { FirebaseService } from 'src/app/services/firebase.service';
import { UtilsService } from 'src/app/services/utils.service';
import { getAuth, deleteUser } from 'firebase/auth';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false
})
export class ProfilePage implements OnInit {

  user = {} as User;

  constructor(
    private firebaseSvc: FirebaseService,
    private utilsSvc: UtilsService
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.getUser();
  }

  // 🔵 OBTENER USUARIO DESDE LOCALSTORAGE
  getUser() {
    this.user = this.utilsSvc.getElementFromLocalStorage('user');
  }

  // 🔵 CERRAR SESIÓN
  signOut() {

    this.utilsSvc.presentAlert({
      header: 'Cerrar sesión',
      message: '¿Estás seguro de que deseas cerrar sesión?',
      mode: 'ios',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Cerrar sesión',
          handler: () => {
            this.firebaseSvc.signOut();
          }
        }
      ]
    });

  }

  // 🔵 REPORTAR PROBLEMA
  reportProblem() {

    this.utilsSvc.presentAlert({
      header: 'Reportar problema',
      message: 'Escribe el problema que estás teniendo:',
      inputs: [
        {
          name: 'message',
          type: 'textarea',
          placeholder: 'Describe el problema...'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Enviar',
          handler: (data) => {

            console.log('Problema reportado:', data.message);

            this.utilsSvc.presentToast({
              message: 'Problema enviado correctamente',
              duration: 2000,
              color: 'success',
              icon: 'checkmark-circle-outline'
            });

          }
        }
      ]
    });

  }

  // 🔵 ELIMINAR CUENTA (SOLO LOCAL + LOGOUT)
  async deleteAccount() {

    this.utilsSvc.presentAlert({
      header: 'Eliminar cuenta',
      message: 'Esta acción no se puede deshacer',
      mode: 'ios',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          handler: async () => {

            this.utilsSvc.presentLoading({
              message: 'Eliminando cuenta...'
            });

            this.firebaseSvc.getAuthState().subscribe(async user => {

              if (!user) {
                this.utilsSvc.dismissLoading();
                return;
              }

              try {

                const auth = getAuth();

                await deleteUser(auth.currentUser);

                // 🔥 limpieza total
                await this.firebaseSvc.signOut();
                localStorage.clear();

                this.utilsSvc.dismissLoading();

                // 🔥 toast final PRO
                this.utilsSvc.presentToast({
                  message: 'Cuenta eliminada correctamente',
                  duration: 2500,
                  color: 'danger',
                  icon: 'trash-outline'
                });

                // 🔥 pequeño delay para UX suave
                setTimeout(() => {

                  // animación visual simple antes de salir
                  document.body.style.transition = 'opacity 0.4s ease';
                  document.body.style.opacity = '0';

                  setTimeout(() => {
                    window.location.replace('/auth');
                  }, 400);

                }, 300);

              } catch (error) {

                this.utilsSvc.dismissLoading();

                this.utilsSvc.presentToast({
                  message: 'Error al eliminar cuenta',
                  duration: 2000,
                  color: 'danger',
                  icon: 'alert-circle-outline'
                });

              }

            });

          }
        }
      ]
    });

  }

}