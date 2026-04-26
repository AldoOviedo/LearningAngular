import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsyncLab } from './async-lab';

describe('AsyncLab', () => {
  let component: AsyncLab;
  let fixture: ComponentFixture<AsyncLab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsyncLab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsyncLab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
