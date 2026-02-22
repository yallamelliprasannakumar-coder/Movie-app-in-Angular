import { Injectable } from '@angular/core';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private movies: Movie[] = [
    {
      id: 1,
      name: 'Baahubali',
      director: 'S. S. Rajamouli',
      rating: 4.8,
      budget: '₹180 Cr',
      poster: '/assets/bahu.jpg'

    },
    {
      id: 2,
      name: 'RRR',
      director: 'S. S. Rajamouli',
      rating: 4.9,
      budget: '₹550 Cr',
      poster: 'https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg'
    }
  ];

  getMovies(): Movie[] {
    return this.movies;
  }
}
