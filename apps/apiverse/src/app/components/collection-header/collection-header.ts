import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-collection-header',
  imports: [],
  templateUrl: './collection-header.html',
  styleUrl: './collection-header.css',
})
export class CollectionHeader {
  @Output() addCollection = new EventEmitter<void>();

  onAddCollection(): void {
    this.addCollection.emit();
  }
}
