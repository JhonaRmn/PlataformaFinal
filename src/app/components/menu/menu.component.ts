import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  standalone: false,
})
export class MenuComponent implements OnInit {
  imageUrl = '';
  pokemonName = '';
  description = '';
 

  constructor() { }

  ngOnInit(): void {
    this.loadPokemon();
  }

  private loadPokemon(): void {
    const pokemonId = 25;
    this.imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
    this.pokemonName = 'Pikachu';
    this.description = 'Discover the power of electric-type Pokémon!';
  }
}