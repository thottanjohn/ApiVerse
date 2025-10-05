import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpClientComponent } from './http-client/http-client';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  imports: [HttpClientComponent, RouterModule, MatToolbarModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'apiverse';
}
