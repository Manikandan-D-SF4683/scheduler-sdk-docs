import { Component } from '@angular/core';
import { ScheduleModule, WeekService, TimelineViewsService, SummaryService, EventSettingsModel, SummaryRowModel, SummaryColumnModel, RenderSummaryCellEventArgs } from '@syncfusion/ej2-angular-schedule';
import { summaryData } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [WeekService, TimelineViewsService, SummaryService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <ejs-schedule width="100%" height="550px" [selectedDate]="selectedDate" [currentView]="currentView"
      [eventSettings]="eventSettings" [summaryRow]="summaryRow" [summaryColumn]="summaryColumn"
      (renderSummaryCell)="onRenderSummaryCell($event)">
      <e-views>
        <e-view option="Week"></e-view>
        <e-view option="TimelineWeek"></e-view>
      </e-views>
    </ejs-schedule>`
})
export class AppComponent {
    public selectedDate: Date = new Date();
    public currentView: string = 'Week';
    public eventSettings: EventSettingsModel = { dataSource: summaryData };
    public summaryRow: SummaryRowModel = { enable: true };
    public summaryColumn: SummaryColumnModel = { enable: true, cellUnit: 'Slot' };

    public onRenderSummaryCell(args: RenderSummaryCellEventArgs): void {
        if (args.renderType === 'SummaryRowLabel' || args.renderType === 'SummaryColumnLabel') {
            return;
        }
        const count: number = args.eventData ? args.eventData.length : 0;
        args.text = args.mode === 'Initial' ? 'Loading' : `${count} events`;
    }
}
