import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Meeting } from '../models/meeting.model';

/**
 * Provides race meeting data via API-style Observables.
 */
@Injectable({
  providedIn: 'root',
})
export class MeetingService {
  private readonly mockMeeting: Meeting = {
    meetingCode: '25 - CDM',
    meetingName: 'Champ De Mars Gold Cup',
    venueName: 'Champ De Mars',
    meetingDate: 'Dec 15, 2026',
    races: [
      {
        raceNumber: 1,
        startTime: '18:00',
        supportedMarkets: ['WIN', 'TRIFECTA', 'PICK 4'],
        runners: [
          { runnerNo: 1, runnerName: 'CAPE CANAVERAL', odds: 2.4 },
          { runnerNo: 2, runnerName: 'IDITAROD TRAIL', odds: 4.5 },
          { runnerNo: 3, runnerName: 'DIVINE LIGHT', odds: 6.0 },
          { runnerNo: 4, runnerName: 'INDIGENOUS', odds: 8.5 },
          { runnerNo: 5, runnerName: 'MYSTERY MAN', odds: 11.0 },
          { runnerNo: 6, runnerName: 'DWIGHT', odds: 15.0 },
        ],
      },
      {
        raceNumber: 2,
        startTime: '18:35',
        supportedMarkets: ['WIN', 'TRIFECTA', 'PICK 4'],
        runners: [
          { runnerNo: 1, runnerName: 'NATIONAL PRIDE', odds: 3.1 },
          { runnerNo: 2, runnerName: 'MFETHU', odds: 3.8 },
          { runnerNo: 3, runnerName: 'THERES A WAY', odds: 5.2 },
          { runnerNo: 4, runnerName: 'VAN HUNG', odds: 7.5 },
          { runnerNo: 5, runnerName: 'FLAG CAPTAIN', odds: 12.0 },
        ],
      },
      {
        raceNumber: 3,
        startTime: '19:10',
        supportedMarkets: ['WIN', 'TRIFECTA'],
        runners: [
          { runnerNo: 1, runnerName: 'SMITH AND WESSON', odds: 2.1 },
          { runnerNo: 2, runnerName: 'MYSTIC RIVER', odds: 4.0 },
          { runnerNo: 3, runnerName: 'THATLL DO', odds: 6.5 },
          { runnerNo: 4, runnerName: 'MIND MAP', odds: 9.0 },
          { runnerNo: 5, runnerName: 'VALYRIAN KING', odds: 10.5 },
          { runnerNo: 6, runnerName: 'OLD FASHIONED', odds: 14.0 },
        ],
      },
      {
        raceNumber: 4,
        startTime: '19:45',
        supportedMarkets: ['WIN', 'TRIFECTA'],
        runners: [
          { runnerNo: 1, runnerName: 'WE HAVE ARRIVED', odds: 2.8 },
          { runnerNo: 2, runnerName: 'ARBITRATOR', odds: 3.5 },
          { runnerNo: 3, runnerName: 'BRAVE BOY', odds: 5.0 },
          { runnerNo: 4, runnerName: 'JAHAM', odds: 7.0 },
          { runnerNo: 5, runnerName: 'VIEW OF THE WORLD', odds: 9.5 },
        ],
      },
      {
        raceNumber: 5,
        startTime: '20:20',
        supportedMarkets: ['WIN'],
        runners: [
          { runnerNo: 1, runnerName: 'ALL ABOUT IT', odds: 2.6 },
          { runnerNo: 2, runnerName: 'LAVA CAKE', odds: 4.2 },
          { runnerNo: 3, runnerName: 'LOMU', odds: 5.8 },
          { runnerNo: 4, runnerName: 'PALERMO', odds: 8.0 },
          { runnerNo: 5, runnerName: 'ROYAL PARDON', odds: 11.5 },
          { runnerNo: 6, runnerName: 'FORTUNE SEEKER', odds: 16.0 },
        ],
      },
    ],
  };

  /**
   * Fetches the active meeting with all races and runners.
   */
  getMeeting(): Observable<Meeting> {
    return of(this.mockMeeting);
  }
}

