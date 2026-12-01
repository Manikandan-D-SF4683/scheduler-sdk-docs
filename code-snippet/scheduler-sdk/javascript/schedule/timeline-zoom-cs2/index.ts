import { Schedule, TimelineViews, TimelineMonth, ActionEventArgs } from '@syncfusion/ej2-schedule';
import { scheduleData } from './datasource.ts';

Schedule.Inject(TimelineViews, TimelineMonth);

let zoomLevels: Record<string, any>[] = [
    { key: 'month', option: 'TimelineMonth', displayName: 'Month', cellWidth: 40 },
    { key: 'week', option: 'TimelineWeek', displayName: 'Week', cellWidth: 60, timeScale: { interval: 60, slotCount: 1 } },
    { key: 'day', option: 'TimelineDay', displayName: 'Day', cellWidth: 40, timeScale: { interval: 60, slotCount: 2 } }
];

let scheduleObj: Schedule = new Schedule({
    width: '100%',
    height: '550px',
    selectedDate: new Date(new Date().getFullYear(), 0, 7),
    zoomLevels: zoomLevels,
    eventSettings: { dataSource: scheduleData },
    actionComplete: (args: ActionEventArgs) => {
        if (args.requestType === 'zoomChange') {
            updateZoomIndicator();
        }
    }
});
scheduleObj.appendTo('#Schedule');

let zoomSlider: HTMLInputElement = document.getElementById('zoom-slider') as HTMLInputElement;
let zoomLabel: HTMLElement = document.getElementById('zoom-label');

function applyZoomLevel(index: number): void {
    let preset: Record<string, any> = zoomLevels[index];
    if (!preset || scheduleObj.zoomLevel === preset.key) {
        return;
    }
    scheduleObj.zoomLevel = preset.key;
    scheduleObj.dataBind();
}

function updateZoomIndicator(): void {
    let currentIndex: number = zoomLevels.findIndex((preset: Record<string, any>) => {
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
zoomSlider.addEventListener('input', (event: Event) => {
    applyZoomLevel(Number((event.target as HTMLInputElement).value));
});
updateZoomIndicator();
