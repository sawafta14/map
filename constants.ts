export const EYAD_DATA = {
    name: "EYAD",
    arabicName: "إياد",
    dob: "2005/12/05",
    origin: "Jizani",
    title: "IMMORTAL EYAD",
    role: "Game Admin",
    style: "Delusional",
    likes: ["Resident Evil", "Choso", "Gaming", "Being Immortal"]
};

// Map configuration
export const MAP_LOCATIONS = [
    { id: 3, name: "Hall of Memories", x: 20, y: 70 },
    { id: 4, name: "The Fog Lake", x: 50, y: 80 },
    { id: 5, name: "Cave of Delusion", x: 80, y: 60 },
    { id: 6, name: "Castle of Control", x: 70, y: 30 },
    { id: 7, name: "The Gamer's Arena", x: 30, y: 20 },
    { id: 8, name: "Tower of Immortality", x: 50, y: 50 },
    { id: 9, name: "Final Realm", x: 50, y: 5, special: true },
];

export const MEMORY_ITEMS = [
    { id: 'camera', label: 'Vintage Camera', icon: '📷' },
    { id: 're_logo', label: 'Umbrella Corp Logo', icon: '☂️' },
    { id: 'immortal_word', label: 'The Word', icon: 'IMMORTAL' },
    { id: 'choso', label: 'Choso Portrait', icon: '🩸' },
    { id: 'gamepad', label: 'Admin Controller', icon: '🎮' },
    { id: 'jizan', label: 'Origin Symbol', icon: '🌴' },
    { id: 'delusional', label: 'Delusion Essence', icon: '👁️' },
];

export const QUIZ_QUESTIONS = [
    { q: "Is Eyad everyone's friend?", a: "Yes", options: ["No", "Yes", "Maybe", "Who?"] },
    { q: "What is his favorite word?", a: "Immortal", options: ["Legend", "King", "Immortal", "Admin"] },
    { q: "Is he delusional?", a: "Totally", options: ["Never", "A little", "Totally", "Scientific fact"] },
    { q: "Favorite Game Franchise?", a: "Resident Evil", options: ["FIFA", "Resident Evil", "Call of Duty", "Elden Ring"] },
    { q: "Spirit Character?", a: "Choso", options: ["Gojo", "Sukuna", "Choso", "Itadori"] },
];

export const ARENA_TRIVIA = [
    { q: "Eyad was born in which year?", a: "2005", options: ["2004", "2005", "2006", "1999"] },
    { q: "What is his role in the gaming community?", a: "Admin", options: ["Player", "Admin", "Spectator", "NPC"] },
    { q: "Complete the sentence: Eyad knows...", a: "Everyone", options: ["Nothing", "Something", "Everyone", "No one"] },
];
