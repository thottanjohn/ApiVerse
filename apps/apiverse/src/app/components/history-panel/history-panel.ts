// history-panel.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-history-panel',
  imports: [CommonModule, MatInputModule, MatSelectModule, MatButtonModule, 
    MatCardModule, MatToolbarModule, MatListModule
  ],
  templateUrl: './history-panel.html',
  styleUrls: ['./history-panel.css']
})
export class HistoryPanelComponent {
  @Input() history: any[] = [];
}
