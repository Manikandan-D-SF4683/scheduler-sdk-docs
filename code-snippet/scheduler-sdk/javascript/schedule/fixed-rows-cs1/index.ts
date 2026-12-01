import { Schedule, TimelineViews, TimelineMonth, FixedRows } from '@syncfusion/ej2-schedule';
import { scheduleData, buildings, rooms } from './datasource.ts';

Schedule.Inject(TimelineViews, TimelineMonth, FixedRows);

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    currentView: 'TimelineDay',
    views: ['TimelineDay', 'TimelineMonth'],
    group: {
        resources: ['Buildings', 'Rooms'],
        fixedRows: { enable: true }
    },
    resources: [
        {
            field: 'BuildingId', title: 'Building', name: 'Buildings',
            dataSource: buildings, textField: 'Text', idField: 'Id', colorField: 'Color', fixedField: 'Fixed'
        }, {
            field: 'RoomId', title: 'Room', name: 'Rooms',
            dataSource: rooms, textField: 'Text', idField: 'Id', groupIDField: 'BuildingId', colorField: 'Color'
        }
    ],
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
