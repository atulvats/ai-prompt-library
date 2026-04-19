// // import { Component } from '@angular/core';

// // @Component({
// //   selector: 'app-prompt-list',
// //   standalone: true,
// //   imports: [],
// //   templateUrl: './prompt-list.html',
// //   styleUrl: './prompt-list.css'
// // })
// // export class PromptListComponent {

// // }


// import { Component, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink } from '@angular/router';
// import { PromptService } from '../../services/prompt';

// @Component({
//   selector: 'app-prompt-list',
//   standalone: true,
//   imports: [CommonModule, RouterLink],
//   templateUrl: './prompt-list.html',
//   styleUrl: './prompt-list.css'
// })
// export class PromptListComponent {

//   prompts: any[] = [];
//   service = inject(PromptService);

// ngOnInit() {
//   this.service.getPrompts().subscribe({
//     next: (data) => {
//       console.log(data);
//       this.prompts = data;
//     },
//     error: (err) => {
//       console.error(err);
//     }
//   });
// }
// }


import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { PromptService } from '../../services/prompt';

@Component({
  selector: 'app-prompt-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './prompt-list.html',
  styleUrls: ['./prompt-list.css']
})
export class PromptListComponent {

  prompts: any[] = [];

  service = inject(PromptService);
  router = inject(Router);

  ngOnInit(): void {
    this.loadPrompts();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.loadPrompts();
      });
  }

  loadPrompts() {
    this.service.getPrompts().subscribe((data) => {
      this.prompts = data;
    });
  }
}