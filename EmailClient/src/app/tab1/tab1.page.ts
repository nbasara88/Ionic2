import { Component } from '@angular/core';
import { EmailComposer, HasAccountResult } from 'capacitor-email-composer';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  constructor() {}
sendEmail(){
  EmailComposer.hasAccount().then(
    (result:HasAccountResult)=>{
      if(result){EmailComposer.open({
        to:["neso@gmail.com"], subject:"Hello, it worked!", body:"Test email"
      })}
    }
  ).catch(
    (error)=>{
   console.error('Error with email account:',error)
      
    }
  )
}
}
