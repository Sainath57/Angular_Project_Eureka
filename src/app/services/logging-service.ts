import { Injectable } from '@angular/core';

enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR'
}

@Injectable({
  providedIn: 'root',
})
export class LoggingService {

  private loggingEnabled = true;

  enableLogging(){
    this.loggingEnabled = true;
  }
  disableLogging(){
    this.loggingEnabled = false;
  }

  log(level:any, message:string){
    switch(level) {
      case LogLevel.DEBUG :
        console.log(message);break;
      case LogLevel.INFO :
        console.log(message);break;
      case LogLevel.WARN :
        console.log(message);break;
      case LogLevel.ERROR :
        console.log(message);break;
      default:
        console.log(message);break;
    }
  }

}
