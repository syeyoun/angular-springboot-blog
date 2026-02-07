import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaffCopyComponent } from './staffcopy.component';

describe('StaffCopyComponent', () => {
  let component: StaffCopyComponent;
  let fixture: ComponentFixture<StaffCopyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StaffCopyComponent]
    });
    fixture = TestBed.createComponent(StaffCopyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
