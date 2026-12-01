export let buildings: Object[] = [
    { Text: 'North', Id: 1, Color: '#cb6bb2', Fixed: true },
    { Text: 'South', Id: 2, Color: '#56ca85', Fixed: false },
    { Text: 'East', Id: 3, Color: '#1aaa55', Fixed: false }
];

export let rooms: Object[] = [
    { Text: 'North 1', Id: 11, BuildingId: 1, Color: '#cb6bb2' },
    { Text: 'North 2', Id: 12, BuildingId: 1, Color: '#cb6bb2' },
    { Text: 'South 1', Id: 21, BuildingId: 2, Color: '#56ca85' },
    { Text: 'South 2', Id: 22, BuildingId: 2, Color: '#56ca85', Fixed: true },
    { Text: 'East 1', Id: 31, BuildingId: 3, Color: '#1aaa55' },
    { Text: 'East 2', Id: 32, BuildingId: 3, Color: '#1aaa55' }
];

export let scheduleData: Object[] = [
    { Id: 1, Subject: 'Planning', RoomId: 11, StartTime: new Date(2018, 3, 2, 9, 0), EndTime: new Date(2018, 3, 2, 11, 0) },
    { Id: 2, Subject: 'Review', RoomId: 22, StartTime: new Date(2018, 3, 2, 13, 0), EndTime: new Date(2018, 3, 2, 15, 0) },
    { Id: 3, Subject: 'Training', RoomId: 31, StartTime: new Date(2018, 3, 3, 10, 0), EndTime: new Date(2018, 3, 3, 12, 0) },
    { Id: 4, Subject: 'Demo', RoomId: 12, StartTime: new Date(2018, 3, 4, 11, 0), EndTime: new Date(2018, 3, 4, 12, 30) }
];
