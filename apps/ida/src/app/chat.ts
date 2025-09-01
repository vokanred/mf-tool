import { Component, input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'ida-chat',
  template: '',
})
export class Chat implements OnInit {
  public readonly eventBus = input.required<Observable<unknown>>();

  public ngOnInit(): void {
    this.eventBus().subscribe((e) => {
      // if (e.type === 'registerTool') {
      //  toolRegistry.set(e.payload)
      // }
    });
  }
}
