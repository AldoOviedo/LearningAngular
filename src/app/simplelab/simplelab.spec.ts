import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Simplelab } from './simplelab';

describe('Simplelab', () => {
  let component: Simplelab;
  let fixture: ComponentFixture<Simplelab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Simplelab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Simplelab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
