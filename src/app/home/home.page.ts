// Import Angular core Component decorator
import { Component } from '@angular/core';

// Import Ionic UI components used in the template
import { IonHeader, IonToolbar, IonTitle, IonContent,
         IonCard, IonCardContent, IonCardHeader,
         IonCardSubtitle, IonCardTitle } from '@ionic/angular/standalone';

// Import your custom MovieService to fetch movie data
import { MovieService } from '../services/movie-service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html', 
  styleUrls: ['home.page.scss'], 
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardContent, IonCardHeader,
    IonCardSubtitle, IonCardTitle
  ],
})
export class HomePage {

  // Array to store movie data fetched from API
  movies: any[] = [];

  // Inject MovieService into the component
  constructor(private service: MovieService) {}

  // Runs every time the page is about to enter and become active
  ionViewWillEnter(){

    // Call the service method to get movie data
    this.service.GetMovieData().subscribe(

      // 'data' is the response from the API
      (data) => {

        // Assign the 'Search' array from API response to movies
        this.movies = data.Search;

        // Log movies to console for debugging
        console.log(this.movies);
      }
    );
  }
}
