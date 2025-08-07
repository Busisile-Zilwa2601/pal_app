import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PalDataComponent } from './pal.component';

describe('PalDataComponent', () => {
  let component: PalDataComponent;
  let fixture: ComponentFixture<PalDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PalDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PalDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});