import { TestBed } from '@angular/core/testing';

import { HotelAgentApiService } from './hotel-agent-api.service';

describe('HotelAgentApiService', () => {
  let service: HotelAgentApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HotelAgentApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
