import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Inject, Week, TimelineViews, Summary } from '@syncfusion/ej2-react-schedule';
import { summaryData } from './datasource';

const App = () => {
  const eventSettings = { dataSource: summaryData };
  const summaryRow = { enable: true };
  const summaryColumn = { enable: true, cellUnit: 'Slot' };
  const renderSummaryCell = (args) => {
    if (args.renderType === 'SummaryRowLabel' || args.renderType === 'SummaryColumnLabel') {
      return;
    }
    const count = args.eventData ? args.eventData.length : 0;
    args.text = args.mode === 'Initial' ? 'Loading' : `${count} events`;
  };

  return (<ScheduleComponent width='100%' height='550px' selectedDate={new Date()} currentView='Week' eventSettings={eventSettings} summaryRow={summaryRow} summaryColumn={summaryColumn} renderSummaryCell={renderSummaryCell}>
    <ViewsDirective>
      <ViewDirective option='Week' />
      <ViewDirective option='TimelineWeek' />
    </ViewsDirective>
    <Inject services={[Week, TimelineViews, Summary]} />
  </ScheduleComponent>);
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);
