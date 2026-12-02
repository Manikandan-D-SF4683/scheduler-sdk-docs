ej.schedule.Schedule.Inject(ej.schedule.Week, ej.schedule.TimelineViews, ej.schedule.Summary);

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(),
    currentView: 'Week',
    eventSettings: { dataSource: summaryData },
    summaryRow: { enable: true },
    summaryColumn: { enable: true, cellUnit: 'Slot' },
    views: [
        { option: 'Week' },
        { option: 'TimelineWeek' }
    ],
    renderSummaryCell: function (args) {
        if (args.renderType === 'SummaryRowLabel' || args.renderType === 'SummaryColumnLabel') {
            return;
        }
        var count = args.eventData ? args.eventData.length : 0;
        args.text = args.mode === 'Initial' ? 'Loading' : count + ' events';
    }
});

scheduleObj.appendTo('#Schedule');
