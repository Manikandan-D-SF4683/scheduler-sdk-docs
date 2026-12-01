ej.schedule.Schedule.Inject(ej.schedule.Month, ej.schedule.TimelineViews, ej.schedule.TimelineMonth);

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(2018, 1, 15),
    currentView: 'TimelineWeek',
    views: [
        { option: 'TimelineWeek', eventPlacement: 'Slot' },
        { option: 'TimelineMonth', eventPlacement: 'Exact' },
        { option: 'Month' }
    ],
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
