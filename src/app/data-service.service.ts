import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SWRoot } from './Models/models';

@Injectable({ providedIn: 'root' })
export class DataServiceService {
  constructor(private http: HttpClient) { 
  }

  getData() {
    return this.http.get<any[]>('https://swapi.dev/api/people');
  }
}
