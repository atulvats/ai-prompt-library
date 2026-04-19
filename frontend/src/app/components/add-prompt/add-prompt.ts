// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-add-prompt',
//   standalone: true,
//   imports: [],
//   templateUrl: './add-prompt.html',
//   styleUrl: './add-prompt.css'
// })
// export class AddPromptComponent {

// }

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PromptService } from '../../services/prompt';

@Component({
  selector: 'app-add-prompt',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-prompt.html',
  styleUrl: './add-prompt.css'
})
export class AddPromptComponent {

  fb = inject(FormBuilder);
  router = inject(Router);
  service = inject(PromptService);

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    content: ['', [Validators.required, Validators.minLength(20)]],
    complexity: [1, [Validators.required]]
  });

  submit() {
    if (this.form.valid) {
      this.service.addPrompt(this.form.value).subscribe(() => {
        this.router.navigate(['/prompts']);
      });
    }
  }
}