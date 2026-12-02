ej.schedule.Schedule.Inject(ej.schedule.Week, ej.schedule.TimelineViews);

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(),
    currentView: 'Week',
    views: ['Week', 'TimelineWeek'],
    rowAutoHeight: true,
    group: { resources: ['Owners'] },
    resources: [{
        field: 'OwnerId',
        title: 'Owner',
        name: 'Owners',
        dataSource: ownerData,
        textField: 'Text',
        idField: 'Id',
        colorField: 'Color'
    }],
    eventSettings: { dataSource: spacingData },
    eventSpacing: {
        gap: 4,
        leadingSpace: 10,
        trailingSpace: 20
    }
});

scheduleObj.appendTo('#Schedule');
