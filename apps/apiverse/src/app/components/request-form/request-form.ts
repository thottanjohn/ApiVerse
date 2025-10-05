// request-form.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-request-form',
  imports: [CommonModule, FormsModule, MatInputModule, MatSelectModule, MatButtonModule, 
    MatCardModule, MatToolbarModule, MatListModule
  ],
  templateUrl: './request-form.html',
  styleUrls: ['./request-form.css']
})
export class RequestFormComponent {
  url = '';
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET';
  body = '';
  headers = '';

  @Output() send = new EventEmitter<any>();

  submit() {
    const headersObj = this.headers ? JSON.parse(this.headers) : {};
    let parsedBody;
    try {
      parsedBody = this.body ? JSON.parse(this.body) : null;
    } catch {
      parsedBody = this.body;
    }

    this.send.emit({
      url: this.url,
      method: this.method,
      headers: headersObj,
      body: parsedBody,
    });
  }
}
