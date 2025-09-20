import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSearchCaisse } from './form-search-caisse';

describe('FormSearchCaisse', () => {
  let component: FormSearchCaisse;
  let fixture: ComponentFixture<FormSearchCaisse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSearchCaisse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSearchCaisse);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
