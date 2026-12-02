import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, ResourcesDirective, ResourceDirective, Inject, Week, TimelineViews, EventSettingsModel, GroupModel, EventSpacingModel } from '@syncfusion/ej2-react-schedule';
import { spacingData, ownerData } from './datasource';

const App = () => {
  const eventSettings: EventSettingsModel = { dataSource: spacingData };
  const group: GroupModel = { resources: ['Owners'] };
  const eventSpacing: EventSpacingModel = { gap: 4, leadingSpace: 10, trailingSpace: 20 };

  return (<ScheduleComponent width='100%' height='550px' selectedDate={new Date()} currentView='Week' rowAutoHeight={true} group={group} eventSettings={eventSettings} eventSpacing={eventSpacing}>
    <ResourcesDirective>
      <ResourceDirective field='OwnerId' title='Owner' name='Owners' dataSource={ownerData} textField='Text' idField='Id' colorField='Color'>
      </ResourceDirective>
    </ResourcesDirective>
    <ViewsDirective>
      <ViewDirective option='Week' />
      <ViewDirective option='TimelineWeek' />
    </ViewsDirective>
    <Inject services={[Week, TimelineViews]} />
  </ScheduleComponent>);
};

const root = ReactDOM.createRoot(document.getElementById('schedule'));
root.render(<App />);
