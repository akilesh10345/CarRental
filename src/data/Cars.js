
const cars = [
  {
    id: 1, name: "Mercedes-Benz S-Class", brand: "Mercedes-Benz", category: "Luxury", price: 8500,
    fuel: "Petrol", transmission: "Automatic", seats: 5, year: 2024, mileage: "11 km/l", rating: 4.9, reviews: 128,
    description: "A refined luxury sedan with a quiet cabin, rear-seat comfort and elegant styling. Made for airport pickups and weddings.",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200",
    features: ["Leather seats", "Climate control", "Premium sound", "Parking sensors"]
  },
  {
    id: 2, name: "BMW X5", brand: "BMW", category: "SUV", price: 6500,
    fuel: "Diesel", transmission: "Automatic", seats: 5, year: 2023, mileage: "13 km/l", rating: 4.8, reviews: 96,
    description: "A premium SUV that combines comfort, space and strong performance on city roads and highways.",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
    features: ["Panoramic roof", "All-wheel drive", "Reverse camera", "Cruise control"]
  },
  {
    id: 3, name: "Porsche 911", brand: "Porsche", category: "Sports", price: 12000,
    fuel: "Petrol", transmission: "Automatic", seats: 2, year: 2024, mileage: "9 km/l", rating: 4.9, reviews: 64,
    description: "A sports car with iconic design and sharp, responsive handling. Two seats, zero compromises.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
    features: ["Sport mode", "Premium audio", "Sport seats", "Navigation"]
  },
  {
    id: 4, name: "Audi A6", brand: "Audi", category: "Sedan", price: 5500,
    fuel: "Petrol", transmission: "Automatic", seats: 5, year: 2023, mileage: "12 km/l", rating: 4.7, reviews: 87,
    description: "A sophisticated sedan with modern technology and a comfortable ride for long drives.",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200",
    features: ["Virtual cockpit", "Climate control", "Parking assist", "Bluetooth"]
  },
  {
    id: 5, name: "Range Rover Sport", brand: "Land Rover", category: "SUV", price: 9500,
    fuel: "Diesel", transmission: "Automatic", seats: 5, year: 2024, mileage: "10 km/l", rating: 4.8, reviews: 72,
    description: "A luxury SUV with a spacious interior and all-terrain capability for hill trips and ghat roads.",
    image: "https://c.ndtvimg.com/2020-07/0dm9jgjg_2021-range-rover-sport_625x300_15_July_20.jpg",
    features: ["Terrain response", "Leather interior", "360 camera", "Panoramic roof"]
  },
  {
    id: 6, name: "Tesla Model 3", brand: "Tesla", category: "Electric", price: 6000,
    fuel: "Electric", transmission: "Automatic", seats: 5, year: 2024, mileage: "500 km range", rating: 4.7, reviews: 58,
    description: "A modern electric sedan with a minimalist cabin, instant acceleration and very low running costs.",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/dc/Tesla_Model_3_%282023%29_IMG_9488.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    features: ["Electric drive", "Glass roof", "Touchscreen", "Autopilot assist"]
  },
  {
    id: 7, name: "Toyota Innova Crysta", brand: "Toyota", category: "SUV", price: 3200,
    fuel: "Diesel", transmission: "Manual", seats: 7, year: 2023, mileage: "14 km/l", rating: 4.8, reviews: 214,
    description: "The family favourite. Seven comfortable seats and plenty of luggage space for temple trips and hill stations.",
    image: "https://images.overdrive.in/wp-content/odgallery/2016/05/30083_INNOVA_CRYSTA_front.jpg",
    features: ["7 seats", "Rear AC vents", "Large boot", "Touchscreen"]
  },
  {
    id: 8, name: "Mahindra Thar", brand: "Mahindra", category: "SUV", price: 3500,
    fuel: "Diesel", transmission: "Manual", seats: 4, year: 2024, mileage: "15 km/l", rating: 4.6, reviews: 143,
    description: "A rugged 4x4 with a removable top. Great for Valparai, Ooty and anywhere the road gets rough.",
    image: "https://images.unsplash.com/photo-1723306975792-f5a053a59dd3?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    features: ["4x4 drive", "Convertible top", "Touchscreen", "Hill descent control"]
  },
  {
    id: 9, name: "Hyundai Creta", brand: "Hyundai", category: "SUV", price: 2800,
    fuel: "Petrol", transmission: "Automatic", seats: 5, year: 2024, mileage: "16 km/l", rating: 4.6, reviews: 176,
    description: "A comfortable compact SUV that's easy to drive in the city and relaxed on the highway.",
    image: "https://img.gaadicdn.com/images/carexteriorimages/930x620/Hyundai/Creta/8667/1751535724464/exterior-image-172.jpg",
    features: ["Panoramic sunroof", "Ventilated seats", "Rear camera", "Wireless charging"]
  },
  {
    id: 10, name: "Maruti Suzuki Swift", brand: "Maruti Suzuki", category: "Budget", price: 1500,
    fuel: "Petrol", transmission: "Manual", seats: 5, year: 2023, mileage: "22 km/l", rating: 4.4, reviews: 301,
    description: "Small, light and very fuel efficient. The easiest way to get around town on a budget.",
    image: "https://dvps8uz7lyvra.cloudfront.net/wp-content/uploads/Maruti-Swift-Specifications-653x435.jpg",
    features: ["Touchscreen", "Bluetooth", "Power windows", "Dual airbags"]
  },
  {
    id: 11, name: "Hyundai i20", brand: "Hyundai", category: "Budget", price: 1700,
    fuel: "Petrol", transmission: "Manual", seats: 5, year: 2024, mileage: "20 km/l", rating: 4.5, reviews: 189,
    description: "A stylish hatchback with a well-equipped cabin and a smooth ride for daily use.",
    image: " https://cdn-s3.autocarindia.com/hyundai/i20/_AAB7144.JPG?w=728&q=75&fm=auto",
    features: ["Sunroof", "Touchscreen", "Rear camera", "Cruise control"]
  },
  {
    id: 12, name: "Honda City", brand: "Honda", category: "Sedan", price: 2600,
    fuel: "Petrol", transmission: "Automatic", seats: 5, year: 2024, mileage: "17 km/l", rating: 4.7, reviews: 158,
    description: "A smooth, spacious sedan known for comfort, a big boot and a refined engine.",
    image: "https://i.pinimg.com/736x/2e/5b/61/2e5b612016a5a469205e33c613fe32ac.jpg",
    features: ["Sunroof", "Lane watch camera", "Climate control", "Alexa support"]
  },
  {
    id: 13, name: "Tata Nexon EV", brand: "Tata", category: "Electric", price: 3000,
    fuel: "Electric", transmission: "Automatic", seats: 5, year: 2024, mileage: "400 km range", rating: 4.5, reviews: 97,
    description: "An easy, quiet electric SUV. Quick to charge and cheap to run for city and short trips.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTELWiRLLnsKADP9uKzamiED4dvHwDlvQbTcAGAxX6CY7DfbFLdNXNuxah9&s=10",
    features: ["Fast charging", "Sunroof", "Touchscreen", "Regenerative braking"]
  },
  {
    id: 14, name: "Ford Mustang GT", brand: "Ford", category: "Sports", price: 11000,
    fuel: "Petrol", transmission: "Automatic", seats: 4, year: 2023, mileage: "8 km/l", rating: 4.8, reviews: 41,
    description: "V8 muscle with a deep exhaust note and classic looks. Built for weekend drives.",
    image: "https://www.spinny.com/blog/wp-content/uploads/2024/07/Ford-Mustang-Dark-Horse-jpg.webp",
    features: ["5.0L V8 engine", "Launch control", "Premium audio", "Convertible-ready"]
  }
];

export default cars;
