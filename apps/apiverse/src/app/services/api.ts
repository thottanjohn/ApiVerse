import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RequestData {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  url: string;
  headers?: Record<string, string>;
  body?: any;
}
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) {}

  sendRequest(req: RequestData): Observable<any> {
    const options = {
      headers: new HttpHeaders(req.headers || {}),
    };

    switch (req.method) {
      case 'GET':
        return this.http.get(req.url, options);
      case 'POST':
        return this.http.post(req.url, req.body, options);
      case 'PUT':
        return this.http.put(req.url, req.body, options);
      case 'DELETE':
        return this.http.delete(req.url, options);
      default:
        throw new Error('Unsupported HTTP method');
    }
  }
}
