
export function getZodiacSign(birthDate: Date): { sign: string; description: string } {
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1; // getMonth() returns 0-11

    if ((month == 1 && day <= 19) || (month == 12 && day >= 22)) {
        return { sign: "Capricorn", description: "Disciplined, practical, and ambitious." };
    } else if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) {
        return { sign: "Aquarius", description: "Innovative, independent, and humanitarian." };
    } else if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) {
        return { sign: "Pisces", description: "Compassionate, artistic, and intuitive." };
    } else if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) {
        return { sign: "Aries", description: "Passionate, motivated, and confident leader." };
    } else if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) {
        return { sign: "Taurus", description: "Practical, devoted, and reliable." };
    } else if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) {
        return { sign: "Gemini", description: "Adaptable, outgoing, and intelligent." };
    } else if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) {
        return { sign: "Cancer", description: "Tenacious, highly imaginative, and loyal." };
    } else if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) {
        return { sign: "Leo", description: "Creative, passionate, and warm-hearted." };
    } else if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) {
        return { sign: "Virgo", description: "Loyal, analytical, and kind." };
    } else if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) {
        return { sign: "Libra", description: "Diplomatic, gracious, and fair-minded." };
    } else if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) {
        return { sign: "Scorpio", description: "Resourceful, powerful, and brave." };
    } else if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) {
        return { sign: "Sagittarius", description: "Generous, idealistic, and great sense of humor." };
    }

    return { sign: "Unknown", description: "A mystery to solve." };
}

export function getLifeStage(age: number): 'Infant' | 'Child' | 'Teen' | 'Adult' {
    if (age <= 2) return 'Infant';
    if (age <= 12) return 'Child';
    if (age <= 19) return 'Teen';
    return 'Adult';
}
