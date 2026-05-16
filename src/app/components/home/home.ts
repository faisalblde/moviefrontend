import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeatLayoutComponent } from '../seat-layout/seat-layout';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SeatLayoutComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {

  selectedMovie: string = '';

  selectMovie(movie: string){

    this.selectedMovie = movie;

    const seatSection = document.getElementById('seats');

    if(seatSection){

      seatSection.scrollIntoView({
        behavior: 'smooth'
      });

    }

  }

}