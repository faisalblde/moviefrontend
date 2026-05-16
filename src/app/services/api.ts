import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class ApiService {

  baseUrl = 'https://localhost:7071/api/Bookings';

  constructor(private http: HttpClient) { }

  getBookings(){
    return this.http.get(this.baseUrl);
  }

  addBooking(data:any){
    return this.http.post(this.baseUrl,data);
  }

}