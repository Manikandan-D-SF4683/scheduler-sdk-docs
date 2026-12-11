import { Schedule, TimelineMonth, Month } from '@syncfusion/ej2-schedule';
import { scheduleData } from './datasource.ts';

Schedule.Inject(TimelineMonth, Month);

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    currentView: 'TimelineMonth',
    views: [
        { option: 'TimelineMonth' },
        { option: 'Month', eventPlacement: 'Slot' }
    ],
    eventSettings: { dataSource: scheduleData, placement: 'Exact', enableTooltip: true }
});
scheduleObj.appendTo('#Schedule');
