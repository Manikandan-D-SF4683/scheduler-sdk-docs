import { Schedule, TimelineViews, FixedRows, ResourceDetails } from '@syncfusion/ej2-schedule';
import { createElement } from '@syncfusion/ej2-base';
import { scheduleData, resourceData } from './datasource.ts';

Schedule.Inject(TimelineViews, FixedRows);

function resourceHeaderTemplate(data: ResourceDetails): HTMLElement {
    let wrap = createElement('div');
    wrap.appendChild(createElement('span', { innerHTML: data.resourceData.Text as string }));
    let button = createElement('button', {
        className: 'pin-button',
        innerHTML: data.isFixed ? 'Unpin' : 'Pin',
        attrs: { type: 'button' }
    });
    button.onclick = function () {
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
    selectedDate: new Date(),
    currentView: 'TimelineWeek',
    views: ['TimelineDay', 'TimelineWeek'],
    group: {
        resources: ['Members'],
        fixedRows: { enable: true }
    },
    resources: [{
        field: 'ResourceId', title: 'Member', name: 'Members', allowMultiple: false,
        dataSource: resourceData, textField: 'Text', idField: 'Id', colorField: 'Color', fixedField: 'Fixed'
    }],
    resourceHeaderTemplate: resourceHeaderTemplate,
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
