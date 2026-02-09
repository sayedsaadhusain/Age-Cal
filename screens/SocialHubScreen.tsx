import React from 'react';
import { Friend } from '../types';

const friends: Friend[] = [
    {
        id: '1',
        name: 'Sarah Miller',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoIe_SHucgKhhpnOiivJntvMTHujK5dojoBQGJ_x7PW6GiI4hSQPAOAn9coAsdc-HZva0ubJljViJWCSLmQ4xs8WzGIG8uq483dEnkedzXQuChBriecxi6tVLTwnOu2ZafOOEKcJkVfMiTly-Ruidua5L286Mxtv9pmbCIMVln7tvLJkX_WDWW2sBAR6LuUl1Sanv8t6mNwsJQ6SVya4J7lsR3zxvd7lCJsGdz0ghuVqNj_J1lQYooC-v_rgPQ1I5woW62IBUvw_M',
        birthDate: new Date(),
        zodiacSign: 'Scorpio',
        turningAge: 28,
        daysUntil: 2,
        isMilestone: false
    },
    {
        id: '2',
        name: 'Michael Chen',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3svIGD8HEli4NTa74gYdQJojWi-nltPpSKJmzNbrRyFrX5dcor_q6_gfwMpgGs9ZkcRG-a5tWmcDk9ehSgW4yvie7PpYgRM_BeW53o6iHsw0c_2oqonUXozvKuRks-ViNtsBeOCgZm-STfzcUaJZVYG7UNJW_8bLHgQFZHLh-vvFVveUzUDb90k8IiZ-sKmurTCSyc5ameG0aWL_JsIXaVkEYULp1TsLh8VN6ikP830t5LLxImdsXlByeTCH8aW-PEBTvmtXTpzU',
        birthDate: new Date(),
        zodiacSign: 'Scorpio',
        turningAge: 31,
        daysUntil: 5,
        isMilestone: true
    },
    {
        id: '3',
        name: 'Elena Rodriguez',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANThfw4418m7DM544O6SSzlpe_5-NFfEIJhafomyBeMNqXB1vc-tVBf2ssmRup9kAC8RlAUapJ5ClzcCBwSIuJQR7grvh77JSBSf2_F1zDAPjgjQTufHow4npiwV5iv9KpRjUfHgU4EI33dcLSKYPhI-4VrFpdFkPX0eYSR_6Z-Kw0cyDjpKqIFdU8IN51UiXLlRqrFDqJL0jPi2zltVnvJME6PV9rTxT4zK-uj2d6OD5CzEZOvnJNYRgVP8D4Tm6ylKlKzfUWtFg',
        birthDate: new Date(),
        zodiacSign: 'Sagittarius',
        turningAge: 25,
        daysUntil: 12,
        isFamily: true
    },
    {
        id: '4',
        name: 'David Smith',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYF1d_-xv4OfPpxX8vaGzb8RzZDuYNi_gdXxQ1hBWgbXNIJCtB9BIedCkmPoEpl2JJNEesT7G96MBASYFxuxQOl_mjitN6aVXWhn3G1RG3ZJHqacEU8nsprhXgtkPfaYGgLGmRR-o0kdqjGwnYXG4mzmIO4l7tGy5tfweFdJsqWNFyiMdeGEWcJG9VJ0fyGUeQ19lV5p5JT9NfY3obOKxiCOa8RiwxWl8tDIgYx6gZE98NkN_aNlR-_75Cj-Y6P6GrcSB3rWzdgyE',
        birthDate: new Date(),
        zodiacSign: 'Sagittarius',
        turningAge: 40,
        daysUntil: 18,
        isMilestone: true
    }
];

