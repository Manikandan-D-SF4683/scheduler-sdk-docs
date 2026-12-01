ej.schedule.Schedule.Inject(ej.schedule.Month, ej.schedule.TimelineViews, ej.schedule.TimelineMonth);

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(2018, 1, 15),
    currentView: 'TimelineWeek',
    views: ['TimelineWeek', 'TimelineMonth', 'Month'],
    eventSettings: { dataSource: scheduleData, placement: 'Slot' }
});
scheduleObj.appendTo('#Schedule');
