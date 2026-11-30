var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(2018, 1, 15),
    currentView: 'TimelineWeek',
    views: [
        { option: 'TimelineWeek', displayName: 'Timeline Week' },
        { option: 'TimelineMonth', displayName: 'Timeline Month' },
        { option: 'Month' }
    ],
    eventSettings: { dataSource: scheduleData, placement: 'Exact' }
});
scheduleObj.appendTo('#Schedule');

[].slice.call(document.querySelectorAll('input[name="placement"]')).forEach(function (radio) {
    radio.addEventListener('change', function (args) {
        scheduleObj.eventSettings.placement = args.target.value;
        scheduleObj.dataBind();
    });
});
