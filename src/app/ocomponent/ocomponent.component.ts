import { Component, Input, OnInit, Output, model } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataServiceService } from '../data-service.service';
import { Observable, of, tap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { map, filter } from 'rxjs/operators';

import { Pizza, SWCharacter, Result, SWRoot } from '../Models/models';

const getPizzas$: Observable<Pizza[]> = of([
  { id: "j8P9sz", name: "Pepperoni", price: 899 },
  { id: "tMot06", name: "Supreme", price: 999 },
  { id: "x9sD3g", name: "Sizzler", price: 899 },
]);

@Component({
  selector: 'app-ocomponent',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ocomponent.component.html',
  styleUrl: './ocomponent.component.css'
})

export class OComponentComponent implements OnInit {
   @Input() name: string = '';
   @Output() nameChange: EventEmitter<string> = new EventEmitter<string>();
   newname: string = '';
   //characters: SWRoot = { count: 0, next: '', previous: '', results: [] };
   activity$: Observable<Result[]> = new Observable<Result[]>();
   activity_type2$: Observable<Result[]> = new Observable<Result[]>();
   pizzas$: Observable<Pizza[]> = new Observable<Pizza[]>();

    constructor(private dataService: DataServiceService) {

    }

    ngOnInit() {
      this.loadData();
    }

    loadData() {
      // working
      this.activity$ =  this.dataService.getData().pipe(map((x: any) => x.results));//.tap(console.log));

      // this.activity_type2$ =  this.dataService.getData().pipe(map((x: any) => x.results)
      //                                                        ,filter(x => x.results.name === "Darth Vader"));
      this.activity_type2$ =  this.dataService.getData().pipe(map((x: any) => x.results.filter((x: any) => x.name === "Darth Vader")));

      // const example = source.pipe(filter(num => num % 2 === 0));
      // const subscribe = example.subscribe(val => console.log(`Even number: ${val}`));

      // var x =  this.dataService.getData().pipe(filter((x: any) => x.results.name !== "Luke Skywalker")).subscribe((data) => { 
      //   console.log("luke?"); 
      //   console.log(data); 
      //   console.log("luke2?"); 
      // });  

      // demo
      // var xx =  this.dataService.getData().subscribe((data) => {
      //   console.log(data);
      // });

      // this.activity$.subscribe((data) => {
      //   console.log(data);
      // });

      // mapToAddress(): Observable<Address[]> {
      //   this.getClients.pipe(
      //     map((clients: Client[]) => clients.map(client => client.address))
      //   )
      // }

      // this.activity$.subscribe((data) => {
      //   this.characters = data;
      // });
      this.pizzas$ = getPizzas$;
    }

   onNameChange($event: any) {
     console.log(`new name: ${$event.target.value}`);
     this.nameChange.emit($event.target.value);
     console.log(`new name local property: ${this.newname}`);
   }
}
