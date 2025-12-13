// ===================================
// MOVIE DATA - Mock data for Netflix clone
// ===================================

// Helper function to generate colorful placeholder images
function generateMovieImage(title, category) {
    const colors = {
        trending: { start: '#E50914', end: '#B20710' },
        action: { start: '#FF6B00', end: '#CC5500' },
        comedy: { start: '#FFD700', end: '#FFA500' },
        horror: { start: '#6A0DAD', end: '#4B0082' },
        romance: { start: '#FF1493', end: '#C71585' },
        documentaries: { start: '#32CD32', end: '#228B22' }
    };

    const color = colors[category] || colors.trending;
    const shortTitle = title.length > 20 ? title.substring(0, 18) + '...' : title;

    // Create a simple SVG with proper encoding
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="350" height="200">
        <defs>
            <linearGradient id="g${category}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${color.start};stop-opacity:1" />
                <stop offset="100%" style="stop-color:${color.end};stop-opacity:1" />
            </linearGradient>
        </defs>
        <rect width="350" height="200" fill="url(#g${category})"/>
        <text x="175" y="90" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="white" text-anchor="middle">${shortTitle}</text>
        <text x="175" y="120" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">NETFLIX</text>
    </svg>`;

    // Use base64 encoding for better browser compatibility
    return 'data:image/svg+xml;base64,' + btoa(svg);
}

const movieData = {
    trending: [
        {
            id: 1,
            title: "Stranger Things",
            description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
            image: generateMovieImage("Stranger Things", "trending")
        },
        {
            id: 2,
            title: "The Witcher",
            description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world.",
            image: generateMovieImage("The Witcher", "trending")
        },
        {
            id: 3,
            title: "Wednesday",
            description: "Wednesday Addams' years as a student at Nevermore Academy.",
            image: generateMovieImage("Wednesday", "trending")
        },
        {
            id: 4,
            title: "The Crown",
            description: "Follows the political rivalries and romance of Queen Elizabeth II's reign.",
            image: generateMovieImage("The Crown", "trending")
        },
        {
            id: 5,
            title: "Money Heist",
            description: "An unusual group of robbers attempt to carry out the most perfect robbery.",
            image: generateMovieImage("Money Heist", "trending")
        }
    ],
    action: [
        {
            id: 6,
            title: "Extraction",
            description: "A black-market mercenary has nothing to lose when his skills are solicited.",
            image: generateMovieImage("Extraction", "action")
        },
        {
            id: 7,
            title: "The Gray Man",
            description: "When the CIA's most skilled operative-whose true identity is known to none.",
            image: generateMovieImage("The Gray Man", "action")
        },
        {
            id: 8,
            title: "Red Notice",
            description: "An Interpol agent tracks the world's most wanted art thief.",
            image: generateMovieImage("Red Notice", "action")
        },
        {
            id: 9,
            title: "6 Underground",
            description: "Six individuals from all around the globe, each the very best at what they do.",
            image: generateMovieImage("6 Underground", "action")
        },
        {
            id: 10,
            title: "Tyler Rake",
            description: "A fearless mercenary embarks on the deadliest mission of his career.",
            image: generateMovieImage("Tyler Rake", "action")
        }
    ],
    comedy: [
        {
            id: 11,
            title: "The Good Place",
            description: "A woman struggles to define what it means to be good.",
            image: generateMovieImage("The Good Place", "comedy")
        },
        {
            id: 12,
            title: "Brooklyn Nine-Nine",
            description: "Comedy series following the exploits of Det. Jake Peralta.",
            image: generateMovieImage("Brooklyn Nine-Nine", "comedy")
        },
        {
            id: 13,
            title: "Schitt's Creek",
            description: "After suddenly finding themselves broke, the Rose family is forced to rebuild.",
            image: generateMovieImage("Schitt's Creek", "comedy")
        },
        {
            id: 14,
            title: "The Office",
            description: "A mockumentary on a group of typical office workers.",
            image: generateMovieImage("The Office", "comedy")
        },
        {
            id: 15,
            title: "Parks and Recreation",
            description: "The absurd antics of an Indiana town's public officials.",
            image: generateMovieImage("Parks and Recreation", "comedy")
        }
    ],
    horror: [
        {
            id: 16,
            title: "The Haunting",
            description: "Flashing between past and present, a fractured family confronts haunting memories.",
            image: generateMovieImage("The Haunting", "horror")
        },
        {
            id: 17,
            title: "Midnight Mass",
            description: "An isolated island community experiences miraculous events.",
            image: generateMovieImage("Midnight Mass", "horror")
        },
        {
            id: 18,
            title: "Archive 81",
            description: "An archivist takes a job restoring damaged videotapes from 1994.",
            image: generateMovieImage("Archive 81", "horror")
        },
        {
            id: 19,
            title: "The Watcher",
            description: "A family moves into their dream home, only to be plagued by ominous letters.",
            image: generateMovieImage("The Watcher", "horror")
        },
        {
            id: 20,
            title: "Resident Evil",
            description: "Nearly three decades after the discovery of the T-virus.",
            image: generateMovieImage("Resident Evil", "horror")
        }
    ],
    romance: [
        {
            id: 21,
            title: "Bridgerton",
            description: "The eight close-knit siblings of the Bridgerton family look for love and happiness.",
            image: generateMovieImage("Bridgerton", "romance")
        },
        {
            id: 22,
            title: "Emily in Paris",
            description: "A young American woman from the Midwest is hired by a marketing firm in Paris.",
            image: generateMovieImage("Emily in Paris", "romance")
        },
        {
            id: 23,
            title: "Virgin River",
            description: "Seeking a fresh start, a nurse practitioner moves from Los Angeles to a remote town.",
            image: generateMovieImage("Virgin River", "romance")
        },
        {
            id: 24,
            title: "Love is Blind",
            description: "Single people looking for love get engaged before meeting in person.",
            image: generateMovieImage("Love is Blind", "romance")
        },
        {
            id: 25,
            title: "The Ultimatum",
            description: "Get hitched or call it quits? Couples put their love to the test.",
            image: generateMovieImage("The Ultimatum", "romance")
        }
    ],
    documentaries: [
        {
            id: 26,
            title: "Our Planet",
            description: "Explore the natural beauty of our planet and examine how climate change impacts all living.",
            image: generateMovieImage("Our Planet", "documentaries")
        },
        {
            id: 27,
            title: "The Social Dilemma",
            description: "Explores the dangerous human impact of social networking.",
            image: generateMovieImage("The Social Dilemma", "documentaries")
        },
        {
            id: 28,
            title: "Making a Murderer",
            description: "Filmed over a 10-year period, this documentary follows Steven Avery.",
            image: generateMovieImage("Making a Murderer", "documentaries")
        },
        {
            id: 29,
            title: "Tiger King",
            description: "A rivalry between big cat eccentrics takes a dark turn.",
            image: generateMovieImage("Tiger King", "documentaries")
        },
        {
            id: 30,
            title: "The Last Dance",
            description: "Charting the rise of the 1990s Chicago Bulls.",
            image: generateMovieImage("The Last Dance", "documentaries")
        }
    ]
};
