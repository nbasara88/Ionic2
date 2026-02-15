import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { LocalNotifications, PermissionStatus } from '@capacitor/local-notifications';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  constructor() {}

  async requestPermission(){
    let permissionstatus:PermissionStatus  = await LocalNotifications.requestPermissions()
    if(permissionstatus.display != 'granted'){console.log("Permission Not Granted");
    }
  }

  async scheduleNotification(seconds:number){
    try{
      await LocalNotifications.schedule({
        notifications:[
       {   id: 1,
          title: 'You have 1 task coming up',
          body: 'clean up the house ',
          schedule: {
            at: new Date(
              new Date().getTime() + seconds + 1000
            )
          }}
        ]
      })

    }catch(error){console.error("Error Scheduling Notification", error)
  }

}}
