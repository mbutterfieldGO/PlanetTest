import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OComponentComponent } from './ocomponent.component';

describe('OComponentComponent', () => {
  let component: OComponentComponent;
  let fixture: ComponentFixture<OComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OComponentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
