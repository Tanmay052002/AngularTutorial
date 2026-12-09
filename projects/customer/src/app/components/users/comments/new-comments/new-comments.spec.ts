import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewComments } from './new-comments';

describe('NewComments', () => {
  let component: NewComments;
  let fixture: ComponentFixture<NewComments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewComments],
    }).compileComponents();

    fixture = TestBed.createComponent(NewComments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
