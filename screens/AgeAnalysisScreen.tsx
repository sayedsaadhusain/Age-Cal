import React from 'react';
import { useApp } from '../App';
import { differenceInYears, differenceInMonths, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds, differenceInWeeks } from 'date-fns';
import { getZodiacSign, getLifeStage } from '../utils';

export const AgeAnalysisScreen: React.FC = () => {
    const { userData } = useApp();
    const now = new Date();
    const birth = userData?.birthDate ? new Date(userData.birthDate) : new Date(1996, 5, 16);

    // Safety check for invalid date
    if (isNaN(birth.getTime())) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-slate-400">
                <span className="material-symbols-outlined text-4xl mb-2">error</span>
                <p>Invalid Date. Please reset.</p>
                <a href="/" className="mt-4 text-primary font-bold">Go Back</a>
            </div>
        );
    }

    // Calculations
    const years = differenceInYears(now, birth);
    const months = differenceInMonths(now, birth) % 12;
    const days = differenceInDays(now, birth) % 30; // Approximation for display

    const totalHours = differenceInHours(now, birth).toLocaleString();
    const totalMinutes = differenceInMinutes(now, birth).toLocaleString();
    const totalSeconds = differenceInSeconds(now, birth).toLocaleString();
    const totalWeeks = differenceInWeeks(now, birth).toLocaleString();

    // Century progress (assuming 100 years)
    const centuryProgress = Math.min((differenceInYears(now, birth) / 100) * 100, 100).toFixed(1);

    // Next Birthday Calculation
    const currentYear = now.getFullYear();
    let nextBirthday = new Date(birth);
    nextBirthday.setFullYear(currentYear);
    if (nextBirthday < now) {
        nextBirthday.setFullYear(currentYear + 1);
    }
    const daysUntilBirthday = differenceInDays(nextBirthday, now);
    const hoursUntil = 23 - now.getHours();
    const minutesUntil = 59 - now.getMinutes();

    const zodiac = getZodiacSign(birth);
    const currentLifeStage = getLifeStage(years);

    const stages = [
        { label: 'Infant', range: [0, 2], color: 'bg-primary/40' },
        { label: 'Child', range: [3, 12], color: 'bg-primary/60' },
        { label: 'Teen', range: [13, 19], color: 'bg-primary/80' },
        { label: 'Adult', range: [20, 100], color: 'bg-primary' }
    ];

    return (
        <div className="flex flex-col w-full max-w-[480px] mx-auto min-h-screen">
            {/* Header */}
            <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
                <div className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-center cursor-pointer">
                    <span className="material-symbols-outlined text-2xl">arrow_back</span>
                </div>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Age Analysis</h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex cursor-pointer items-center justify-center rounded-lg h-12 bg-transparent text-slate-900 dark:text-white p-0">
                        <span className="material-symbols-outlined text-2xl">share</span>
                    </button>
                </div>
            </div>

            {/* Hero Stats */}
            <div className="px-4 py-8 text-center bg-gradient-to-b from-primary/10 to-transparent">
                <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-extrabold leading-tight mb-2">
                    {years} Years <span className="text-primary">•</span> {months} Months <span className="text-primary">•</span> {days} Days
                </h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium">
                    Born on {birth.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
            </div>

            {/* Century Progress */}
            <div className="flex flex-col gap-4 p-5 mx-4 mb-6 rounded-xl bg-white dark:bg-[#1c1d27] shadow-sm border border-slate-200 dark:border-slate-800">
                <div className="flex gap-6 justify-between items-end">
                    <div>
                        <p className="text-slate-900 dark:text-white text-lg font-bold leading-none">Century Progress</p>
                        <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Life span trajectory</p>
                    </div>
                    <p className="text-primary text-2xl font-black leading-none">{centuryProgress}%</p>
                </div>
                <div className="relative h-4 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div className="absolute left-0 top-0 h-full rounded-full bg-primary" style={{ width: `${centuryProgress}%` }}></div>
                    <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm font-normal">You have completed nearly {Math.floor(years / 10)} decades of your first century.</p>
            </div>

            {/* Grid Stats */}
            <div className="grid grid-cols-2 gap-4 px-4 mb-6">
                <div className="flex flex-col p-4 rounded-xl bg-white dark:bg-[#1c1d27] border border-slate-200 dark:border-slate-800">
                    <span className="material-symbols-outlined text-primary mb-2">schedule</span>
                    <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Hours</p>
                    <p className="text-slate-900 dark:text-white text-xl font-bold truncate">{totalHours}</p>
                </div>
                <div className="flex flex-col p-4 rounded-xl bg-white dark:bg-[#1c1d27] border border-slate-200 dark:border-slate-800">
                    <span className="material-symbols-outlined text-primary mb-2">timelapse</span>
                    <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Minutes</p>
                    <p className="text-slate-900 dark:text-white text-xl font-bold truncate">{totalMinutes}</p>
                </div>
                <div className="flex flex-col p-4 rounded-xl bg-white dark:bg-[#1c1d27] border border-slate-200 dark:border-slate-800">
                    <span className="material-symbols-outlined text-primary mb-2">history</span>
                    <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Seconds</p>
                    <p className="text-slate-900 dark:text-white text-xl font-bold truncate">{totalSeconds}</p>
                </div>
                <div className="flex flex-col p-4 rounded-xl bg-white dark:bg-[#1c1d27] border border-slate-200 dark:border-slate-800">
                    <span className="material-symbols-outlined text-primary mb-2">event</span>
                    <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Weeks</p>
                    <p className="text-slate-900 dark:text-white text-xl font-bold truncate">{totalWeeks}</p>
                </div>
            </div>

            {/* Life Stages */}
            <div className="flex flex-col gap-4 px-4 py-6 bg-white dark:bg-[#1c1d27] border-t border-slate-200 dark:border-slate-800 mb-4">
                <div className="flex items-center justify-between mb-2">
                    <h3 className="text-slate-900 dark:text-white text-lg font-bold">Life Stages</h3>
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-bold rounded uppercase">Active: {currentLifeStage}</span>
                </div>
                <div className="grid grid-cols-4 gap-4 items-end h-40 pt-4">
                    {/* Stage Bars */}
                    {stages.map((stage, i) => {
                        const isActive = stage.label === currentLifeStage;
                        const isPast = years > stage.range[1];
                        const height = isPast ? '100%' : isActive ? '50%' : '10%';

                        return (
                            <div key={i} className="flex flex-col items-center gap-2 h-full justify-end">
                                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg relative overflow-hidden h-full">
                                    <div className={`absolute bottom-0 w-full ${stage.color} transition-all duration-500`} style={{ height }}></div>
                                    {isActive && <div className="absolute inset-x-0 top-[50%] h-0.5 bg-white/50 animate-pulse"></div>}
                                </div>
                                <p className={`${isActive ? 'text-primary' : 'text-slate-500 dark:text-slate-400'} text-[10px] font-bold uppercase`}>{stage.label}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Next Birthday Card */}
            <div className="mx-4 p-6 rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-lg">Next Birthday</h3>
                    <span className="material-symbols-outlined">celebration</span>
                </div>
                <div className="flex justify-between text-center">
                    <div>
                        <p className="text-3xl font-black">{daysUntilBirthday}</p>
                        <p className="text-[10px] uppercase font-bold opacity-80">Days</p>
                    </div>
                    <div className="w-px h-12 bg-white/20"></div>
                    <div>
                        <p className="text-3xl font-black">{hoursUntil}</p>
                        <p className="text-[10px] uppercase font-bold opacity-80">Hours</p>
                    </div>
                    <div className="w-px h-12 bg-white/20"></div>
                    <div>
                        <p className="text-3xl font-black">{minutesUntil}</p>
                        <p className="text-[10px] uppercase font-bold opacity-80">Mins</p>
                    </div>
                </div>
            </div>

            {/* Zodiac Info Card */}
            <div className="flex items-center gap-4 px-4 py-4 mb-8">
                <div className="size-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-2 border-primary/20">
                    <span className="material-symbols-outlined text-primary text-3xl">article</span>
                </div>
                <div>
                    <p className="text-slate-900 dark:text-white font-bold">{zodiac.sign}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">{zodiac.description}</p>
                </div>
                <div className="ml-auto">
                    <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                </div>
            </div>

        </div>
    );
};