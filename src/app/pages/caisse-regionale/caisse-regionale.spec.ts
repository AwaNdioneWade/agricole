import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CaisseRegionale } from './caisse-regionale';

describe('CaisseRegionale', () => {
  let component: CaisseRegionale;
  let fixture: ComponentFixture<CaisseRegionale>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaisseRegionale]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CaisseRegionale);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
