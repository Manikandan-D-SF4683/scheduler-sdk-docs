import { Schedule, TimelineViews, TimelineMonth } from '@syncfusion/ej2-schedule';
import { scheduleData } from './datasource.ts';

Schedule.Inject(TimelineViews, TimelineMonth);

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    zoomLevels: [
        { key: 'month-40', option: 'TimelineMonth', cellWidth: 40 },
        { key: 'month-80', option: 'TimelineMonth', cellWidth: 80 },
        { key: 'month-120', option: 'TimelineMonth', cellWidth: 120 },
        { key: 'week-40', option: 'TimelineWeek', cellWidth: 40 },
        { key: 'week-80', option: 'TimelineWeek', cellWidth: 80 },
        { key: 'week-120', option: 'TimelineWeek', cellWidth: 120 },
        { key: 'day-40', option: 'TimelineDay', cellWidth: 40 },
        { key: 'day-80', option: 'TimelineDay', cellWidth: 80 },
        { key: 'day-120', option: 'TimelineDay', cellWidth: 120 }
    ],
    zoomLevel: 'month-40',
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
