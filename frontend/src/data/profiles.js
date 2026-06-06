const firstNamesMale = [
  "Rahul",
  "Arjun",
  "Rohit",
  "Karan",
  "Vikram",
  "Aman",
  "Varun",
  "Sandeep",
  "Harsh",
  "Abhishek"
];

const firstNamesFemale = [
  "Priya",
  "Ananya",
  "Sneha",
  "Kavya",
  "Pooja",
  "Aisha",
  "Riya",
  "Neha",
  "Meera",
  "Divya"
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

const profiles = [];

for (let i = 1; i <= 200; i++) {
  const isMale = i <= 100;

  const names = isMale
    ? firstNamesMale
    : firstNamesFemale;

  const name =
    names[Math.floor(Math.random() * names.length)];

  profiles.push({
    id: i,

    firstName: name,

    lastName: "Sharma",

    gender: isMale ? "Male" : "Female",

    age: Math.floor(Math.random() * 10) + 24,

    city:
      cities[
        Math.floor(Math.random() * cities.length)
      ],

    company:
      companies[
        Math.floor(Math.random() * companies.length)
      ],

    income:
      Math.floor(Math.random() * 25) + 5,

    height:
      isMale
        ? Math.floor(Math.random() * 15) + 168
        : Math.floor(Math.random() * 15) + 152,

    wantKids:
      Math.random() > 0.5 ? "Yes" : "No",

    openToRelocate:
      Math.random() > 0.5 ? "Yes" : "No"
  });
}

export default profiles;