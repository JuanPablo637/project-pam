import { Component, OnInit } from '@angular/core';
import { FirebaseService } from 'src/app/services/firebase.service';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: false,
})
export class HistoryPage implements OnInit {



  orders: any[] = [];
  loading: boolean = false;
  userId: string = '';



  constructor(

    private firebaseSvc: FirebaseService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.getUserAndLoadOrders();



  }

  ionViewWillEnter() {
    this.getUserAndLoadOrders();
  }

  getUserAndLoadOrders() {

    this.loading = true;

    this.firebaseSvc.getAuthState().subscribe(user => {

      if (!user) {
        this.loading = false;
        return;
      }

      this.userId = user.uid;

      this.loadOrders(user.uid);

    });

  }

  loadOrders(uid: string) {

    const path = `users/${uid}`;

    this.firebaseSvc.getSubCollection(path, 'orders')
      .subscribe((res: any[]) => {

        this.orders = res || [];
        this.loading = false;
        this.cdr.detectChanges();

      });

  }


}















