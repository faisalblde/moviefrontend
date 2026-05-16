import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seat-layout',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seat-layout.html',
  styleUrls: ['./seat-layout.css']
})
export class SeatLayoutComponent implements OnInit {

  seats: any[] = [];

  groupedSeats: any[] = [];

  selectedSeatNumbers: string[] = [];

  totalAmount: number = 0;

  seatPrice: number = 200;

  ngOnInit(): void {

    this.generateSeats();

  }

  generateSeats() {

    const rows = ['A','B','C','D','E','F','G','H'];

    rows.forEach(row => {

      let seatRow = [];

      for(let i = 1; i <= 10; i++){

        const seat = {
          number: row + i,
          selected: false,
          booked: false
        };

        this.seats.push(seat);

        seatRow.push(seat);

      }

      this.groupedSeats.push(seatRow);

    });

    /* ALREADY BOOKED SEATS */

    this.seats[5].booked = true;
    this.seats[12].booked = true;
    this.seats[25].booked = true;
    this.seats[42].booked = true;
    this.seats[60].booked = true;

  }

  toggleSeat(seat: any) {

    if(seat.booked){
      alert("Seat already reserved");
      return;
    }

    seat.selected = !seat.selected;

    if(seat.selected){

      this.selectedSeatNumbers.push(seat.number);

      this.totalAmount += this.seatPrice;

    }
    else{

      this.selectedSeatNumbers =
      this.selectedSeatNumbers.filter(
        s => s !== seat.number
      );

      this.totalAmount -= this.seatPrice;

    }

  }

  confirmBooking() {

    if(this.selectedSeatNumbers.length === 0){

      alert("Please select seats");

      return;

    }

    this.seats.forEach(seat => {

      if(seat.selected){

        seat.booked = true;

        seat.selected = false;

      }

    });

    this.selectedSeatNumbers = [];

    this.totalAmount = 0;

    alert("Booking Successful!");

  }

}