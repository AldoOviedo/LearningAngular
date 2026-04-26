import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateBasics } from './template-basics';

describe('TemplateBasics', () => {
  let component: TemplateBasics;
  let fixture: ComponentFixture<TemplateBasics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateBasics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateBasics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
