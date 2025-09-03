import { TestBed } from '@angular/core/testing';

import { RealMocksService } from './real-mocks.service';

describe('RealMocksService', () => {
  let service: RealMocksService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RealMocksService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
