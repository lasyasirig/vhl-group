// YOUR PROJECTS. Copy a { ... } block to add one. Each id must be different.
// type: residential, commercial or infrastructure (used by the filter buttons)
// Photos go in the images folder. The first one is the cover.
const PROJECTS = [1,2,3,4,5,6].map(n => ({
  id: "project-" + n,
  name: "Project name " + n,
  type: ["residential","commercial","infrastructure"][(n-1) % 3],
  location: "Location",
  year: "Year",
  area: "Area in sq. ft.",
  status: "Completed or ongoing",
  summary: "Describe the project: what the client needed, what you built and any challenge you solved.",
  photos: ["project-1.svg","project-2.svg","project-3.svg"].map((_,i,a) => a[(n-1+i) % 3])
}));

// Once you have real projects, you can replace everything above with a plain list:
// const PROJECTS = [
//   { id:"green-villa", name:"Green Villa", type:"residential", location:"Kanpur", year:"2025",
//     area:"3,200 sq. ft.", status:"Completed", summary:"...", photos:["villa-1.jpg","villa-2.jpg"] },
// ];
