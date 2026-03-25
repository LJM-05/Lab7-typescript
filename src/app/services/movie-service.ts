import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Mark this class as a service that can be injected throughout the app
@Injectable({
  providedIn: 'root', 
})
export class MovieService {

  // Inject HttpClient via constructor for making API calls
  constructor(private httpClient: HttpClient){}

  // Method to fetch movie data from OMDb API
  GetMovieData(): Observable<any> {

    // Sends a GET request to the OMDb API
    return this.httpClient.get('https://www.omdbapi.com/?apikey=2ee2ed84&s=%27war%27');
  }
}
