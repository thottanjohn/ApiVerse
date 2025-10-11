import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Settings } from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly Settings = Settings;
  searchQuery: string = '';

  onSearch() {
    // Handle search logic here
    console.log('Searching for:', this.searchQuery);
  }
}
