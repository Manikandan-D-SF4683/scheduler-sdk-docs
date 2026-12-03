ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.TimelineMonth);

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    zoomLevels: [
        { key: 'month', option: 'TimelineMonth', displayName: 'Month', cellWidth: 40 },
        { key: 'week', option: 'TimelineWeek', displayName: 'Week', cellWidth: 60, timeScale: { interval: 60, slotCount: 1 } },
        { key: 'day', option: 'TimelineDay', displayName: 'Day', cellWidth: 40, timeScale: { interval: 60, slotCount: 2 } }
    ],
    zoomLevel: 'month',
    eventSettings: { dataSource: scheduleData }
});
scheduleObj.appendTo('#Schedule');
