/**
 * Schedule datasource spec
 */
export let buildings: Object[] = [
    { Text: 'North', Id: 1, Color: '#cb6bb2', Fixed: true },
    { Text: 'South', Id: 2, Color: '#56ca85', Fixed: false },
    { Text: 'East', Id: 3, Color: '#1aaa55', Fixed: false }
];

export let rooms: Object[] = [
    { Text: 'North 1', Id: 11, BuildingId: 1, Color: '#cb6bb2' },
    { Text: 'North 2', Id: 12, BuildingId: 1, Color: '#cb6bb2' },
    { Text: 'South 1', Id: 21, BuildingId: 2, Color: '#56ca85' },
    { Text: 'South 2', Id: 22, BuildingId: 2, Color: '#56ca85' },
    { Text: 'East 1', Id: 31, BuildingId: 3, Color: '#1aaa55' },
    { Text: 'East 2', Id: 32, BuildingId: 3, Color: '#1aaa55' }
];

const year = new Date().getFullYear();

export let scheduleData: Object[] = [
    { Id: 1, Subject: 'Planning', RoomId: 11, StartTime: new Date(year, 0, 2, 9, 0), EndTime: new Date(year, 0, 2, 11, 0) },
    { Id: 2, Subject: 'Review', RoomId: 22, StartTime: new Date(year, 0, 5, 13, 0), EndTime: new Date(year, 0, 5, 15, 0) },
    { Id: 3, Subject: 'Training', RoomId: 31, StartTime: new Date(year, 0, 7, 10, 0), EndTime: new Date(year, 0, 7, 12, 0) },
    { Id: 4, Subject: 'Demo', RoomId: 12, StartTime: new Date(year, 0, 7, 11, 0), EndTime: new Date(year, 0, 7, 12, 30) },
    { Id: 5, Subject: 'Standup', RoomId: 21, StartTime: new Date(year, 0, 7, 9, 0), EndTime: new Date(year, 0, 7, 9, 30) },
    { Id: 6, Subject: 'Workshop', RoomId: 32, StartTime: new Date(year, 0, 8, 14, 0), EndTime: new Date(year, 0, 8, 16, 0) },
    { Id: 7, Subject: 'Audit', RoomId: 22, StartTime: new Date(year, 0, 12, 10, 0), EndTime: new Date(year, 0, 12, 11, 30) }
];
