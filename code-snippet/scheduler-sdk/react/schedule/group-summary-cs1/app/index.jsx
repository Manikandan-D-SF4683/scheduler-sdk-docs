import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, ResourcesDirective, ResourceDirective, Inject, TimelineViews, Summary } from '@syncfusion/ej2-react-schedule';
import { groupSummaryData, buildings, rooms } from './datasource';

const App = () => {
  const eventSettings = { dataSource: groupSummaryData };
  const group = { resources: ['Buildings', 'Rooms'] };
  const groupSummary = {
    enable: true,
    resources: ['Buildings'],
    cellUnit: 'Hour',
    template: '<strong class="group-summary-template">${eventData.length} events</strong>'
  };
  const summaryRow = { enable: true, cellUnit: 'Date' };
  const summaryColumn = { enable: true };
  const renderSummaryCell = (args) => {
    if (args.renderType === 'SummaryRow' ||
      args.renderType === 'SummaryColumn' ||
      args.renderType === 'SummaryTotal') {
      const count = args.eventData ? args.eventData.length : 0;
      args.text = `${count} events`;
    }
  };

  return (<ScheduleComponent width='100%' height='600px' selectedDate={new Date()} currentView='TimelineWeek' group={group} eventSettings={eventSettings} groupSummary={groupSummary} summaryRow={summaryRow} summaryColumn={summaryColumn} renderSummaryCell={renderSummaryCell}>
    <ResourcesDirective>
      <ResourceDirective field='BuildingId' title='Building' name='Buildings' dataSource={buildings} textField='text' idField='id'>
      </ResourceDirective>
      <ResourceDirective field='RoomId' title='Room' name='Rooms' dataSource={rooms} textField='text' idField='id' groupIDField='buildingId'>
      </ResourceDirective>
    </ResourcesDirective>
    <ViewsDirective>
      <ViewDirective option='TimelineWeek' />
    </ViewsDirective>
    <Inject services={[TimelineViews, Summary]} />
  </ScheduleComponent>);
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);
