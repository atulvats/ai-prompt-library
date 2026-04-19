// // import { Injectable } from '@angular/core';

// // @Injectable({
// //   providedIn: 'root',
// // })
// // export class Prompt {}


// import { Injectable, inject } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class PromptService {

//   private http = inject(HttpClient);
//   private apiUrl = 'http://127.0.0.1:8000/prompts/';

//   getPrompts(): Observable<any[]> {
//     return this.http.get<any[]>(this.apiUrl);
//   }

//   getPrompt(id: number): Observable<any> {
//     return this.http.get<any>(`${this.apiUrl}${id}/`);
//   }

//   addPrompt(data: any): Observable<any> {
//     return this.http.post<any>(this.apiUrl, data);
//   }
// }

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Prompt } from '../models/prompt';

@Injectable({
  providedIn: 'root'
})
export class PromptService {

  private http = inject(HttpClient);
  private apiUrl = 'https://ai-prompt-backend-tqvt.onrender.com/prompts/';

  getPrompts() {
    return this.http.get<Prompt[]>(this.apiUrl);
  }

  getPrompt(id: number) {
    return this.http.get<Prompt>(`${this.apiUrl}${id}/`);
  }

  addPrompt(data: any) {
    return this.http.post(this.apiUrl, data);
  }
}