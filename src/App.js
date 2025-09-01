import { useState } from "react";

< !DOCTYPE html >
  <html lang="en">
    <head>
      <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Clothing Finder</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');

            body {
              font - family: 'Roboto', sans-serif;
            background: #f7f7f7;
            margin: 0;
            padding: 0;
    }

            .container {
              max - width: 800px;
            margin: 50px auto;
            padding: 0 20px;
    }

            h1 {
              text - align: center;
            color: #333;
            margin-bottom: 40px;
    }

            .search-bar {
              display: flex;
            background: #fff;
            border-radius: 30px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            overflow: hidden;
            margin-bottom: 30px;
    }

            .search-bar input, .search-bar select {
              border: none;
            padding: 15px 20px;
            font-size: 16px;
            outline: none;
    }

            .search-bar input {
              flex: 1;
    }

            .search-bar select {
              border - left: 1px solid #eee;
            background: #f9f9f9;
            cursor: pointer;
    }

            .products {
              display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 20px;
    }

            .product-card {
              background: #fff;
            border-radius: 15px;
            box-shadow: 0 3px 10px rgba(0,0,0,0.1);
            overflow: hidden;
            text-align: center;
            transition: transform 0.2s;
    }

            .product-card:hover {
              transform: translateY(-5px);
    }

            .product-card img {
              width: 100%;
            height: 180px;
            object-fit: cover;
    }

            .product-card h2 {
              font - size: 16px;
            margin: 10px 0 5px;
            color: #333;
    }

            .product-card p {
              margin: 0 0 10px;
            color: #666;
    }

          </style>
        </head>
        <body>

          <div class="container">
            <h1>Clothing Finder</h1>
            <div class="search-bar">
              <input type="text" id="searchInput" placeholder="Search for items...">
                <select id="colorFilter">
                  <option value="">Any Color</option>
                  <option value="white">White</option>
                  <option value="black">Black</option>
                  <option value="blue">Blue</option>
                </select>
                <select id="materialFilter">
                  <option value="">Any Material</option>
                  <option value="cotton">Cotton</option>
                  <option value="polyester">Polyester</option>
                  <option value="silk">Silk</option>
                </select>
            </div>

            <div class="products" id="productsContainer">
              <!-- Product cards will go here -->
            </div>
          </div>

          <script>
            const products = [
            {name: "White Cotton Tank Top", color: "white", material: "cotton", price: "$20", image: "https://via.placeholder.com/300x300?text=Tank+Top" },
            {name: "Black Polyester Hoodie", color: "black", material: "polyester", price: "$35", image: "https://via.placeholder.com/300x300?text=Hoodie" },
            {name: "Blue Silk Blouse", color: "blue", material: "silk", price: "$45", image: "https://via.placeholder.com/300x300?text=Blouse" },
            ];

            const container = document.getElementById('productsContainer');
            const searchInput = document.getElementById('searchInput');
            const colorFilter = document.getElementById('colorFilter');
            const materialFilter = document.getElementById('materialFilter');

            function displayProducts() {
      const query = searchInput.value.toLowerCase();
            const color = colorFilter.value;
            const material = materialFilter.value;

            container.innerHTML = '';

      const filtered = products.filter(p =>
            p.name.toLowerCase().includes(query) &&
            (color ? p.color === color : true) &&
            (material ? p.material === material : true)
            );

            if(filtered.length === 0) {
              container.innerHTML = '<p>No results found.</p>';
      } else {
              filtered.forEach(p => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <h2>${p.name}</h2>
            <p>${p.price}</p>
          `;
                container.appendChild(card);
              });
      }
    }

            searchInput.addEventListener('input', displayProducts);
            colorFilter.addEventListener('change', displayProducts);
            materialFilter.addEventListener('change', displayProducts);

            displayProducts();
          </script>

        </body>
      </html>
