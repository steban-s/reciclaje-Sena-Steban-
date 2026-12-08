import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Entrega {
  id: number;
  responsable: string;
  peso: number;
  material: string;
}
@Component({
  imports: [FormsModule],
  selector: 'app-reciclaje',
  styleUrl: './reciclaje.css',
  templateUrl: './reciclaje.html',
})
export class Reciclaje {
  responsable = '';
  peso: number | null = null;
  material = '';
  error = '';
  entregas: Entrega[] = [];
  siguienteId = 1;
  total = 0;
  grandes = 0;
  pequenas = 0;

  registrar() {
    if (!this.responsable.trim()) {
      this.error = 'El nombre del responsable es obligatorio.';
      return;
    }
    if (this.peso === null || this.peso <= 0) {
      this.error = 'El peso debe ser un número mayor que 0.';
      return;
    }
    if (!this.material) {
      this.error = 'Debe seleccionar un tipo de material.';
      return;
    }

    this.entregas.push({
      id: this.siguienteId++,
      responsable: this.responsable,
      peso: this.peso,
      material: this.material
    });

    this.total = this.entregas.length;
    this.grandes = this.entregas.filter(e => e.peso >= 5).length;
    this.pequenas = this.entregas.filter(e => e.peso < 5).length;

    this.responsable = '';
    this.peso = null;
    this.material = '';
    this.error = '';
  }

  eliminar(id: number) {
    this.entregas = this.entregas.filter(e => e.id !== id);

    this.total = this.entregas.length;
    this.grandes = this.entregas.filter(e => e.peso >= 5).length;
    this.pequenas = this.entregas.filter(e => e.peso < 5).length;
  }
}
