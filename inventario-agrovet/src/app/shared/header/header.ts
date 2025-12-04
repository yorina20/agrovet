import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatToolbarModule, 
    TitleCasePipe,MatIconModule, MatButtonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class Header {
  rol = localStorage.getItem('rol') || '';

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('rol');
    this.router.navigate(['/login']);
  }
}
