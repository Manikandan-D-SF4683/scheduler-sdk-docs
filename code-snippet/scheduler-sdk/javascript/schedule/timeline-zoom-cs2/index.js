ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.TimelineMonth);

var zoomLevels = [
    { key: 'month', option: 'TimelineMonth', displayName: 'Month', cellWidth: 40 },
    { key: 'week', option: 'TimelineWeek', displayName: 'Week', cellWidth: 60, timeScale: { interval: 60, slotCount: 1 } },
    { key: 'day', option: 'TimelineDay', displayName: 'Day', cellWidth: 40, timeScale: { interval: 60, slotCount: 2 } }
];

var scheduleObj = new ej.schedule.Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    zoomLevels: zoomLevels,
    eventSettings: { dataSource: scheduleData },
    actionComplete: function (args) {
        if (args.requestType === 'zoomChange') {
            updateZoomIndicator();
        }
    }
});
scheduleObj.appendTo('#Schedule');

var zoomSlider = document.getElementById('zoom-slider');
var zoomLabel = document.getElementById('zoom-label');

function applyZoomLevel(index) {
    var preset = zoomLevels[index];
    if (!preset || scheduleObj.zoomLevel === preset.key) {
        return;
    }
    scheduleObj.zoomLevel = preset.key;
    scheduleObj.dataBind();
}

function updateZoomIndicator() {
    var currentIndex = zoomLevels.findIndex(function (preset) {
        return preset.key === scheduleObj.zoomLevel;
    });
    if (currentIndex < 0) {
        return;
    }
    zoomSlider.value = currentIndex.toString();
    zoomLabel.textContent = zoomLevels[currentIndex].displayName + ' (' + (currentIndex + 1) + ' of ' + zoomLevels.length + ')';
}

zoomSlider.min = '0';
zoomSlider.max = (zoomLevels.length - 1).toString();
zoomSlider.step = '1';
zoomSlider.addEventListener('input', function (event) {
    applyZoomLevel(Number(event.target.value));
});
updateZoomIndicator();
