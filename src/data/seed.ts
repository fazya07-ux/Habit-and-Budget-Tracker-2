export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
] as const;

export const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

export const SEED_H: {
  habits: Record<string, string[]>;
  checks: Record<string, Record<string, number[]>>;
} = {
  "habits": {
    "2026-06": [
      "Gym for 45 Minutes",
      "Read 10 pages of Nonfiction",
      "Read 3 Pages of Quran",
      "Drink 8 glasses of water",
      "Write in a journal",
      "Plan next day's schedule",
      "Namaj 5 waqt",
      "CA study ( 1 hour)",
      "CA study ( 2 hour)",
      "CA study ( 3 hour)",
      "Learn Python",
      "Learn Power Bi",
      "Learn Excel",
      "8 hours of sleep",
      "No social media in the home"
    ],
    "2026-07": [
      "Gym for 45 Minutes",
      "Read 10 pages of Nonfiction",
      "Read 3 Pages of Quran",
      "Drink 8 glasses of water",
      "Write in a journal",
      "Plan next day's schedule",
      "No Facebook",
      "CA study ( 1 hour)",
      "CA study ( 2 hour)",
      "CA study ( 3 hour)",
      "Learn Python",
      "Learn Power Bi",
      "Learn Excel",
      "8 hours of sleep",
      "No social media in the home"
    ],
    "2026-08": [
      "Gym for 45 Minutes",
      "Read 10 pages of Nonfiction",
      "Read 3 Pages of Quran",
      "Drink 8 glasses of water",
      "Write in a journal",
      "Plan next day's schedule",
      "No Facebook",
      "CA study ( 1 hour)",
      "CA study ( 2 hour)",
      "CA study ( 3 hour)",
      "Learn Python",
      "Learn Power Bi",
      "Learn Excel",
      "8 hours of sleep",
      "Use mobile less than 3 hours"
    ],
    "2026-09": [
      "Gym for 45 Minutes",
      "Read 10 pages of Nonfiction",
      "Read 3 Pages of Quran",
      "Drink 8 glasses of water",
      "Write in a journal",
      "Plan next day's schedule",
      "No Facebook",
      "CA study ( 1 hour)",
      "CA study ( 2 hour)",
      "CA study ( 3 hour)",
      "Learn Python",
      "Learn Power Bi",
      "Learn Excel",
      "8 hours of sleep",
      "Use mobile less than 3 hours"
    ],
    "2026-10": [
      "Gym for 45 Minutes",
      "Read 10 pages of Nonfiction",
      "Read 3 Pages of Quran",
      "Drink 8 glasses of water",
      "Write in a journal",
      "Plan next day's schedule",
      "No Facebook",
      "CA study ( 1 hour)",
      "CA study ( 2 hour)",
      "CA study ( 3 hour)",
      "Learn Python",
      "Learn Power Bi",
      "Learn Excel",
      "8 hours of sleep",
      "Use mobile less than 3 hours"
    ],
    "2026-11": [
      "Gym for 45 Minutes",
      "Read 10 pages of Nonfiction",
      "Read 3 Pages of Quran",
      "Drink 8 glasses of water",
      "Write in a journal",
      "Plan next day's schedule",
      "No Facebook",
      "CA study ( 1 hour)",
      "CA study ( 2 hour)",
      "CA study ( 3 hour)",
      "Learn Python",
      "Learn Power Bi",
      "Learn Excel",
      "8 hours of sleep",
      "Use mobile less than 3 hours"
    ],
    "2026-12": [
      "Gym for 45 Minutes",
      "Read 10 pages of Nonfiction",
      "Read 3 Pages of Quran",
      "Drink 8 glasses of water",
      "Write in a journal",
      "Plan next day's schedule",
      "No Facebook",
      "CA study ( 1 hour)",
      "CA study ( 2 hour)",
      "CA study ( 3 hour)",
      "Learn Python",
      "Learn Power Bi",
      "Learn Excel",
      "8 hours of sleep",
      "Use mobile less than 3 hours"
    ]
  },
  "checks": {
    "2026-06": {
      "0": [
        1,
        4,
        6,
        7
      ],
      "1": [
        1
      ],
      "2": [
        1,
        2
      ],
      "3": [
        1,
        2,
        7
      ],
      "4": [
        1,
        2,
        7
      ],
      "5": [
        2
      ],
      "6": [
        1
      ],
      "7": [
        6
      ],
      "8": [
        6
      ],
      "13": [
        1,
        2,
        3,
        6,
        7
      ],
      "14": [
        1,
        3
      ]
    }
  }
};