export const SocialHubScreen: React.FC = () => {
    return (
        <div className="font-body min-h-screen">
             {/* Top Navigation Bar */}
            <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-6 pb-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-2xl">cake</span>
                    <h1 className="text-xl font-bold tracking-tight">Social Hub</h1>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                        <span className="material-symbols-outlined text-xl">search</span>
                    </button>
                    <button className="p-2 rounded-full bg-primary text-white flex items-center justify-center">
                        <span className="material-symbols-outlined text-xl">person_add</span>
                    </button>
                </div>
            </div>

            <main className="pb-8">
                 {/* Upcoming Carousel Section */}
                <section className="py-6">
                    <div className="px-4 mb-4 flex justify-between items-end">
                        <h2 className="text-lg font-bold leading-tight">Happening Soon</h2>
                        <span className="text-primary text-sm font-medium">View Calendar</span>
                    </div>
                    <div className="flex overflow-x-auto gap-4 px-4 no-scrollbar pb-2">
                        {friends.map((friend, idx) => (
                            <div key={friend.id} className={`flex-none w-20 flex flex-col items-center gap-2 ${idx > 1 ? 'opacity-80' : ''}`}>
                                <div className="relative">
                                    <div className={`w-16 h-16 rounded-full p-0.5 ${idx === 0 ? 'bg-gradient-to-tr from-primary to-purple-500' : 'bg-slate-200 dark:bg-slate-800'}`}>
                                        <div 
                                            className="w-full h-full rounded-full border-2 border-background-dark overflow-hidden bg-center bg-cover" 
                                            style={{ backgroundImage: `url('${friend.imageUrl}')` }}
                                        ></div>
                                    </div>
                                    <span className={`absolute -bottom-1 -right-1 ${idx === 0 ? 'bg-primary' : 'bg-slate-500'} text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold`}>
                                        {friend.daysUntil}d
                                    </span>
                                </div>
                                <p className="text-[12px] font-medium truncate w-full text-center">{friend.name.split(' ')[0]}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Main List */}
                <section className="px-4 mt-2">
                    <h2 className="text-lg font-bold leading-tight mb-4">Friends & Family</h2>
                    <div className="space-y-4">
                        {friends.map((friend, index) => (
                            <div key={friend.id} className="bg-white dark:bg-[#1c1d27] rounded-xl p-4 flex gap-4 shadow-sm border border-slate-100 dark:border-slate-800/50">
                                <div className="relative flex-shrink-0">
                                    <div 
                                        className="w-14 h-14 rounded-full bg-center bg-cover" 
                                        style={{ backgroundImage: `url('${friend.imageUrl}')` }}
                                    ></div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start mb-1">
                                        <div>
                                            <h3 className="text-base font-bold truncate">{friend.name}</h3>
                                            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs mt-0.5">
                                                <span className="material-symbols-outlined text-[14px]">stars</span>
                                                <span>{friend.zodiacSign}</span>
                                                <span>•</span>
                                                <span>Turning {friend.turningAge}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`${index === 0 ? 'text-primary' : 'text-slate-900 dark:text-slate-100'} text-sm font-bold`}>
                                                In {friend.daysUntil} days
                                            </p>
                                            <p className="text-slate-400 text-[10px]">Oct {24 + friend.daysUntil}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-3 flex items-center justify-between">
                                        {index === 0 ? (
                                             <div className="flex -space-x-2">
                                                <div className="w-6 h-6 rounded-full border-2 border-white dark:border-[#1c1d27] bg-primary/20 flex items-center justify-center text-[10px] font-bold">🎁</div>
                                                <div className="w-6 h-6 rounded-full border-2 border-white dark:border-[#1c1d27] bg-primary/20 flex items-center justify-center text-[10px] font-bold">🎈</div>
                                            </div>
                                        ) : (
                                            <div className="flex items-center text-xs text-slate-500">
                                                <span className="material-symbols-outlined text-[14px] mr-1">
                                                    {friend.isFamily ? 'group' : friend.isMilestone ? 'cake' : 'history'}
                                                </span>
                                                {friend.isFamily ? 'Family Group' : friend.isMilestone ? 'Milestone Year!' : '360 days left for next'}
                                            </div>
                                        )}
                                        
                                        <button className={`flex items-center gap-1.5 ${index === 0 ? 'bg-primary/10 dark:bg-primary/20 text-primary hover:bg-primary hover:text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'} px-3 py-1.5 rounded-lg text-xs font-bold transition-all`}>
                                            <span className="material-symbols-outlined text-[16px]">
                                                {index === 0 ? 'notifications_active' : 'notifications'}
                                            </span>
                                            {index === 0 ? 'Remind Me' : 'Notify Me'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};