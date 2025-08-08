import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // <-- Add this import

@Component({
  selector: 'app-pokemon-list',
  imports: [CommonModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonList {
  pokemons: any[] = [];

  constructor(private http: HttpClient) {
    this.http.get<any>('https://pokeapi.co/api/v2/pokemon/?limit=20&offset=0')
      .subscribe(data => {
        this.pokemons = data.results;
      });
  }
}
