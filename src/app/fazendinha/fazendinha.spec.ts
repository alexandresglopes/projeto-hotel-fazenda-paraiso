import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fazendinha } from './fazendinha';

describe('Fazendinha', () => {
  let component: Fazendinha;
  let fixture: ComponentFixture<Fazendinha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fazendinha],
    }).compileComponents();

    fixture = TestBed.createComponent(Fazendinha);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
