import { Component, ElementRef, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar';
import { MainAreaComponent } from '../main-area/main-area';

@Component({
  standalone: true,
  imports: [SidebarComponent, MainAreaComponent],
  selector: 'app-resizable-layout',
  templateUrl: './resizable-layout.html',
  styleUrls: ['./resizable-layout.css']
})
export class ResizableLayoutComponent implements OnInit, OnDestroy {
  @ViewChild('resizer') resizer!: ElementRef;
  @ViewChild('sidebar') sidebar!: ElementRef;
  
  private isResizing = false;
  private startX: number = 0;
  private startWidth: number = 0;
  private minWidth = 300;
  private maxWidth = 600;
  
  // Bound methods to preserve 'this' context
  private boundMouseMove: (e: MouseEvent) => void;
  private boundMouseUp: (e: MouseEvent) => void;

  constructor() {
    this.boundMouseMove = this.onMouseMove.bind(this);
    this.boundMouseUp = this.onMouseUp.bind(this);
  }

  ngOnInit(): void {
    // Set initial width
    setTimeout(() => {
      if (this.sidebar) {
        this.sidebar.nativeElement.style.width = '300px';
      }
    });
  }

  ngOnDestroy(): void {
    // Cleanup event listeners
    this.removeGlobalListeners();
  }

  onMouseDown(event: MouseEvent): void {
    event.preventDefault();
    this.isResizing = true;
    this.startX = event.pageX;
    this.startWidth = this.sidebar.nativeElement.offsetWidth;
    
    // Add global event listeners
    document.addEventListener('mousemove', this.boundMouseMove);
    document.addEventListener('mouseup', this.boundMouseUp);
    
    // Add a resizing class to disable text selection while resizing
    document.body.classList.add('resizing');
  }

  private onMouseMove(event: MouseEvent): void {
    if (!this.isResizing) return;
    
    const dx = event.pageX - this.startX;
    const newWidth = this.startWidth + dx;
    
    // Apply constraints
    if (newWidth >= this.minWidth && newWidth <= this.maxWidth) {
      requestAnimationFrame(() => {
        this.sidebar.nativeElement.style.width = `${newWidth}px`;
      });
    }
  }

  private onMouseUp(): void {
    if (!this.isResizing) return;
    
    this.isResizing = false;
    this.removeGlobalListeners();
    document.body.classList.remove('resizing');
  }

  private removeGlobalListeners(): void {
    document.removeEventListener('mousemove', this.boundMouseMove);
    document.removeEventListener('mouseup', this.boundMouseUp);
  }
}