import { TestBed } from '@angular/core/testing';

import { FlightAgentApiService } from './flight-agent-api.service';

describe('FlightAgentApiService', () => {
  let service: FlightAgentApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlightAgentApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
