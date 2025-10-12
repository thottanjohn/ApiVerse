import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HttpClientComponent } from './http-client/http-client';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Header } from './components/header/header';
import { HistoryPanelComponent } from './components/history-panel/history-panel';
import { RequestFormComponent } from './components/request-form/request-form';
import { ResponseViewerComponent } from './components/response-viewer/response-viewer';
import { ResizableLayoutComponent } from './components/resizable-layout/resizable-layout';
import { SidebarComponent } from './components/sidebar/sidebar';
import { MainAreaComponent } from './components/main-area/main-area';
import { Footer } from './components/footer/footer';

@Component({
  standalone: true,
  imports: [
    HttpClientComponent, 
    RouterModule, 
    MatToolbarModule, 
    Header, 
    HistoryPanelComponent, 
    RequestFormComponent, 
    ResponseViewerComponent,
    ResizableLayoutComponent,
    SidebarComponent,
    MainAreaComponent,
    Footer
  ],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'apiverse';
}
