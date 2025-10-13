import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Settings, Globe } from 'lucide-angular';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-header',
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly Settings = Settings;
  readonly Globe = Globe;
  searchQuery: string = '';
  constructor(private modalService: ModalService) {}
    
  // --- Logic for Modal ---
  isEnvironmentModalOpen: boolean = false;

  onSearch() {
    // Handle search logic here
    console.log('Searching for:', this.searchQuery);
  }

   // --- Modal Methods ---
  openEnvironmentModal(): void {
    this.isEnvironmentModalOpen = true;
    console.log('Opening environment manager modal.');
    this.modalService.openEnvironmentalModal().subscribe(() => {
      this.closeEnvironmentModal();
    });
  }

  closeEnvironmentModal(): void {
    this.isEnvironmentModalOpen = false;
    console.log('Closing environment manager modal.');
  }
}
