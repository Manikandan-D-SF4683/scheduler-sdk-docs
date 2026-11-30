import { Schedule, Week, TimelineViews, Summary } from '@syncfusion/ej2-schedule';
import { summaryData } from './datasource.ts';

Schedule.Inject(Week, TimelineViews, Summary);

const scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(),
    currentView: 'Week',
    eventSettings: { dataSource: summaryData },
    views: [
        { option: 'Week' },
        { option: 'TimelineWeek' }
    ],
    summaryRow: {
        enable: true,
        template: '<div class="summary-cell">${eventData.length} events</div>',
        labelTemplate: '<div class="summary-label">Summary row</div>',
        totalTemplate: '<div class="summary-total">Total: ${eventData.length} events</div>'
    },
    summaryColumn: {
        enable: true,
        cellUnit: 'Slot',
        template: '<div class="summary-cell">${eventData.length} events</div>',
        labelTemplate: '<div class="summary-label">Summary column</div>'
    }
});

scheduleObj.appendTo('#Schedule');
