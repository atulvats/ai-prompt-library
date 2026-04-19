import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-prompt-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prompt-detail.html',
  styleUrls: ['./prompt-detail.css']
})
export class PromptDetailComponent {

  route = inject(ActivatedRoute);
  http = inject(HttpClient);
  cdr = inject(ChangeDetectorRef);

  prompt: any = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    this.http.get<any>(`https://ai-prompt-backend-tqvt.onrender.com/prompts/${id}/`)
      .subscribe((res) => {
        console.log(res);
        this.prompt = res;
        this.cdr.detectChanges();
      });
  }
}