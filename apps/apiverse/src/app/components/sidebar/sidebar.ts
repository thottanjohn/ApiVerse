import { Component } from '@angular/core';
import { TreeComponent } from '../tree/tree.component';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [TreeComponent],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
}