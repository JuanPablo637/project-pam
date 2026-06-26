import { Component } from '@angular/core';
import { ThemeService } from './services/theme.service';
//para la pantalla de carga
import { SplashScreen} from '@capacitor/splash-screen';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(
    private themeSvc: ThemeService
  ) {

    //para la pantalla de carga
    this.showSplash();
    this.themeSvc.setInitialTheme()
  }

  //funcion para la pantalla de carga
  async showSplash() {
    await SplashScreen.show({
      showDuration: 2500,
      autoHide: true,
    });
  }



}
