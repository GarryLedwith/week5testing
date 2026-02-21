import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Testservice } from './testservice';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [Testservice, provideRouter([])],
    }).compileComponents();
  });


  it('should call the service fullName() when submit button is clicked', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    const service = TestBed.inject(Testservice); 

    const spy = vi.spyOn(service, 'fullName');

    component.firstname = 'Garry';
    component.lastname = 'Ledwith';

    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button'));
    button.nativeElement.click();

    expect(spy).toHaveBeenCalledWith('Garry', 'Ledwith');
  });

 
  it('should display "lastname, firstname" in the p element after submit', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;

    component.firstname = 'Garry';
    component.lastname = 'Ledwith';

    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button'));
    button.nativeElement.click();

    fixture.detectChanges();

    const p: HTMLElement = fixture.debugElement.query(By.css('#result')).nativeElement;
    expect(p.textContent?.trim()).toBe('Ledwith, Garry');
  });
});

