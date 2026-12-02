import { Component } from '@angular/core';
import { ScheduleModule, TimelineViewsService, SummaryService, EventSettingsModel, GroupModel, GroupSummaryModel, SummaryRowModel, SummaryColumnModel, RenderSummaryCellEventArgs } from '@syncfusion/ej2-angular-schedule';
import { groupSummaryData, buildings, rooms } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [TimelineViewsService, SummaryService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <ejs-schedule width="100%" height="600px" [selectedDate]="selectedDate" [currentView]="currentView"
      [views]="views" [group]="group" [eventSettings]="eventSettings" [groupSummary]="groupSummary"
      [summaryRow]="summaryRow" [summaryColumn]="summaryColumn"
      (renderSummaryCell)="onRenderSummaryCell($event)">
      <e-resources>
        <e-resource field="BuildingId" title="Building" name="Buildings" [dataSource]="buildings"
          textField="text" idField="id">
        </e-resource>
        <e-resource field="RoomId" title="Room" name="Rooms" [dataSource]="rooms"
          textField="text" idField="id" groupIDField="buildingId">
        </e-resource>
      </e-resources>
    </ejs-schedule>`
})
export class AppComponent {
    public selectedDate: Date = new Date();
    public currentView: string = 'TimelineWeek';
    public views: string[] = ['TimelineWeek'];
    public buildings: Object[] = buildings;
    public rooms: Object[] = rooms;
    public group: GroupModel = { resources: ['Buildings', 'Rooms'] };
    public eventSettings: EventSettingsModel = { dataSource: groupSummaryData };
    public groupSummary: GroupSummaryModel = {
        enable: true,
        resources: ['Buildings'],
        cellUnit: 'Hour',
        template: '<strong class="group-summary-template">${eventData.length} events</strong>'
    };
    public summaryRow: SummaryRowModel = { enable: true, cellUnit: 'Date' };
    public summaryColumn: SummaryColumnModel = { enable: true };

    public onRenderSummaryCell(args: RenderSummaryCellEventArgs): void {
        if (args.renderType === 'SummaryRow' ||
            args.renderType === 'SummaryColumn' ||
            args.renderType === 'SummaryTotal') {
            const count: number = args.eventData ? args.eventData.length : 0;
            args.text = `${count} events`;
        }
    }
}
