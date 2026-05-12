import { TestBed } from '@angular/core/testing';

import { PackageAgentApiService } from './package-agent-api.service';

describe('PackageAgentApiService', () => {
  let service: PackageAgentApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PackageAgentApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
