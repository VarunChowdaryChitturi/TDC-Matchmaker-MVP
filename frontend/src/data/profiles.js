const firstNamesMale = [
  "Atharv",
  "Varun",
  "Rahul",
  "Arjun",
  "Rohit",
  "Karan",
  "Vikram",
  "Aman",
  "Harsh",
  "Abhishek",
  "Rohan",
  "Aarav",
  "Aditya",
  "Siddharth",
  "Nikhil"
];

const firstNamesFemale = [
  "Shimpi",
  "Arpitha",
  "Aditi",
  "Priya",
  "Ananya",
  "Sneha",
  "Kavya",
  "Pooja",
  "Aisha",
  "Riya",
  "Neha",
  "Meera",
  "Divya",
  "Vaishnavi",
  "Shalini"
];

const lastNames = [
  "Sharma",
  "Reddy",
  "Patel",
  "Iyer",
  "Nair",
  "Chowdary",
  "Gupta",
  "Joshi",
  "Rao",
  "Mehta"
];

const cities = [
  "Chennai",
  "Hyderabad",
  "Bangalore",
  "Mumbai",
  "Pune",
  "Delhi"
];

const companies = [
  "Infosys",
  "TCS",
  "Google",
  "Microsoft",
  "Amazon",
  "Wipro"
];

const religions = [
  "Hindu",
  "Christian",
  "Muslim",
  "Sikh"
];

const educations = [
  "B.Tech",
  "MBA",
  "M.Tech",
  "B.Com",
  "CA"
];

const languagePool = [
  ["English", "Hindi"],
  ["English", "Telugu"],
  ["English", "Tamil"],
  ["English", "Kannada"],
  ["English", "Malayalam"]
];

const profiles = [];

for (let i = 1; i <= 200; i++) {
  const isMale = i <= 100;

  const names = isMale
    ? firstNamesMale
    : firstNamesFemale;

  profiles.push({
    id: i,

    firstName:
      names[
        Math.floor(
          Math.random() * names.length
        )
      ],

    lastName:
      lastNames[
        Math.floor(
          Math.random() * lastNames.length
        )
      ],

    gender: isMale
      ? "Male"
      : "Female",

    age:
      Math.floor(Math.random() * 10) + 24,

    city:
      cities[
        Math.floor(
          Math.random() * cities.length
        )
      ],

    company:
      companies[
        Math.floor(
          Math.random() * companies.length
        )
      ],

    income:
      Math.floor(Math.random() * 25) + 5,

    height: isMale
      ? Math.floor(Math.random() * 15) + 168
      : Math.floor(Math.random() * 15) + 152,

    religion:
      religions[
        Math.floor(
          Math.random() * religions.length
        )
      ],

    education:
      educations[
        Math.floor(
          Math.random() * educations.length
        )
      ],

    languages:
      languagePool[
        Math.floor(
          Math.random() *
            languagePool.length
        )
      ],

    wantKids:
      Math.random() > 0.3
        ? "Yes"
        : "No",

    openToRelocate:
      Math.random() > 0.5
        ? "Yes"
        : "No",

    openToPets:
      ["Yes", "No", "Maybe"][
        Math.floor(Math.random() * 3)
      ]
  });
}

export default profiles;