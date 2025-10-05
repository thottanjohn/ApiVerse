// response-viewer.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-response-viewer',
  imports: [CommonModule, MatInputModule, MatSelectModule, MatButtonModule, 
    MatCardModule, MatToolbarModule, MatListModule
  ],
  templateUrl: './response-viewer.html',
  styleUrls: ['./response-viewer.css']
})
export class ResponseViewerComponent {
  @Input() response: any;
}
