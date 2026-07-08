import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // <-- ADICIONE ISSO


@Component({
  selector: 'app-quem-somos',
  imports: [RouterModule],
  templateUrl: './quem-somos.html',
  styleUrl: './quem-somos.css',
})
export class QuemSomos {}
