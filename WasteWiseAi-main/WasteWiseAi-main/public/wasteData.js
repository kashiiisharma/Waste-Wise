// Database of waste types, disposal methods, and environmental impacts
export const wasteItems = [
    {
      id: 1,
      name: "Plastic Water Bottle",
      category: "plastic",
      image: "https://images.pexels.com/photos/3194471/pexels-photo-3194471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "Recycle in plastic recycling bin",
        "Remove cap and label for better recycling",
        "Crush to save space in recycling bin"
      ],
      environmentalImpact: {
        level: 80, // 0-100, higher = worse impact
        description: "Plastic bottles take up to 450 years to decompose and can release microplastics into water bodies. The production of plastic bottles requires significant oil resources.",
        text: "Plastic bottles are a significant environmental concern due to their long decomposition time, potential to leach chemicals, and contribution to ocean pollution."
      },
      alternatives: [
        "Use a reusable water bottle",
        "Install a water filter at home",
        "Use glass bottles for storing water"
      ]
    },
    {
      id: 2,
      name: "Aluminum Can",
      category: "metal",
      image: "https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "Rinse and place in metal recycling bin",
        "Crush to save space (optional)",
        "Keep labels on - they will be removed during recycling"
      ],
      environmentalImpact: {
        level: 60,
        description: "Aluminum mining and production is energy-intensive, but aluminum can be recycled infinitely with minimal quality loss. Recycling aluminum uses 95% less energy than producing new aluminum.",
        text: "While aluminum production has a high initial environmental cost, its infinite recyclability makes it more sustainable than many alternatives when properly recycled."
      },
      alternatives: [
        "Use reusable drink containers",
        "Buy beverages in larger containers to reduce overall packaging",
        "Use aluminum packaging over plastic when possible (it's more likely to be recycled)"
      ]
    },
    {
      id: 3,
      name: "Paper Coffee Cup",
      category: "paper",
      image: "https://images.pexels.com/photos/3645453/pexels-photo-3645453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "Most paper cups are NOT recyclable due to plastic lining",
        "Check if your local facility accepts polycoated paper cups",
        "Remove plastic lid and place in plastic recycling",
        "Dispose of cup in general waste unless specifically accepted for recycling"
      ],
      environmentalImpact: {
        level: 75,
        description: "Paper coffee cups typically have a plastic lining that makes them difficult to recycle. Most end up in landfills despite appearing recyclable. The production also requires tree harvesting and chemical processing.",
        text: "Despite looking eco-friendly, most paper coffee cups are not recyclable and contribute significantly to daily waste. Over 16 billion paper cups are used for coffee annually worldwide."
      },
      alternatives: [
        "Use a reusable coffee mug",
        "Request ceramic mugs when dining in",
        "Try cups made from compostable materials if reusable isn't an option"
      ]
    },
    {
      id: 4,
      name: "Glass Bottle",
      category: "glass",
      image: "https://images.pexels.com/photos/4940731/pexels-photo-4940731.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "Rinse and place in glass recycling bin",
        "Remove any non-glass components (plastic caps, metal rings)",
        "No need to remove labels - they burn off during recycling"
      ],
      environmentalImpact: {
        level: 40,
        description: "Glass is made from natural materials (sand, soda ash, limestone) and can be recycled infinitely without quality loss. However, it's heavy to transport (increasing emissions) and requires high heat for production and recycling.",
        text: "Glass is environmentally friendly when recycled properly, as it can be reused indefinitely. However, manufacturing and transporting glass has a higher carbon footprint than some alternatives."
      },
      alternatives: [
        "Reuse glass bottles and jars at home",
        "Choose products in glass packaging if they'll be properly recycled",
        "Return bottles to stores with deposit return schemes if available"
      ]
    },
    {
      id: 5,
      name: "Food Scraps",
      category: "organic",
      image: "https://images.pexels.com/photos/4751968/pexels-photo-4751968.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "Compost at home or use municipal compost collection",
        "Use a food waste disposal unit if available",
        "Avoid sending to landfill where possible"
      ],
      environmentalImpact: {
        level: 30,
        description: "When food waste goes to landfill, it decomposes anaerobically, producing methane (a potent greenhouse gas). When composted, it creates valuable soil nutrients instead.",
        text: "Food waste is a significant environmental issue not just because of disposal impacts, but also because of the wasted resources used to grow, transport, and prepare the food."
      },
      alternatives: [
        "Plan meals to reduce waste",
        "Freeze excess food before it spoils",
        "Create homemade stock from vegetable scraps"
      ]
    },
    {
      id: 6,
      name: "Batteries",
      category: "hazardous",
      image: "https://images.pexels.com/photos/163031/flensburg-battery-energy-supply-163031.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "NEVER throw in general waste",
        "Take to designated battery recycling points (often in stores)",
        "Contact local hazardous waste facility for larger quantities"
      ],
      environmentalImpact: {
        level: 90,
        description: "Batteries contain heavy metals and toxic chemicals that can leach into soil and water if improperly disposed of. Battery recycling helps recover valuable metals and prevent contamination.",
        text: "Improper battery disposal is extremely harmful to the environment, potentially contaminating soil and water sources with toxic metals like mercury, lead, and cadmium."
      },
      alternatives: [
        "Use rechargeable batteries",
        "For devices with built-in batteries, choose ones with longer lifespans",
        "Consider solar-powered alternatives for some devices"
      ]
    },
    {
      id: 7,
      name: "Smartphone",
      category: "electronic",
      image: "https://images.pexels.com/photos/9555099/pexels-photo-9555099.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "Return to manufacturer or retailer recycling program",
        "Take to e-waste recycling center",
        "Remove SIM card and wipe personal data before recycling",
        "NEVER dispose in general waste"
      ],
      environmentalImpact: {
        level: 85,
        description: "Electronics contain valuable materials (gold, silver, copper) as well as toxic components. E-waste is a growing environmental problem. Manufacturing smartphones is resource-intensive and often involves problematic mining practices.",
        text: "Smartphones and other electronics contain numerous hazardous materials and rare earth elements. Proper recycling helps recover valuable materials and prevents toxic pollution."
      },
      alternatives: [
        "Keep your phone longer by using protective cases and screen protectors",
        "Repair rather than replace when possible",
        "Consider refurbished phones when upgrading",
        "Sell or donate working phones rather than discarding them"
      ]
    },
    {
      id: 8,
      name: "Plastic Grocery Bag",
      category: "plastic",
      image: "https://images.pexels.com/photos/4021556/pexels-photo-4021556.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      disposalMethods: [
        "Return to grocery store plastic bag recycling bin",
        "Do NOT place in curbside recycling unless specifically accepted",
        "Reuse as trash bags or for other purposes before disposal"
      ],
      environmentalImpact: {
        level: 85,
        description: "Plastic bags can take up to 1,000 years to decompose and are among the most common items found in ocean debris. They can entangle marine life and break down into microplastics.",
        text: "Plastic bags are particularly problematic because they're used briefly but persist in the environment for centuries. They can clog waterways, harm wildlife, and contribute to microplastic pollution."
      },
      alternatives: [
        "Use reusable cloth grocery bags",
        "Choose paper bags if reusable isn't available",
        "Skip bags altogether for small purchases"
      ]
    }
  ];
  
  // Function to search waste items
  export function searchWasteItems(query) {
    if (!query) return wasteItems;
    
    const lowerQuery = query.toLowerCase();
    return wasteItems.filter(item => 
      item.name.toLowerCase().includes(lowerQuery) || 
      item.category.toLowerCase().includes(lowerQuery)
    );
  }
  
  // Function to filter waste items by category
  export function filterWasteItemsByCategory(category) {
    if (category === 'all') return wasteItems;
    return wasteItems.filter(item => item.category === category);
  }
  
  // Function to get a waste item by ID
  export function getWasteItemById(id) {
    return wasteItems.find(item => item.id === parseInt(id));
  }
  
  // Function to get random waste items (for simulating image recognition)
  export function getRandomWasteItem() {
    const randomIndex = Math.floor(Math.random() * wasteItems.length);
    return wasteItems[randomIndex];
  }