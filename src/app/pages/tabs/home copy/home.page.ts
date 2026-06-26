import { Component, OnInit } from '@angular/core';
import { Task } from 'src/app/models/task.model';
import { User } from 'src/app/models/user.model';
import { FirebaseService } from 'src/app/services/firebase.service';
import { UtilsService } from 'src/app/services/utils.service';
import { AddUpdateTaskComponent } from 'src/app/shared/components/add-update-task/add-update-task.component';
//para que se muestre automaticamente 
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
  
})
export class HomePage implements OnInit {


  user = {} as User;
  tasks: Task[] = [];
  loading: boolean = false;


  constructor(
    private utilsSvc: UtilsService,
    private firebaseSvc: FirebaseService,
    //para que se muestre automaticamente 
    private cdr: ChangeDetectorRef



  ) { }

  ngOnInit() {

    // this.addOrUpdateTask(this.tasks[0]);
  }


  //fire estore - home.page.ts 
  ionViewDidEnter() {
    this.getTasks();
    this.getUser();

  }

  getUser() {
    this.user = this.utilsSvc.getElementFromLocalStorage('user');
  }



  getPercentage(task: Task) {
    return this.utilsSvc.getPercentage(task);
  }

  async addOrUpdateTask(task?: Task) {
    let res = await this.utilsSvc.presentModal({
      component: AddUpdateTaskComponent,
      componentProps: { task },
      cssClass: 'add-update-modal'
    })

    if (res && res.success) {
      this.getTasks();
    }


  }


  getTasks() {

    let user: User = this.utilsSvc.getElementFromLocalStorage('user');
    let path = `users/${user.uid}`;
    this.loading = true;

    let sub = this.firebaseSvc.getSubCollection(path, 'tasks').subscribe({
      next: (res: Task[]) => {
        console.log(res)
        this.tasks = res
        sub.unsubscribe()
        setTimeout(() => {
          this.cdr.detectChanges();
        }, 500);
        this.loading = false;
        //para que se muestre automaticamente 
        this.cdr.detectChanges()
      },

    });

  }

  confirmDeleteTask(task: Task) {
    this.utilsSvc.presentAlert({
      header: 'Eliminar Tarea',
      message: '¿Estás seguro de que deseas eliminar esta tarea?',
      mode: 'ios',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',

        },
        {
          text: 'Eliminar Tarea',
          handler: () => {
            this.deleteTask(task);
          }
        }
      ]
    }
    )



  }

  // elimar Tarea 
  deleteTask(task: Task) {
    let path = `users/${this.user.uid}/tasks/${task.id}`;

    this.utilsSvc.presentLoading({ message: 'Eliminando Tarea...' });

    this.firebaseSvc.deleteDocument(path).then(res => {

      this.utilsSvc.presentToast({
        message: 'Tarea eliminada  exitosamente',
        color: 'success',
        icon: 'checkmark-circle-outline',
        duration: 1500
      })
      this.getTasks();
      this.utilsSvc.dismissLoading()
    }, error => {

      this.utilsSvc.presentToast({
        message: error,
        color: 'warning',
        icon: 'alert-circle-outline',
        duration: 5000
      })

      this.utilsSvc.dismissLoading()
    })


  }






}
