import { Component } from '@angular/core';
import { BehaviorSubject, Subject } from "rxjs";

@Component({
  selector: 'app-bs',
  standalone: true,
  imports: [],
  templateUrl: './bs.component.html',
  styleUrl: './bs.component.css'
})
export class BSComponent {
  subject: BehaviorSubject = new BehaviorSubject(0);

  ngOnInit() {
    this.subject.subscribe((data) => {
      console.log('data', data);
    });
    
  }
}
