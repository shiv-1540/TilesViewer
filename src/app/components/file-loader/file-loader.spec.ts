import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileLoader } from './file-loader';

describe('FileLoader', () => {
  let component: FileLoader;
  let fixture: ComponentFixture<FileLoader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileLoader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FileLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
