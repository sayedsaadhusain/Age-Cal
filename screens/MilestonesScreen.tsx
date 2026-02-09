import React, { useState, useEffect } from 'react';
import { useApp } from '../App';
import { addDays, addSeconds, differenceInDays, format, differenceInHours, differenceInMinutes } from 'date-fns';

export const MilestonesScreen: React.FC = () => {
    const { userData } = useApp();
    const birthDate = userData.birthDate;

    // Calculate milestones
    const [milestones, setMilestones] = useState<any[]>([]);

    useEffect(() => {
        const now = new Date();

        // 1. Days Milestone (Next 10,000 multiple)
        const daysAlive = differenceInDays(now, birthDate);
        const next10k = (Math.floor(daysAlive / 10000) + 1) * 10000;
        const dateOf10k = addDays(birthDate, next10k);

        // 2. Seconds Milestone (Next 1 Billion multiple? or just 1 Billion if young)
        // 1 billion seconds is approx 31.7 years.
        // If older than 31, show 2 billion, etc.
        const secondsAlive = (now.getTime() - birthDate.getTime()) / 1000;
        const billion = 1000000000;
        const nextBillion = (Math.floor(secondsAlive / billion) + 1) * billion;
        const dateOfBillion = addSeconds(birthDate, nextBillion);

        // 3. Next Big Birthday (Decade)
        const currentAge = now.getFullYear() - birthDate.getFullYear();
        const nextDecade = Math.ceil((currentAge + 0.1) / 10) * 10;
        const dateOfDecade = new Date(birthDate);
        dateOfDecade.setFullYear(birthDate.getFullYear() + nextDecade);

        setMilestones([
            {
                title: `${next10k.toLocaleString()}th Day`,
                date: dateOf10k,
                description: `A massive milestone—you will have been on Earth for ${next10k.toLocaleString()} days.`,
                icon: 'event_repeat',
                type: 'Days',
                value: next10k
            },
            {
                title: `${(nextBillion / 1000000000).toFixed(0)} Billion Seconds`,
                date: dateOfBillion,
                description: `Tick tock. You will pass the ${(nextBillion / 1000000000).toFixed(0)} billion second mark.`,
                icon: 'timer',
                type: 'Seconds',
                value: nextBillion
            },
            {
                title: `${nextDecade}th Birthday`,
                date: dateOfDecade,
                description: `Level ${nextDecade} loading... a major new chapter begins.`,
                icon: 'cake',
                type: 'Birthday',
                value: nextDecade
            }
        ]);
    }, [birthDate]);

    // Countdown timer for the first milestone (Days)
    const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0 });

    useEffect(() => {
        if (milestones.length === 0) return;

        const targetDate = milestones[0].date;

        const updateCountdown = () => {
            const now = new Date();
            const days = differenceInDays(targetDate, now);
            const hours = differenceInHours(targetDate, now) % 24;
            const mins = differenceInMinutes(targetDate, now) % 60;
            setCountdown({ days, hours, mins });
        };

        updateCountdown();
        const interval = setInterval(updateCountdown, 60000);
        return () => clearInterval(interval);
    }, [milestones]);

    if (milestones.length === 0) return null;

    return (
        <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-background-dark text-white font-body selection:bg-primary/30">
            {/* Background Blur Decorative Elements */}
            <div className="fixed top-[-10%] left-[-20%] w-[80%] h-[40%] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="fixed bottom-[10%] right-[-20%] w-[60%] h-[30%] bg-primary/20 rounded-full blur-[80px] pointer-events-none"></div>

            {/* Top Navigation */}
            <div className="flex items-center p-4 pt-6 justify-between sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-slate-900 dark:text-white cursor-pointer text-xl">arrow_back_ios</span>
                    <h2 className="text-xl font-bold tracking-tight">Milestones</h2>
                </div>
                <button className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800">
                    <span className="material-symbols-outlined text-slate-900 dark:text-white text-[20px]">settings</span>
                </button>
            </div>

            <div className="px-6 pb-4">
                <h1 className="text-3xl font-extrabold mb-1">Life Journey</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Mapping your existence, one second at a time.</p>
            </div>

            {/* Main Life Path Section */}
            <div className="px-6 py-4 flex-1">
                <div className="relative">
                    {/* The Vertical Timeline Line */}
                    <div className="absolute left-[19px] top-4 bottom-4 w-1 bg-gradient-to-b from-primary via-primary/40 to-primary/10 rounded-full"></div>

                    {/* Milestone 1: Days */}
                    <div className="relative mb-12 pl-12 group">
                        <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-primary flex items-center justify-center z-10 shadow-[0_0_20px_rgba(43,75,238,0.4)]">
                            <span className="material-symbols-outlined text-white">{milestones[0].icon}</span>
                        </div>
                        <div className="glass-card rounded-xl p-5 w-full bg-[#1c1d27]/70 backdrop-blur-md border border-white/10">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h3 className="font-bold text-lg">{milestones[0].title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{format(milestones[0].date, 'MMMM d, yyyy')}</p>
                                </div>
                                <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-1 rounded-full">UPCOMING</span>
                            </div>
                            <p className="text-sm text-slate-400 mb-4 leading-relaxed">{milestones[0].description}</p>

                            {/* Countdown Sub-card */}
                            <div className="flex gap-2 mb-4">
                                <div className="flex-1 bg-black/20 dark:bg-white/5 rounded-lg p-2 text-center">
                                    <span className="block text-lg font-bold">{Math.max(0, countdown.days)}</span>
                                    <span className="block text-[10px] text-slate-500 uppercase">Days</span>
                                </div>
                                <div className="flex-1 bg-black/20 dark:bg-white/5 rounded-lg p-2 text-center">
                                    <span className="block text-lg font-bold">{Math.max(0, countdown.hours)}</span>
                                    <span className="block text-[10px] text-slate-500 uppercase">Hrs</span>
                                </div>
                                <div className="flex-1 bg-black/20 dark:bg-white/5 rounded-lg p-2 text-center">
                                    <span className="block text-lg font-bold">{Math.max(0, countdown.mins)}</span>
                                    <span className="block text-[10px] text-slate-500 uppercase">Min</span>
                                </div>
                            </div>

                            <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                                <span className="material-symbols-outlined text-sm">share</span>
                                <span className="text-sm">Share Milestone</span>
                            </button>
                        </div>
                    </div>

                    {/* Milestone 2: Seconds */}
                    <div className="relative mb-12 pl-12 group">
                        <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center z-10 border-2 border-primary/50">
                            <span className="material-symbols-outlined text-primary">{milestones[1].icon}</span>
                        </div>
                        <div className="glass-card rounded-xl p-5 w-full bg-[#1c1d27]/70 backdrop-blur-md border border-white/10">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-lg">{milestones[1].title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{format(milestones[1].date, 'MMMM d, yyyy')}</p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-400 mb-4">{milestones[1].description}</p>
                            <div className="flex items-center justify-between">
                                <div className="flex -space-x-2">
                                    {/* Dummy Avatars for social proof effect */}
                                    <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-slate-700 flex items-center justify-center text-[10px] text-white">JD</div>
                                    <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-primary flex items-center justify-center">
                                        <span className="text-[10px] font-bold text-white">+3</span>
                                    </div>
                                </div>
                                <button className="text-primary text-xs font-bold flex items-center gap-1">
                                    <span className="material-symbols-outlined text-xs">ios_share</span>
                                    SHARE AGAIN
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Milestone 3: Birthday */}
                    <div className="relative mb-6 pl-12 group">
                        <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center z-10 border-2 border-slate-700">
                            <span className="material-symbols-outlined text-white">{milestones[2].icon}</span>
                        </div>
                        <div className="glass-card rounded-xl p-5 w-full bg-[#1c1d27]/70 backdrop-blur-md border border-white/10">
                            <div className="w-full h-24 mb-4 rounded-lg overflow-hidden relative bg-gradient-to-r from-purple-800 to-indigo-900 flex items-center justify-center">
                                <span className="text-2xl font-black text-white italic tracking-tighter opacity-80">LEVEL {milestones[2].value}</span>
                            </div>
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-lg">{milestones[2].title}</h3>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">{format(milestones[2].date, 'MMMM d, yyyy')}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                                <p className="text-xs text-slate-400">Scheduled: {differenceInDays(milestones[2].date, new Date())} days to go</p>
                            </div>
                            <button className="w-full border border-slate-700 hover:bg-slate-800 text-white text-xs font-bold py-2 rounded-lg transition-colors">
                                SET REMINDER
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer Summary Card */}
                <div className="mt-8">
                    <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                                <span className="material-symbols-outlined text-white text-3xl">celebration</span>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-primary uppercase">Next Reward</p>
                                <p className="text-sm font-bold">Consistent Tracker</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-xl font-black">94%</p>
                            <div className="w-16 h-1 bg-slate-700 rounded-full overflow-hidden">
                                <div className="bg-primary h-full w-[94%]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};