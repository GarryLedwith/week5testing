import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Testservice } from './testservice';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 firstname = '';
  lastname = '';
  displayName = '';

  constructor(private testService: Testservice) {}

  onSubmit(): void {
    this.displayName = this.testService.fullName(
      this.firstname,
      this.lastname
    );
  }
}
