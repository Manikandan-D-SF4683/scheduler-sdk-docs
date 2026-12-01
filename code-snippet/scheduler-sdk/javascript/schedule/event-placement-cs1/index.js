ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.TimelineMonth, ej.schedule.Month);

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    currentView: 'TimelineMonth',
    views: ['TimelineWeek', 'TimelineMonth', 'Month'],
    eventSettings: { dataSource: scheduleData, placement: 'Exact', enableTooltip: true }
});
scheduleObj.appendTo('#Schedule');
