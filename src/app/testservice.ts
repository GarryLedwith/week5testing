import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Testservice {
  fullName(firstname: string, lastname: string): string {
    return `${lastname}, ${firstname}`;
  }

  compute(n: number): number {
    if (n < 0) return 0;
    return n;
  }
}
