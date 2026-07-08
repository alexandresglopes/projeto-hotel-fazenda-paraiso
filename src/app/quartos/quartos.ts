import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // <-- ADICIONE ISSO


@Component({
  selector: 'app-quartos',
  imports: [RouterModule],
  templateUrl: './quartos.html',
  styleUrl: './quartos.css',
})
export class Quartos {}
