/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {
        // Phase 1: Tamam meetings ko unke start time ke mutabiq sort karein
        intervals.sort((a, b) => a.start - b.start);

        // Phase 2: Har meeting ka start time pichli meeting ke end time se compare karein
        for (let i = 1; i < intervals.length; i++) {
            const prevMeeting = intervals[i - 1];
            const currMeeting = intervals[i];

            // Agar agli meeting pichli ke khatam hone se pehle shuru ho jaye to conflict hai
            if (currMeeting.start < prevMeeting.end) {
                return false;
            }
        }

        // Phase 3: Koi conflict nahi mila, sab meetings attend ho sakti hain
        return true;
    }
}
