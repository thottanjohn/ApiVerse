// apps/api-verse/src/app/http-client/http-client.component.ts
import { Component } from '@angular/core';
import { catchError, of } from 'rxjs';

import { ApiService } from '../services/api';
import { HistoryPanelComponent } from '../components/history-panel/history-panel';
import { RequestFormComponent } from '../components/request-form/request-form';
import { ResponseViewerComponent } from '../components/response-viewer/response-viewer';
import { TreeComponent } from '../components/tree/tree.component';


@Component({
  selector: 'api-verse-http-client',
  imports: [
  TreeComponent,
  RequestFormComponent,
  ResponseViewerComponent,
  HistoryPanelComponent
],

  templateUrl: './http-client.html',
})
export class HttpClientComponent {
  response: any;
  history: any[] = [];

  constructor(private api: ApiService) {}

  sendRequest(req: any) {
    this.history.unshift(req);
    this.api.sendRequest(req).subscribe(res => this.response = res, err => this.response = {error: err});
  }
}
