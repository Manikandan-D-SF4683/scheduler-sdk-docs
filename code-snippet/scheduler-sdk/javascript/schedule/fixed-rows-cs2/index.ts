import { Schedule, TimelineViews, Resize, DragAndDrop, FixedRows, ResourceDetails } from '@syncfusion/ej2-schedule';
import { createElement } from '@syncfusion/ej2-base';
import { members, weekStart, scheduleData } from './datasource.ts';

Schedule.Inject(TimelineViews, Resize, DragAndDrop, FixedRows);

function resourceHeaderTemplate(data: ResourceDetails): HTMLElement[] {
    let member: Record<string, any> = data.resourceData;
    let isFixed: boolean = !!data.isFixed;
    let wrapper: HTMLElement = createElement('div', { className: 'member-header' });

    let star: HTMLElement = createElement('span', {
        className: 'member-fav' + (isFixed ? ' pinned' : ''),
        innerHTML: isFixed ? '\u2605' : '\u2606',
        attrs: { 'title': isFixed ? 'Click to unpin' : 'Click to pin', 'role': 'button', 'tabindex': '0' }
    });
    let togglePin = function (e: Event): void {
        e.stopPropagation();
        e.preventDefault();
        if (isFixed && data.unpin) {
            data.unpin();
        } else if (!isFixed && data.pin) {
            data.pin();
        }
    };
    star.onclick = togglePin;
    star.onkeydown = function (e: KeyboardEvent) {
        if (e.keyCode === 13 || e.keyCode === 32) {
            togglePin(e);
        }
    };
    wrapper.appendChild(star);

    wrapper.appendChild(createElement('div', {
        className: 'member-avatar',
        styles: 'background:' + member.color,
        innerHTML: member.text.charAt(0)
    }));

    let info: HTMLElement = createElement('div', { className: 'member-info' });
    info.appendChild(createElement('span', { className: 'member-name', innerHTML: member.text }));
    info.appendChild(createElement('span', { className: 'member-designation', innerHTML: member.designation }));
    wrapper.appendChild(info);

    return [wrapper];
}

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '650px',
    selectedDate: new Date(weekStart),
    currentView: 'TimelineWeek',
    rowAutoHeight: true,
    allowDragAndDrop: true,
    allowResizing: true,
    group: {
        resources: ['Members'],
        fixedRows: { enable: true, showSeparator: true }
    },
    views: ['TimelineDay', 'TimelineWeek'],
    resourceHeaderTemplate: resourceHeaderTemplate,
    resources: [{
        field: 'MemberId',
        title: 'Team Member',
        name: 'Members',
        allowMultiple: false,
        dataSource: members,
        textField: 'text',
        idField: 'id',
        colorField: 'color',
        fixedField: 'fixed'
    }],
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
