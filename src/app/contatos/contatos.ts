// contatos.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

interface Contato {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
}

const API_URL = 'http://localhost:3000/api/contatos'; 

@Component({
  selector: 'app-contatos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './contatos.html',
  styleUrl: './contatos.css'
})
export class Contatos {

  constructor(private http: HttpClient) {}

  contato: Contato = {
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: ''
  };

  enviado = signal(false);
  erro = signal(false);

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.erro.set(false);
    this.enviado.set(false);

    this.http.post<{ id: number; nome: string; email: string; assunto: string }>(API_URL, this.contato).subscribe({
      next: () => {
        this.enviado.set(true);
        this.resetForm(form);
      },
      error: (erro) => {
        console.error('Erro ao cadastrar contato:', erro);
        this.erro.set(true);
      }
    });
  }

  private resetForm(form: NgForm): void {
    this.contato = {
      nome: '',
      email: '',
      telefone: '',
      assunto: '',
      mensagem: ''
    };
    form.resetForm();
  }
}