import { Component } from '@angular/core';
import { ScheduleModule, WeekService, TimelineViewsService, EventSettingsModel, GroupModel, EventSpacingModel } from '@syncfusion/ej2-angular-schedule';
import { spacingData, ownerData } from './datasource';

@Component({
    imports: [ScheduleModule],
    providers: [WeekService, TimelineViewsService],
    standalone: true,
    selector: 'app-root',
    // specifies the template string for the Schedule component
    template: `
    <ejs-schedule width="100%" height="550px" [selectedDate]="selectedDate" [currentView]="currentView"
      [views]="views" [rowAutoHeight]="rowAutoHeight" [group]="group" [eventSettings]="eventSettings"
      [eventSpacing]="eventSpacing">
      <e-resources>
        <e-resource field="OwnerId" title="Owner" name="Owners" [dataSource]="ownerDataSource"
          textField="Text" idField="Id" colorField="Color">
        </e-resource>
      </e-resources>
    </ejs-schedule>`
})
export class AppComponent {
    public selectedDate: Date = new Date();
    public currentView: string = 'Week';
    public views: string[] = ['Week', 'TimelineWeek'];
    public rowAutoHeight: boolean = true;
    public group: GroupModel = { resources: ['Owners'] };
    public ownerDataSource: Object[] = ownerData;
    public eventSettings: EventSettingsModel = { dataSource: spacingData };
    public eventSpacing: EventSpacingModel = {
        gap: 4,
        leadingSpace: 10,
        trailingSpace: 20
    };
}