export const SEED_B = {
  "txns": [
    {
      "id": "i1",
      "type": "in",
      "date": "2025-01-08",
      "amount": 10000,
      "title": "Writers",
      "month": "January",
      "cat": "Freelance"
    },
    {
      "id": "i2",
      "type": "in",
      "date": "2026-01-19",
      "amount": 8300,
      "title": "Interest",
      "month": "January",
      "cat": "Side Income"
    },
    {
      "id": "i3",
      "type": "in",
      "date": "2026-01-29",
      "amount": 24000,
      "title": "KPMG",
      "month": "January",
      "cat": "KPMG"
    },
    {
      "id": "i4",
      "type": "in",
      "date": "2026-02-05",
      "amount": 5000,
      "title": "Imon",
      "month": "February",
      "cat": "Freelance"
    },
    {
      "id": "i5",
      "type": "in",
      "date": "2026-02-18",
      "amount": 10000,
      "title": "Writer",
      "month": "February",
      "cat": "Freelance"
    },
    {
      "id": "i6",
      "type": "in",
      "date": "2026-02-22",
      "amount": 8300,
      "title": "Parvej",
      "month": "February",
      "cat": "Freelance"
    },
    {
      "id": "i7",
      "type": "in",
      "date": "2026-02-26",
      "amount": 24000,
      "title": "kpmg",
      "month": "February",
      "cat": "KPMG"
    },
    {
      "id": "i8",
      "type": "in",
      "date": "2026-03-05",
      "amount": 24000,
      "title": "kpmg",
      "month": "March",
      "cat": "KPMG"
    },
    {
      "id": "i9",
      "type": "in",
      "date": "2026-03-08",
      "amount": 9000,
      "title": "Ahad",
      "month": "March",
      "cat": "Ahad"
    },
    {
      "id": "i10",
      "type": "in",
      "date": "2026-03-31",
      "amount": 24200,
      "title": "kpmg",
      "month": "March",
      "cat": "KPMG"
    },
    {
      "id": "i11",
      "type": "in",
      "date": "2026-04-12",
      "amount": 16000,
      "title": "Ahad",
      "month": "April",
      "cat": "Ahad"
    },
    {
      "id": "i12",
      "type": "in",
      "date": "2026-04-13",
      "amount": 2800,
      "title": "Assignment",
      "month": "April",
      "cat": "Freelance"
    },
    {
      "id": "i13",
      "type": "in",
      "date": "2026-04-16",
      "amount": 8797,
      "title": "Interest",
      "month": "April",
      "cat": "Side Income"
    },
    {
      "id": "i14",
      "type": "in",
      "date": "2026-05-01",
      "amount": 6000,
      "title": "assignment",
      "month": "May",
      "cat": "Side Income"
    },
    {
      "id": "i15",
      "type": "in",
      "date": "2026-04-30",
      "amount": 24000,
      "title": "Kpmg",
      "month": "April",
      "cat": "KPMG"
    },
    {
      "id": "i16",
      "type": "in",
      "date": "2026-05-06",
      "amount": 16000,
      "title": "Ahad",
      "month": "May",
      "cat": "Ahad"
    },
    {
      "id": "i17",
      "type": "in",
      "date": "2026-05-24",
      "amount": 24000,
      "title": "Kpmg",
      "month": "May",
      "cat": "KPMG"
    },
    {
      "id": "i18",
      "type": "in",
      "date": "2026-07-30",
      "amount": 24000,
      "title": "Kpmg",
      "month": "July",
      "cat": "KPMG"
    },
    {
      "id": "i19",
      "type": "in",
      "date": "2026-07-16",
      "amount": 8000,
      "title": "Interest",
      "month": "July",
      "cat": "Side Income"
    },
    {
      "id": "i20",
      "type": "in",
      "date": "2026-07-30",
      "amount": 16000,
      "title": "Ahad",
      "month": "July",
      "cat": "Ahad"
    },
    {
      "id": "o21",
      "type": "out",
      "date": "2026-01-04",
      "amount": 690,
      "title": "Shaving Cream",
      "month": "January",
      "cat": "Personal Expense"
    },
    {
      "id": "o22",
      "type": "out",
      "date": "2026-01-04",
      "amount": 3000,
      "title": "Home",
      "month": "January",
      "cat": "Personal Expense"
    },
    {
      "id": "o23",
      "type": "out",
      "date": "2026-01-19",
      "amount": 1800,
      "title": "Arman Wedding",
      "month": "January",
      "cat": "Personal Expense"
    },
    {
      "id": "o24",
      "type": "out",
      "date": "2026-01-16",
      "amount": 1470,
      "title": "Date",
      "month": "January",
      "cat": "Mahu"
    },
    {
      "id": "o25",
      "type": "out",
      "date": "2026-02-03",
      "amount": 1000,
      "title": "Date",
      "month": "February",
      "cat": "Mahu"
    },
    {
      "id": "o26",
      "type": "out",
      "date": "2026-02-04",
      "amount": 1000,
      "title": "Home",
      "month": "February",
      "cat": "Home"
    },
    {
      "id": "o27",
      "type": "out",
      "date": "2026-02-05",
      "amount": 500,
      "title": "internet",
      "month": "January",
      "cat": "Home"
    },
    {
      "id": "o28",
      "type": "out",
      "date": "2026-02-03",
      "amount": 8000,
      "title": "Ammu hospital cost",
      "month": "January",
      "cat": "Home"
    },
    {
      "id": "o29",
      "type": "out",
      "date": "2026-01-11",
      "amount": 1200,
      "title": "Oil",
      "month": "January",
      "cat": "Bike"
    },
    {
      "id": "o30",
      "type": "out",
      "date": "2026-02-04",
      "amount": 220,
      "title": "service",
      "month": "February",
      "cat": "Bike"
    },
    {
      "id": "o31",
      "type": "out",
      "date": "2026-02-14",
      "amount": 1000,
      "title": "Oil",
      "month": "February",
      "cat": "Bike"
    },
    {
      "id": "o32",
      "type": "out",
      "date": "2026-02-18",
      "amount": 1000,
      "title": "Expense",
      "month": "March",
      "cat": "Personal Expense"
    },
    {
      "id": "o33",
      "type": "out",
      "date": "2026-02-21",
      "amount": 2000,
      "title": "1850 of headlight",
      "month": "March",
      "cat": "Bike"
    },
    {
      "id": "o34",
      "type": "out",
      "date": "2026-02-27",
      "amount": 900,
      "title": "iftar+",
      "month": "March",
      "cat": "Personal Expense"
    },
    {
      "id": "o35",
      "type": "out",
      "date": "2026-03-05",
      "amount": 12000,
      "title": "Home",
      "month": "March",
      "cat": "Home"
    },
    {
      "id": "o36",
      "type": "out",
      "date": "2026-03-11",
      "amount": 3666,
      "title": "Engine oil",
      "month": "March",
      "cat": "Bike"
    },
    {
      "id": "o37",
      "type": "out",
      "date": "2026-03-12",
      "amount": 2300,
      "title": "Ammu medicine",
      "month": "March",
      "cat": "Home"
    },
    {
      "id": "o38",
      "type": "out",
      "date": "2026-03-14",
      "amount": 2629,
      "title": "date+ salami",
      "month": "March",
      "cat": "Mahu"
    },
    {
      "id": "o39",
      "type": "out",
      "date": "2026-03-19",
      "amount": 400,
      "title": "Salami",
      "month": "March",
      "cat": "Personal Expense"
    },
    {
      "id": "o40",
      "type": "out",
      "date": "2026-03-22",
      "amount": 2500,
      "title": "Date",
      "month": "March",
      "cat": "Mahu"
    },
    {
      "id": "o41",
      "type": "out",
      "date": "2026-03-19",
      "amount": 7250,
      "title": "Bike accident",
      "month": "March",
      "cat": "Bike"
    },
    {
      "id": "o42",
      "type": "out",
      "date": "2026-04-22",
      "amount": 1200,
      "title": "oil",
      "month": "April",
      "cat": "Bike"
    },
    {
      "id": "o43",
      "type": "out",
      "date": "2026-05-01",
      "amount": 2800,
      "title": "date",
      "month": "May",
      "cat": "Mahu"
    },
    {
      "id": "o44",
      "type": "out",
      "date": "2026-04-07",
      "amount": 10000,
      "title": "Home",
      "month": "April",
      "cat": "Home"
    },
    {
      "id": "o45",
      "type": "out",
      "date": "2026-05-03",
      "amount": 10000,
      "title": "Home",
      "month": "May",
      "cat": "Home"
    },
    {
      "id": "o46",
      "type": "out",
      "date": "2026-05-04",
      "amount": 3000,
      "title": "Claud",
      "month": "May",
      "cat": "Personal Expense"
    },
    {
      "id": "o47",
      "type": "out",
      "date": "2026-05-27",
      "amount": 18000,
      "title": "Qurbani",
      "month": "May",
      "cat": "Home"
    },
    {
      "id": "o48",
      "type": "out",
      "date": "2026-05-29",
      "amount": 1300,
      "title": "Date",
      "month": "May",
      "cat": "Mahu"
    },
    {
      "id": "o49",
      "type": "out",
      "date": "2026-06-01",
      "amount": 10000,
      "title": "Home",
      "month": "June",
      "cat": "Home"
    }
  ],
  "cats": {
    "inc": [
      "Ahad",
      "Freelance",
      "Side Income",
      "KPMG"
    ],
    "out": [
      "Personal Expense",
      "Home",
      "Firm",
      "Mahu",
      "Miscellaneous",
      "Bike",
      "CA"
    ]
  },
  "rate": 90,
  "goals": [
    {
      "name": "Cash",
      "planned": "50000",
      "acquired": "",
      "year": "29000-6000-1000-5000-3000",
      "note": "",
      "usd": false
    },
    {
      "name": "Brac",
      "planned": "150000",
      "acquired": "50000+32000+8000+10000+10000+4500+9000+16000+5000-34300",
      "year": "",
      "note": "",
      "usd": false
    },
    {
      "name": "iHarvest",
      "planned": "34300+17300",
      "acquired": "",
      "year": "",
      "note": "",
      "usd": false
    },
    {
      "name": "Receivables",
      "planned": "5000+23250+3000",
      "acquired": "",
      "year": "",
      "note": "5k Rakib, 23250 from aman bhai+3k raisa",
      "usd": false
    },
    {
      "name": "Payables",
      "planned": "",
      "acquired": "",
      "year": "",
      "note": "",
      "usd": false
    },
    {
      "name": "Dollar",
      "planned": "650+500",
      "acquired": "",
      "year": "",
      "note": "",
      "usd": true
    }
  ],
  "inv": {
    "title": "3 Lakh Sanchaypatra (Ammu 2nd)",
    "start": "2025-04-16",
    "planned": "2622*12*3",
    "pays": [
      {
        "amt": 8763,
        "got": true
      },
      {
        "amt": 8713,
        "got": true
      },
      {
        "amt": 8763,
        "got": true
      },
      {
        "amt": 8302,
        "got": true
      },
      {
        "amt": 8797,
        "got": true
      },
      {
        "amt": 8850,
        "got": true
      },
      {
        "amt": 8763,
        "got": true
      },
      {
        "amt": null,
        "got": false
      },
      {
        "amt": null,
        "got": false
      },
      {
        "amt": null,
        "got": false
      },
      {
        "amt": null,
        "got": false
      },
      {
        "amt": null,
        "got": false
      }
    ]
  }
};
