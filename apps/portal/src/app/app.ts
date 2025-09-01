import { Component, OnInit } from '@angular/core';
import { Chat } from 'ida/Chat';
import { tool } from 'ida/Tool';
import { Subject } from 'rxjs';

@Component({
  imports: [Chat],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly eventBus = new Subject<unknown>();

  public ngOnInit(): void {
    this.eventBus.next({
      name: 'idaRegisterTool',
      payload: {
        tool,
        handler: () => {
          console.log('PORTAL RELATED CODE');
        },
      },
    });
  }
}
