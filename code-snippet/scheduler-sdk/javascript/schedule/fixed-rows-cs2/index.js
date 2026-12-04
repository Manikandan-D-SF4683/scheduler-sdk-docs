ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.Resize, ej.schedule.DragAndDrop, ej.schedule.FixedRows);

function resourceHeaderTemplate(data) {
    var member = data.resourceData;
    var isFixed = !!data.isFixed;
    var wrapper = ej.base.createElement('div', { className: 'member-header' });

    var star = ej.base.createElement('span', {
        className: 'member-fav' + (isFixed ? ' pinned' : ''),
        innerHTML: isFixed ? '\u2605' : '\u2606',
        attrs: { 'title': isFixed ? 'Click to unpin' : 'Click to pin', 'role': 'button', 'tabindex': '0' }
    });
    var togglePin = function (e) {
        e.stopPropagation();
        e.preventDefault();
        if (isFixed && data.unpin) {
            data.unpin();
        } else if (!isFixed && data.pin) {
            data.pin();
        }
    };
    star.onclick = togglePin;
    star.onkeydown = function (e) {
        if (e.keyCode === 13 || e.keyCode === 32) {
            togglePin(e);
        }
    };
    wrapper.appendChild(star);

    wrapper.appendChild(ej.base.createElement('div', {
        className: 'member-avatar',
        styles: 'background:' + member.color,
        innerHTML: member.text.charAt(0)
    }));

    var info = ej.base.createElement('div', { className: 'member-info' });
    info.appendChild(ej.base.createElement('span', { className: 'member-name', innerHTML: member.text }));
    info.appendChild(ej.base.createElement('span', { className: 'member-designation', innerHTML: member.designation }));
    wrapper.appendChild(info);

    return [wrapper];
}

var scheduleObj = new ej.schedule.Schedule({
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
