// YOUR PROJECTS. Copy a { ... } block to add one. Each id must be different.
// type: residential, commercial or infrastructure (used by the filter buttons)
// Photos go in the images folder. The first one is the cover.
// lat and lng place the map pin. In Google Maps, right-click a site to copy them.
// The six below are SAMPLE positions. Replace them with your real sites.
const SAMPLE = [["Whitefield",12.9698,77.7500],["Jayanagar",12.9250,77.5938],["Yelahanka",13.1007,77.5963],
                ["Electronic City",12.8452,77.6602],["Kengeri",12.9177,77.4838],["Devanahalli",13.2437,77.7172]];
const PROJECTS = [1,2,3,4,5,6].map(n => ({
  id: "project-" + n,
  name: "Project name " + n,
  type: ["residential","commercial","infrastructure"][(n-1) % 3],
  location: "Sample: " + SAMPLE[n-1][0],
  lat: SAMPLE[n-1][1],
  lng: SAMPLE[n-1][2],
  year: "Year",
  area: "Area in sq. ft.",
  status: "Completed or ongoing",
  summary: "Describe the project: what the client needed, what you built and any challenge you solved.",
  photos: ["project-1.svg","project-2.svg","project-3.svg"].map((_,i,a) => a[(n-1+i) % 3])
}));

// Once you have real projects, you can replace everything above with a plain list:
// const PROJECTS = [
//   { id:"green-villa", name:"Green Villa", type:"residential", location:"Whitefield", lat:12.9698, lng:77.7500, year:"2025",
//     area:"3,200 sq. ft.", status:"Completed", summary:"...", photos:["villa-1.jpg","villa-2.jpg"] },
// ];
