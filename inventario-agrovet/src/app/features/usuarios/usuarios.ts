import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../core/services/users';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditUserDialog } from './edit-user-dialog/edit-user-dialog'; 
import { MatTooltipModule } from '@angular/material/tooltip';
import { AgregarUsuario } from './agregar-usuario/agregar-usuario';

@Component({
  selector: 'app-usuarios',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
  
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatDialogModule,
    MatTooltipModule,
    AgregarUsuario
],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.scss'],
})
export class Usuarios implements OnInit {

  usuarios: any[] = [];
  usuariosFiltrados: any[] = [];
  buscar: string = '';

  displayedColumns: string[] = ['select','id','first_name','last_name','phone','email','role','estado'];

  constructor(private userService: UserService, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.usuarios = data.map(u => ({ ...u, selected: false }));
        this.usuariosFiltrados = [...this.usuarios];
      },
      error: (e) => console.error('Error al cargar usuarios:', e),
    });
  }

  filtrarUsuarios() {
    const term = this.buscar.toLowerCase();
    this.usuariosFiltrados = this.usuarios.filter(u =>
      u.first_name.toLowerCase().includes(term) ||
      u.last_name.toLowerCase().includes(term) ||
      u.email.toLowerCase().includes(term)
    );
  }

  toggleTodos(e: any) {
    const checked = e.target.checked;
    this.usuariosFiltrados.forEach(u => (u.selected = checked));
  }

  seleccionados() {
    return this.usuariosFiltrados.filter(u => u.selected);
  }

  habilitarSeleccionados() {
    this.seleccionados().forEach(u => {
      this.userService.toggleUserStatus(u.id, true).subscribe(updated => {
        u.is_active = updated.is_active;
      });
    });
  }

  inhabilitarSeleccionados() {
    this.seleccionados().forEach(u => {
      this.userService.toggleUserStatus(u.id, false).subscribe(updated => {
        u.is_active = updated.is_active;
      });
    });
  }

  eliminarSeleccionados() {
    this.seleccionados().forEach(u => {
      this.userService.deleteUser(u.id).subscribe(() => {
        this.usuarios = this.usuarios.filter(x => x.id !== u.id);
        this.filtrarUsuarios();
      });
    });
  }

  // Abrir modal de edición
  editarUsuario(u: any) {
    const dialogRef = this.dialog.open(EditUserDialog, {
      width: '400px',
      data: { ...u },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Actualizar la tabla después de editar
        const index = this.usuarios.findIndex(user => user.id === result.id);
        if (index !== -1) this.usuarios[index] = result;
        this.filtrarUsuarios();
      }
    });
  }

  
  
}
