import { Schedule, TimelineViews, TimelineMonth, FixedRows, ResourceDetails } from '@syncfusion/ej2-schedule';
import { scheduleData, buildings, rooms } from './datasource.ts';

Schedule.Inject(TimelineViews, TimelineMonth, FixedRows);

let group: Record<string, any> = {
    resources: ['Buildings', 'Rooms'],
    fixedRows: {
        enable: true,
        showSeparator: true,
        separatorTemplate: '<div class="separator-text">Pinned rooms</div>'
    }
};

function resourceHeaderTemplate(data: ResourceDetails): HTMLElement {
    let wrap: HTMLElement = document.createElement('div');
    let name: HTMLElement = document.createElement('span');
    name.textContent = data.resourceData.Text;
    wrap.appendChild(name);
    let button: HTMLButtonElement = document.createElement('button');
    button.className = 'pin-button';
    button.type = 'button';
    button.textContent = data.isFixed ? 'Unpin' : 'Pin';
    button.disabled = data.isFixed ? !data.canUnpin : !data.canPin;
    button.onclick = () => {
        if (data.isFixed) {
            data.unpin();
        } else {
            data.pin();
        }
    };
    wrap.appendChild(button);
    return wrap;
}

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    currentView: 'TimelineDay',
    views: [
        { option: 'TimelineDay', group: group, resourceHeaderTemplate: resourceHeaderTemplate },
        { option: 'TimelineMonth', group: group, resourceHeaderTemplate: resourceHeaderTemplate }
    ],
    resources: [
        {
            field: 'BuildingId', title: 'Building', name: 'Buildings',
            dataSource: buildings, textField: 'Text', idField: 'Id', colorField: 'Color', fixedField: 'Fixed'
        }, {
            field: 'RoomId', title: 'Room', name: 'Rooms',
            dataSource: rooms, textField: 'Text', idField: 'Id', groupIDField: 'BuildingId', colorField: 'Color', fixedField: 'Fixed'
        }
    ],
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
