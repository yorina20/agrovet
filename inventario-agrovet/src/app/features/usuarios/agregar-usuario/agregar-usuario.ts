import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RoleService, Role } from '../../../core/services/role';
import { UserService } from '../../../core/services/users';

@Component({
  selector: 'app-agregar-usuario',
  standalone: true,   // ⚡ NECESARIO PARA USAR imports
  templateUrl: './agregar-usuario.html',
  styleUrls: ['./agregar-usuario.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class AgregarUsuario implements OnInit {

  form!: FormGroup;
  roles: Role[] = [];

  constructor(
    private fb: FormBuilder,
    private roleService: RoleService,
    private userService: UserService
  ) {}

  ngOnInit(): void {

    this.form = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      roleId: ['', Validators.required]
    });

    // Cargar roles del backend
    this.roleService.getRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
        console.log('Roles cargados:', roles);
      },
      error: (err) => console.error('Error cargando roles:', err)
    });
  }

  guardar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.userService.createUser(this.form.value).subscribe({
      next: () => {
        alert('Usuario creado correctamente');
        this.form.reset();
      },
      error: (err) => console.error('Error creando usuario:', err)
    });
  }

  cancelar(): void {
    this.form.reset();   
  }
}
