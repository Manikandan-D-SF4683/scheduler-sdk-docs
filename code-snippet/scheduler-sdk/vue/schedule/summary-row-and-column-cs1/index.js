
    import Vue from 'vue';
    import { summaryData } from './datasource.js';
    import { SchedulePlugin, Week, TimelineViews, Summary } from '@syncfusion/ej2-vue-schedule';

    Vue.use(SchedulePlugin);

new Vue({
	el: '#app',
	template: `
    <div id='app'>
        <div id='container'>
            <ejs-schedule id='Schedule' width='100%' height='550px' :selectedDate='selectedDate'
                :currentView='currentView' :eventSettings='eventSettings' :summaryRow='summaryRow'
                :summaryColumn='summaryColumn' :renderSummaryCell='onRenderSummaryCell'>
                <e-views>
                    <e-view option='Week'></e-view>
                    <e-view option='TimelineWeek'></e-view>
                </e-views>
            </ejs-schedule>
        </div>
    </div>
`,

        data () {
            return {
                selectedDate: new Date(),
                currentView: 'Week',
                eventSettings: { dataSource: summaryData },
                summaryRow: { enable: true },
                summaryColumn: { enable: true, cellUnit: 'Slot' }
            }
        },
        methods: {
            onRenderSummaryCell(args) {
                if (args.renderType === 'SummaryRowLabel' || args.renderType === 'SummaryColumnLabel') {
                    return;
                }
                const count = args.eventData ? args.eventData.length : 0;
                args.text = args.mode === 'Initial' ? 'Loading' : `${count} events`;
            }
        },
        provide: {
            schedule: [Week, TimelineViews, Summary]
        }

});