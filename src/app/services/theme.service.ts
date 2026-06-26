import { DOCUMENT, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {

  darkMode = new BehaviorSubject(false) ;


  constructor() { }
  
  setInitialTheme() {
    let darkMode = JSON.parse(localStorage.getItem('darkMode'));

    if (darkMode) {

      this.setTheme(darkMode)
      //document.documentElement.classList.add('ion-palette-dark');

     // document.body.setAttribute('color-theme', 'dark')
    } else {
      this.setTheme(darkMode)
      //document.documentElement.classList.remove('ion-palette-dark');
    // document.body.setAttribute('color-theme', 'light')
    }
  }

  setTheme(darkMode:boolean){
    if(darkMode){

      //actualizado 2026
      document.documentElement.classList.add('ion-palette-dark');
       // usado en ionic 6
      //document.body.setAttribute('color-theme', 'dark')
    } else { 
      //actualizado 2026
      document.documentElement.classList.remove('ion-palette-dark');

      // usado en ionic 6
      //document.body.setAttribute('color-theme', 'light')
    }

    this.darkMode.next(darkMode)
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }
}
