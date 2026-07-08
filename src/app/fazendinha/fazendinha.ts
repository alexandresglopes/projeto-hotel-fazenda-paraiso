import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // <-- ADICIONE ISSO


@Component({
  selector: 'app-fazendinha',
  imports: [RouterModule],
  templateUrl: './fazendinha.html',
  styleUrl: './fazendinha.css',
})
export class Fazendinha {}
