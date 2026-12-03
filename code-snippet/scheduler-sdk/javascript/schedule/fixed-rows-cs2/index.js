ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.FixedRows);

function resourceHeaderTemplate(data) {
    var wrap = ej.base.createElement('div');
    wrap.appendChild(ej.base.createElement('span', { innerHTML: data.resourceData.Text }));
    var button = ej.base.createElement('button', {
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

var scheduleObj = new ej.schedule.Schedule({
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
