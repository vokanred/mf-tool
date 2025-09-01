import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { Chat } from 'ida/Chat';

bootstrapApplication(Chat, appConfig).catch((err) => console.error(err));
