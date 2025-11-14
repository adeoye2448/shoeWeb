import React from "react";

export default function Shoe() {
  const shoes = [
  {
    id: 1,
    name: "Nike Air Force 1",
    price: 120,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    name: "Nike Air Max Plus",
    price: 160,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 3,
    name: "Adidas Ultraboost",
    price: 180,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNob2V8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 4,
    name: "Adidas Superstar",
    price: 95,
    image: "https://media.istockphoto.com/id/1303978937/photo/white-sneaker-on-a-blue-gradient-background-mens-fashion-sport-shoe-sneakers-lifestyle.webp?a=1&b=1&s=612x612&w=0&k=20&c=ULRau7DB-Wrr9i0GZbQoDXSDjDRDc4H-hfIFWgL5PIY="
  },
  {
    id: 5,
    name: "Vans Old Skool",
    price: 70,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNuZWFrZXJ8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 6,
    name: "Vans Sk8-Hi",
    price: 80,
    image: "https://images.unsplash.com/flagged/photo-1556637640-2c80d3201be8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c25lYWtlcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 7,
    name: "Converse All Star",
    price: 65,
    image: "https://images.unsplash.com/photo-1575456456278-936c89ccdb7b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cnVubmluZyUyMHNob2V8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 8,
    name: "Nike Running Zoom",
    price: 140,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHJ1bm5pbmclMjBzaG9lfGVufDB8fDB8fHww"
  },
  {
    id: 9,
    name: "New Balance 574",
    price: 110,
    image: "https://images.unsplash.com/photo-1521774971864-62e842046145?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHNuZWFrZXJ8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 10,
    name: "New Balance 327",
    price: 100,
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3"
  },
  {
    id: 11,
    name: "Puma RS-X",
    price: 125,
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHNuZWFrZXJ8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 12,
    name: "Puma Suede Classic",
    price: 90,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
  },
  {
    id: 13,
    name: "Reebok Classic Leather",
    price: 85,
    image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546"
  },
  {
    id: 14,
    name: "Jordan 1 Retro",
    price: 250,
    image: "https://images.unsplash.com/photo-1704951108136-0153f403c5cb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHNuZWFrZXJ8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 15,
    name: "Jordan 4 Fire Red",
    price: 320,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNuZWFrZXJ8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 16,
    name: "Yeezy Boost 350",
    price: 300,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNob2V8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 17,
    name: "Nike Dunk Low",
    price: 150,
    image: "https://images.unsplash.com/photo-1579446565308-427218a2c60e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZvb3R3ZWFyfGVufDB8fDB8fHww"
  },
  {
    id: 18,
    name: "Nike Blazer Mid",
    price: 110,
    image: "https://images.unsplash.com/photo-1556774687-0e2fdd0116c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZvb3R3ZWFyfGVufDB8fDB8fHww"
  },
  {
    id: 19,
    name: "Asics Gel Nimbus",
    price: 140,
    image: "https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZvb3R3ZWFyfGVufDB8fDB8fHww"
  },
  {
    id: 20,
    name: "Salomon XT-6",
    price: 200,
    image: "https://images.unsplash.com/photo-1617606002806-94e279c22567?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHNob2V8ZW58MHx8MHx8fDA%3D"
  }
];

  return (
    <div className="shoe">
      <h1 className="shoe-head">Shoes Section</h1>
      <div className="shoe-arr">
        {shoes.map((shoe) => (
          <div key={shoe.id} className="card">
            <img src={shoe.image} alt={shoe.name} />
            <h3>{shoe.name}</h3>
            <p>₦{shoe.price}</p>
            <button className="buy">Buy</button>
          </div>
        ))}
      </div>
    </div>
  );
}
