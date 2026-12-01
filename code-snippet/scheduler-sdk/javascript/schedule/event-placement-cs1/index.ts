import { Schedule, TimelineViews, TimelineMonth, Month } from '@syncfusion/ej2-schedule';
import { scheduleData } from './datasource.ts';

Schedule.Inject(TimelineViews, TimelineMonth, Month);

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    currentView: 'TimelineMonth',
    views: ['TimelineWeek', 'TimelineMonth', 'Month'],
    eventSettings: { dataSource: scheduleData, placement: 'Exact', enableTooltip: true }
});
scheduleObj.appendTo('#Schedule');
