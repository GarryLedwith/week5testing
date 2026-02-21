import { TestBed } from '@angular/core/testing';

import { Testservice } from './testservice';

describe('Testservice', () => {
  let service: Testservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Testservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('fullName()', () => {
    it('should return "lastname, firstname"', () => {
      expect(service.fullName('Garry', 'Ledwith')).toBe('Ledwith, Garry');
    });
  });

  describe('compute()', () => {
    it('should return the number when it is greater than zero', () => {
      expect(service.compute(5)).toBe(5);
    });

    it('should return zero when the number is less than zero', () => {
      expect(service.compute(-3)).toBe(0);
    });

  });
});
