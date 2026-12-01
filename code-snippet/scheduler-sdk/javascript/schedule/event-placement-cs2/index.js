ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.TimelineMonth, ej.schedule.Month);

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    currentView: 'TimelineMonth',
    views: [
        { option: 'TimelineWeek', eventPlacement: 'Slot' },
        { option: 'TimelineMonth', eventPlacement: 'Exact' },
        { option: 'Month' }
    ],
    eventSettings: { dataSource: scheduleData, enableTooltip: true }
});
scheduleObj.appendTo('#Schedule');
