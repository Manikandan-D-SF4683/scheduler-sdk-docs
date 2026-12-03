ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.TimelineMonth, ej.schedule.FixedRows);

var group = {
    resources: ['Buildings', 'Rooms'],
    fixedRows: {
        enable: true,
        showSeparator: true,
        separatorTemplate: '<div class="separator-text">Pinned rooms</div>'
    }
};

function resourceHeaderTemplate(data) {
    var wrap = document.createElement('div');
    var name = document.createElement('span');
    name.textContent = data.resourceData.Text;
    wrap.appendChild(name);
    var button = document.createElement('button');
    button.className = 'pin-button';
    button.type = 'button';
    button.textContent = data.isFixed ? 'Unpin' : 'Pin';
    button.disabled = data.isFixed ? !data.canUnpin : !data.canPin;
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

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(2018, 3, 1),
    currentView: 'TimelineDay',
    views: [
        { option: 'TimelineDay', group: group, resourceHeaderTemplate: resourceHeaderTemplate },
        { option: 'TimelineMonth', group: group, resourceHeaderTemplate: resourceHeaderTemplate }
    ],
    resources: [
        {
            field: 'BuildingId', title: 'Building', name: 'Buildings', allowMultiple: false,
            dataSource: buildings, textField: 'Text', idField: 'Id', colorField: 'Color', fixedField: 'Fixed'
        }, {
            field: 'RoomId', title: 'Room', name: 'Rooms', allowMultiple: false,
            dataSource: rooms, textField: 'Text', idField: 'Id', groupIDField: 'BuildingId', colorField: 'Color', fixedField: 'Fixed'
        }
    ],
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
