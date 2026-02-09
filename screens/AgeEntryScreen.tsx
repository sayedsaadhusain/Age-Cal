import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';

export const AgeEntryScreen: React.FC = () => {
    const { userData, setUserData } = useApp();
    const navigate = useNavigate();

    // State for the full date
    const [selectedDate, setSelectedDate] = useState<Date>(userData.birthDate);
    const [year, setYear] = useState(userData.birthDate.getFullYear());

    const dialRef = useRef<HTMLDivElement>(null);
    const dateInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [angle, setAngle] = useState(0);

    // Sync angle with year when year changes (internally or via date picker)
    useEffect(() => {
        const currentYear = selectedDate.getFullYear();
        if (currentYear !== year) {
            setYear(currentYear);
        }
        // Map year to angle: 1996 is 0 deg (top), range is logical
        // Let's keep the existing logic: 1996 is centered.
        // If we want 1996 to be top (0 deg after offset), we set:
        // angle = (year - 1996) * 10
        const initialAngle = (currentYear - 1996) * 10;
        setAngle(initialAngle);
    }, [selectedDate, year]);

    const handleInteractionStart = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);
    };

    const handleInteractionEnd = () => {
        setIsDragging(false);
    };

    const handleInteractionMove = useCallback((e: MouseEvent | TouchEvent) => {
        if (!isDragging || !dialRef.current) return;

        const rect = dialRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

        const deltaX = clientX - centerX;
        const deltaY = clientY - centerY;

        // Calculate angle in radians
        let rad = Math.atan2(deltaY, deltaX);
        let deg = rad * (180 / Math.PI);

        // Offset to make top 0 logic
        deg = deg + 90;

        // Update UI angle
        setAngle(deg);

        // Calculate year based on angle
        // Sensitivity: 10 degrees per year
        const yearChange = Math.floor(deg / 10);
        const baseYear = 1996;
        let newYear = baseYear + yearChange;

        // Clamp year
        if (newYear < 1900) newYear = 1900;
        const currentYear = new Date().getFullYear();
        if (newYear > currentYear) newYear = currentYear;

        // Update selectedDate with new year, preserving month/day
        setYear(newYear);

        // We only update the state if the year actually changed to avoid thrashing
        const updatedDate = new Date(selectedDate);
        updatedDate.setFullYear(newYear);
        if (updatedDate.getFullYear() !== selectedDate.getFullYear()) {
            setSelectedDate(updatedDate);
        }

    }, [isDragging, selectedDate]);

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleInteractionMove);
            window.addEventListener('mouseup', handleInteractionEnd);
            window.addEventListener('touchmove', handleInteractionMove);
            window.addEventListener('touchend', handleInteractionEnd);
        }
        return () => {
            window.removeEventListener('mousemove', handleInteractionMove);
            window.removeEventListener('mouseup', handleInteractionEnd);
            window.removeEventListener('touchmove', handleInteractionMove);
            window.removeEventListener('touchend', handleInteractionEnd);
        };
    }, [isDragging, handleInteractionMove]);

    const handleCalculate = () => {
        console.log("Calculating age for:", selectedDate);
        setUserData({ ...userData, birthDate: selectedDate });
        navigate('/analysis');
    };

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value) {
            const newDate = new Date(e.target.value);
            // Handle timezone offset issue with date input
            const dateWithOffset = new Date(newDate.getTime() + newDate.getTimezoneOffset() * 60000);
            setSelectedDate(dateWithOffset);
            setYear(dateWithOffset.getFullYear());
        }
    };

    // Helper to format date for input value (YYYY-MM-DD)
    const formatDateForInput = (date: Date) => {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col bg-background-dark overflow-hidden">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 bg-mesh opacity-60"></div>

            {/* Top Navigation */}
            <div className="relative z-10 flex items-center p-6 justify-between">
                <div className="text-white flex size-12 shrink-0 items-center">
                    <span className="material-symbols-outlined text-2xl">menu</span>
                </div>
                <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">Age Calculator</h2>
                <div className="flex size-12 items-center justify-end">
                    <button className="flex items-center justify-center rounded-lg text-white">
                        <span className="material-symbols-outlined text-2xl">settings</span>
                    </button>
                </div>
            </div>

            {/* Heading */}
            <div className="relative z-10 px-6 py-4 mt-2 text-center">
                <h1 className="text-3xl font-bold text-white tracking-tight">Set your Birthdate</h1>
                <p className="text-slate-400 text-sm mt-2 font-medium">Rotate dial for year or tap card for full date</p>
            </div>

            {/* Circular Dial */}
            <div className="relative z-10 flex flex-col items-center justify-center py-12">
                <div
                    ref={dialRef}
                    onMouseDown={handleInteractionStart}
                    onTouchStart={handleInteractionStart}
                    className="relative w-72 h-72 rounded-full border-4 border-white/5 flex items-center justify-center cursor-grab active:cursor-grabbing shadow-[0_0_50px_rgba(43,75,238,0.2)] touch-none"
                    style={{ touchAction: 'none' }}
                >
                    {/* Inner Decorative Ring */}
                    <div
                        className="absolute inset-4 rounded-full border border-primary/20 opacity-30"
                        style={{ background: 'conic-gradient(from 180deg at 50% 50%, #2b4bee 0deg, rgba(43, 75, 238, 0.1) 120deg, rgba(43, 75, 238, 0.05) 240deg, #2b4bee 360deg)' }}
                    ></div>

                    {/* Dashed Border */}
                    <div className="absolute inset-0 p-2">
                        <div className="w-full h-full rounded-full border-2 border-dashed border-white/10"></div>
                    </div>

                    {/* Central Content */}
                    <div className="relative z-10 flex flex-col items-center pointer-events-none select-none">
                        <span className="text-primary text-xs font-bold tracking-widest uppercase mb-1">Year</span>
                        <span className="text-white text-6xl font-black tracking-tighter tabular-nums">{year}</span>
                        <div className="mt-4 flex gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                            <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                        </div>
                    </div>

                    {/* Interactive Handle */}
                    <div
                        className="absolute w-8 h-8 bg-primary rounded-full border-4 border-[#101322] shadow-[0_0_15px_rgba(43,75,238,0.8)] transition-transform duration-75 ease-out"
                        style={{
                            top: '50%',
                            left: '50%',
                            // Calculate position on circle radius (radius is approx 144px - padding)
                            transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-144px) rotate(-${angle}deg)`
                        }}
                    ></div>
                </div>
            </div>

            {/* Display Cards */}
            <div className="relative z-10 px-6 space-y-4">
                {/* Date Input - Hidden but accessible via Ref */}
                <input
                    type="date"
                    ref={dateInputRef}
                    value={formatDateForInput(selectedDate)}
                    onChange={handleDateChange}
                    className="absolute opacity-0 pointer-events-none"
                />

                <div
                    onClick={() => dateInputRef.current?.showPicker()}
                    className="glass-card rounded-2xl p-6 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors group"
                >
                    <div className="flex flex-col gap-1">
                        <p className="text-primary text-xs font-bold uppercase tracking-wider group-hover:text-primary/80 transition-colors">Date of Birth</p>
                        <p className="text-white text-xl font-bold">
                            {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-white/40 group-hover:text-white transition-colors">edit_calendar</span>
                    </div>
                </div>

                <div className="glass-card rounded-2xl p-6 flex items-center justify-between opacity-80 pointer-events-none">
                    <div className="flex flex-col gap-1">
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Current Date</p>
                        <p className="text-white/70 text-lg font-semibold">
                            {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                        <span className="material-symbols-outlined text-white/20 text-xl">update</span>
                    </div>
                </div>
            </div>

            <div className="relative z-50 mt-auto p-6 pb-8 bg-gradient-to-t from-background-dark via-background-dark to-transparent">
                <button
                    onClick={handleCalculate}
                    className="w-full bg-primary hover:bg-primary/90 active:scale-[0.98] transition-all text-white font-bold py-5 rounded-2xl shadow-[0_10px_30px_rgba(43,75,238,0.3)] flex items-center justify-center gap-3"
                >
                    <span className="text-lg">Calculate Age</span>
                    <span className="material-symbols-outlined">trending_flat</span>
                </button>
            </div>
        </div>
    );
};