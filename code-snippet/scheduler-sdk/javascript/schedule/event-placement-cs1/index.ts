import { Schedule, Month, TimelineViews, TimelineMonth } from '@syncfusion/ej2-schedule';
import { scheduleData } from './datasource.ts';

Schedule.Inject(Month, TimelineViews, TimelineMonth);

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(2018, 1, 15),
    currentView: 'TimelineWeek',
    views: [
        { option: 'TimelineWeek', displayName: 'Timeline Week' },
        { option: 'TimelineMonth', displayName: 'Timeline Month' },
        { option: 'Month' }
    ],
    eventSettings: { dataSource: scheduleData, placement: 'Exact' }
});
scheduleObj.appendTo('#Schedule');

[].slice.call(document.querySelectorAll('input[name="placement"]')).forEach((radio: HTMLInputElement) => {
    radio.addEventListener('change', (args: Event) => {
        scheduleObj.eventSettings.placement = (args.target as HTMLInputElement).value;
        scheduleObj.dataBind();
    });
});
