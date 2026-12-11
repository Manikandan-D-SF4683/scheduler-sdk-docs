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
    { Id: 6, Subject: 'Conference', StartTime: new Date(year, 0, 14, 10, 0), EndTime: new Date(year, 0, 16, 15, 0) },
    { Id: 7, Subject: 'Planning Session', StartTime: new Date(year, 0, 16, 9, 0), EndTime: new Date(year, 0, 16, 21, 0) },
    { Id: 8, Subject: 'System Upgrade', StartTime: new Date(year, 0, 19, 8, 0), EndTime: new Date(year, 0, 20, 22, 0) },
    { Id: 9, Subject: 'Department Meeting', StartTime: new Date(year, 0, 22, 9, 0), EndTime: new Date(year, 0, 24, 9, 0) },
    { Id: 10, Subject: 'Product Demo', StartTime: new Date(year, 0, 25, 8, 0), EndTime: new Date(year, 0, 25, 20, 0) },
    { Id: 11, Subject: 'Quarterly Review', StartTime: new Date(year, 0, 27, 8, 0), EndTime: new Date(year, 0, 28, 22, 0) },
    { Id: 12, Subject: 'Project Deadline', StartTime: new Date(year, 0, 29, 12, 0), EndTime: new Date(year, 0, 31, 12, 0) }
];
