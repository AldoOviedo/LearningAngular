import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDisplayLab } from './product-display-lab';

describe('ProductDisplayLab', () => {
  let component: ProductDisplayLab;
  let fixture: ComponentFixture<ProductDisplayLab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDisplayLab]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDisplayLab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
