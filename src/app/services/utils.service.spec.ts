import { TestBed, inject } from '@angular/core/testing';

import { UtilsService } from './utils.service';

describe('UtilsService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UtilsService]
    });
  });

  it('should be created', inject([UtilsService], (service: UtilsService) => {
    expect(service).toBeTruthy();
  }));

  it('should compare nested values without importing the full lodash bundle', () => {
    const values = [{id: 1, metadata: {enabled: true}}];

    expect(UtilsService.containsObject({id: 1, metadata: {enabled: true}}, values)).toBe(0);
    expect(UtilsService.containsObject({id: 1, metadata: {enabled: false}}, values)).toBe(-1);
  });

  it('should remove a deeply equal object from an array', () => {
    const values = [{id: 1}, {id: 2, tags: ['a', 'b']}];

    UtilsService.removeObjectFromArray({id: 2, tags: ['a', 'b']}, values);

    expect(values).toEqual([{id: 1}]);
  });

  describe('isValidURL', () => {
    it('should accept http/https URLs, with or without protocol, port, path, query and fragment', () => {
      expect(UtilsService.isValidURL('http://example.com')).toBe(true);
      expect(UtilsService.isValidURL('https://sub.example.com:8443/a/b.png?v=1&x=y#top')).toBe(true);
      expect(UtilsService.isValidURL('example.com/files/a.png')).toBe(true);
      expect(UtilsService.isValidURL('http://192.168.1.10:3000/files/a.png')).toBe(true);
      expect(UtilsService.isValidURL('http://localhost:3000/files/a.png')).toBe(true);
    });

    it('should reject non-URLs and non-http schemes', () => {
      expect(UtilsService.isValidURL('')).toBe(false);
      expect(UtilsService.isValidURL(null)).toBe(false);
      expect(UtilsService.isValidURL({thumbnails: {small: 'x'}})).toBe(false);
      expect(UtilsService.isValidURL('ftp://example.com/a.png')).toBe(false);
      expect(UtilsService.isValidURL('not a url')).toBe(false);
      expect(UtilsService.isValidURL('http://exa_mple.com')).toBe(false);
    });

    // Caso reale: con la regex precedente questo URL (host lungo + parentesi nella query) non terminava
    // in oltre 30 secondi e bloccava il browser nella cella immagine delle tabelle.
    it('should not hang on long hosts with unusual query strings', () => {
      const url = 'http://smesrictvl008.corp.scmgroup.com:3000/files/nc-icons/E08.png' +
        '?v=Mon%20Dec%2014%202026%2015%3A20%3A22%20GMT%2B0100%20(Ora%20standard%20dell%E2%80%99Europa%20centrale)';

      const start = performance.now();
      UtilsService.isValidURL(url);
      UtilsService.isValidURL('http://' + 'a.'.repeat(5000) + 'com/(x)');
      expect(performance.now() - start).toBeLessThan(100);
    });
  });
});
