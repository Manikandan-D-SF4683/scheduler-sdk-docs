/**
 * Schedule datasource spec
 */
const year = new Date().getFullYear();

export let scheduleData: Object[] = [
    { Id: 1, Subject: 'Maintenance Window', StartTime: new Date(year, 0, 2, 8, 0), EndTime: new Date(year, 0, 2, 12, 0) },
    { Id: 2, Subject: 'Training Day', StartTime: new Date(year, 0, 5, 9, 0), EndTime: new Date(year, 0, 5, 17, 0) },
    { Id: 3, Subject: 'Overnight Deployment', StartTime: new Date(year, 0, 7, 18, 0), EndTime: new Date(year, 0, 8, 6, 0) },
    { Id: 4, Subject: 'Company Holiday', StartTime: new Date(year, 0, 9, 0, 0), EndTime: new Date(year, 0, 10, 0, 0), IsAllDay: true },
    { Id: 5, Subject: 'Data Migration', StartTime: new Date(year, 0, 12, 6, 0), EndTime: new Date(year, 0, 13, 12, 0) },
    { Id: 6, Subject: 'Conference', StartTime: new Date(year, 0, 14, 10, 0), EndTime: new Date(year, 0, 16, 15, 0) }
];
