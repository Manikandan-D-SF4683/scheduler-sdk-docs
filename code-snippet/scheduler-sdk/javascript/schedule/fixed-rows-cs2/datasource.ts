export let members: Record<string, any>[] = [
    { id: 1, text: 'Amelia Watson', designation: 'Engineering Manager', color: '#ea7a57', fixed: true },
    { id: 2, text: 'Daniel Carter', designation: 'Delivery Lead', color: '#357cd2', fixed: true },
    { id: 3, text: 'Sophia Reynolds', designation: 'Product Manager', color: '#7fa900', fixed: false },
    { id: 4, text: 'Liam Foster', designation: 'Tech Lead', color: '#df5286', fixed: false },
    { id: 5, text: 'Olivia Bennett', designation: 'Senior Developer', color: '#00bdae', fixed: false },
    { id: 6, text: 'Noah Mitchell', designation: 'Senior Developer', color: '#fec200', fixed: false },
    { id: 7, text: 'Emma Collins', designation: 'Developer', color: '#5978ee', fixed: false },
    { id: 8, text: 'Ethan Brooks', designation: 'Developer', color: '#1aaa55', fixed: false },
    { id: 9, text: 'Ava Morgan', designation: 'Developer', color: '#865fcf', fixed: false },
    { id: 10, text: 'Lucy Hayes', designation: 'QA Lead', color: '#f57f17', fixed: false },
    { id: 11, text: 'Mason Clark', designation: 'QA Engineer', color: '#cb6bb2', fixed: false },
    { id: 12, text: 'Isla Turner', designation: 'UX Designer', color: '#56ca85', fixed: false },
    { id: 13, text: 'Leo Parker', designation: 'UX Designer', color: '#e91e63', fixed: false },
    { id: 14, text: 'Chloe Diaz', designation: 'Scrum Master', color: '#00bcd4', fixed: false },
    { id: 15, text: 'Henry Walsh', designation: 'DevOps Engineer', color: '#ff9800', fixed: false },
    { id: 16, text: 'Grace Simmons', designation: 'Business Analyst', color: '#9c27b0', fixed: false },
    { id: 17, text: 'Oscar Reed', designation: 'Support Engineer', color: '#3f51b5', fixed: false },
    { id: 18, text: 'Ruby Nash', designation: 'Developer', color: '#8bc34a', fixed: false },
    { id: 19, text: 'Aiden Cole', designation: 'Developer', color: '#ff5722', fixed: false },
    { id: 20, text: 'Zoe Ellis', designation: 'Intern', color: '#795548', fixed: false }
];

/* Monday of the current week, so the sample always shows current data. */
let today: Date = new Date();
let weekStart: Date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));

let primaryBlocks: Record<string, any>[] = [
    { subject: 'Sprint Planning', roles: ['Engineering Manager', 'Delivery Lead', 'Product Manager', 'Tech Lead', 'Scrum Master'] },
    { subject: 'Architecture Review', roles: ['Engineering Manager', 'Tech Lead', 'Senior Developer'] },
    { subject: 'Feature Development', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
    { subject: 'Code Review & Refactoring', roles: ['Senior Developer', 'Developer'] },
    { subject: 'QA Regression Suite', roles: ['QA Lead', 'QA Engineer'] },
    { subject: 'UX Design Sprint', roles: ['UX Designer'] },
    { subject: 'Release Readiness', roles: ['Engineering Manager', 'Delivery Lead', 'QA Lead', 'DevOps Engineer'] },
    { subject: 'CI/CD Pipeline Optimization', roles: ['DevOps Engineer'] },
    { subject: 'Client Demos & Feedback', roles: ['Product Manager', 'Business Analyst'] },
    { subject: 'Scrum Ceremonies', roles: ['Scrum Master'] },
    { subject: 'Support Queue Triage', roles: ['Support Engineer'] },
    { subject: 'Production Deployment', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
    { subject: 'Research Spike', roles: ['Developer'] },
    { subject: 'Stakeholder Sync', roles: ['Engineering Manager', 'Product Manager', 'Business Analyst'] },
    { subject: 'Mentoring & Onboarding', roles: ['Tech Lead', 'Senior Developer', 'Intern'] },
    { subject: 'Design Review Session', roles: ['UX Designer', 'Product Manager'] },
    { subject: 'Bug Triage', roles: ['QA Lead', 'Developer'] }
];

let dayPatterns: number[][] = [[4.5, 5], [5, 4.5], [3, 3.5, 3], [6, 3.5], [3.5, 6], [4, 5.5], [5.5, 4], [3, 3, 3.5]];

function buildAppointments(): Record<string, any>[] {
    let appointments: Record<string, any>[] = [];
    let id: number = 1;
    for (let member of members) {
        let pool: Record<string, any>[] = primaryBlocks.filter((b: Record<string, any>) => b.roles.indexOf(member.designation) !== -1);
        for (let day: number = 0; day < 5; day++) {
            let dayDate: Date = new Date(weekStart);
            dayDate.setDate(weekStart.getDate() + day);
            let pattern: number[] = dayPatterns[(member.id * 7 + day * 13) % dayPatterns.length];
            let cursor: number = 9;
            for (let slot: number = 0; slot < pattern.length; slot++) {
                let block: Record<string, any> = pool.length > 0 ? pool[(member.id * 3 + day * 5 + slot * 7) % pool.length] : { subject: 'Focus Time' };
                let start: Date = new Date(dayDate);
                start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                appointments.push({
                    Id: id++,
                    Subject: block.subject,
                    StartTime: start,
                    EndTime: new Date(start.getTime() + pattern[slot] * 60 * 60 * 1000),
                    MemberId: member.id
                });
                cursor += pattern[slot] + 0.5;
            }
        }
    }
    return appointments;
}

export let scheduleData: Record<string, any>[] = buildAppointments();
