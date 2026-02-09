export interface UserData {
    birthDate: Date;
    name: string;
}

export interface Friend {
    id: string;
    name: string;
    imageUrl: string;
    birthDate: Date;
    zodiacSign: string;
    turningAge: number;
    daysUntil: number;
    isMilestone?: boolean;
    isFamily?: boolean;
}

export interface Milestone {
    id: string;
    title: string;
    date: Date;
    description: string;
    type: 'upcoming' | 'past';
    value: string; // e.g., "142 Days"
    icon: string;
    isMajor?: boolean;
}

export enum Tab {
    HOME = 'home',
    STATS = 'stats',
    SOCIAL = 'social',
    MILESTONES = 'milestones',
    SETTINGS = 'settings'
}