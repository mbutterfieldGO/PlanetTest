import { Component } from '@angular/core';
import { BehaviorSubject, Observable, ReplaySubject, Subject, of } from "rxjs";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bs',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bs.component.html',
  styleUrl: './bs.component.css'
})
export class BSComponent {
  name: string = '';
  behaveSubject = new BehaviorSubject(0);
  subject = new Subject();
  reply = new ReplaySubject();

  obs1$ = of(1, 2, 3, 4);

  obs$ = new Observable(observer => {
    console.log("Observable starts");
    observer.next("1");
    observer.next("2");
    observer.next("3");
    observer.next("4");
    observer.next("5");
  });


  ngOnInit() {

  }

  public onChange($event: any) {
    console.log(`name: ${this.name}`);
  }

  public DoSomething() {
    console.log('DoSomething');

    //
    // BEHAVIOR SUBJECT
    //
    this.behaveSubject.next(1);
    this.behaveSubject.next(2);
    this.behaveSubject.next(3);
    this.behaveSubject.next(4);
    this.behaveSubject.subscribe((data2) => {
      console.log('behavior subject data', data2);
    });
    this.behaveSubject.next(5);
    this.behaveSubject.next(6);
    this.behaveSubject.next(7);
    this.behaveSubject.next(8);

    //
    // SUBJECT
    //
    this.subject.next(1);
    this.subject.next(2);
    this.subject.next(3);
    this.subject.next(4);
    this.subject.next(5);
    this.subject.next(6);
    this.subject.next(7);
    this.subject.subscribe((data3) => {
      console.log('subject data', data3);
    });
    this.subject.next(8);


    //
    // REPLAY SUBJECT
    //
    this.reply.subscribe((data) => {
      console.log('replay data 1', data);
    });
    this.reply.next(1);
    this.reply.next(2);
    this.reply.next(3);
    this.reply.next(4);
    this.reply.next(5);
    this.reply.subscribe((data3) => {
      console.log('replay data 2', data3);
    });
  }


}
