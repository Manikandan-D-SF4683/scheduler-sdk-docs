
    import Vue from 'vue';
    import { spacingData, ownerData } from './datasource.js';
    import { SchedulePlugin, Week, TimelineViews } from '@syncfusion/ej2-vue-schedule';

    Vue.use(SchedulePlugin);

new Vue({
	el: '#app',
	template: `
    <div id='app'>
        <div id='container'>
            <ejs-schedule id='Schedule' width='100%' height='550px' :selectedDate='selectedDate'
                :currentView='currentView' :rowAutoHeight='rowAutoHeight' :group='group'
                :eventSettings='eventSettings' :eventSpacing='eventSpacing'>
                <e-views>
                    <e-view option='Week'></e-view>
                    <e-view option='TimelineWeek'></e-view>
                </e-views>
                <e-resources>
                    <e-resource field='OwnerId' title='Owner' name='Owners' :dataSource='ownerDataSource'
                        textField='Text' idField='Id' colorField='Color'>
                    </e-resource>
                </e-resources>
            </ejs-schedule>
        </div>
    </div>
`,

        data () {
            return {
                selectedDate: new Date(),
                currentView: 'Week',
                rowAutoHeight: true,
                group: { resources: ['Owners'] },
                ownerDataSource: ownerData,
                eventSettings: { dataSource: spacingData },
                eventSpacing: {
                    gap: 4,
                    leadingSpace: 10,
                    trailingSpace: 20
                }
            }
        },
        provide: {
            schedule: [Week, TimelineViews]
        }

});