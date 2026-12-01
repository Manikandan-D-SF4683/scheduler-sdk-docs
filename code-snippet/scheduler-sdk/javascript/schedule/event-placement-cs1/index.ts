import { Schedule, Month, TimelineViews, TimelineMonth } from '@syncfusion/ej2-schedule';
import { scheduleData } from './datasource.ts';

Schedule.Inject(Month, TimelineViews, TimelineMonth);

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(2018, 1, 15),
    currentView: 'TimelineWeek',
    views: ['TimelineWeek', 'TimelineMonth', 'Month'],
    eventSettings: { dataSource: scheduleData, placement: 'Slot' }
});
scheduleObj.appendTo('#Schedule');
