<!-- Save this file exactly as: index.html -->
<!-- Upload ONLY this file to your GitHub repository root -->
<!-- Then enable GitHub Pages from Settings > Pages > main branch -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Retro Vault Thrift Store</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background: #f4f4f4;
      color: #111;
    }

    header {
      height: 100vh;
      background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
      url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop') center/cover;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: white;
      padding: 20px;
    }

    .hero h1 {
      font-size: 4rem;
      margin-bottom: 20px;
    }

    .hero p {
      font-size: 1.2rem;
      max-width: 700px;
      margin: auto;
      margin-bottom: 30px;
    }

    .btn {
      background: white;
      color: black;
      padding: 14px 30px;
      border: none;
      border-radius: 10px;
      font-size: 1rem;
      cursor: pointer;
      transition: 0.3s;
    }

    .btn:hover {
      transform: scale(1.05);
    }

    section {
      padding: 80px 10%;
    }

    .section-title {
      text-align: center;
      margin-bottom: 50px;
    }

    .section-title h2 {
      font-size: 2.5rem;
      margin-bottom: 10px;
    }

    .products {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
    }

    .card {
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
      transition: 0.3s;
    }

    .card:hover {
      transform: translateY(-10px);
    }

    .card img {
      width: 100%;
      height: 300px;
      object-fit: cover;
    }

    .card-content {
      padding: 20px;
    }

    .card-content h3 {
      margin-bottom: 10px;
    }

    .price {
      font-weight: bold;
      margin-bottom: 15px;
    }

    .about {
      background: black;
      color: white;
      text-align: center;
    }

    .newsletter {
      text-align: center;
    }

    .newsletter input {
      padding: 15px;
      width: 300px;
      max-width: 90%;
      border-radius: 10px;
      border: 1px solid #ccc;
      margin-right: 10px;
    }

    footer {
      background: #111;
      color: #bbb;
      text-align: center;
      padding: 30px;
    }

    @media(max-width: 768px) {
      .hero h1 {
        font-size: 2.8rem;
      }
    }
  </style>
</head>
<body>

  <header>
    <div class="hero">
      <h1>Retro Vault</h1>
      <p>Discover vintage fashion, oversized tees, retro jackets, and unique thrifted styles.</p>
      <button class="btn">Shop Now</button>
    </div>
  </header>

  <section>
    <div class="section-title">
      <h2>Featured Products</h2>
      <p>Latest thrift drops</p>
    </div>

    <div class="products">
      <div class="card">
        <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop" alt="Jacket">
        <div class="card-content">
          <h3>Vintage Denim Jacket</h3>
          <p class="price">$28</p>
          <button class="btn">Add to Cart</button>
        </div>
      </div>

      <div class="card">
        <img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=1200&auto=format&fit=crop" alt="Tshirt">
        <div class="card-content">
          <h3>Oversized Graphic Tee</h3>
          <p class="price">$16</p>
          <button class="btn">Add to Cart</button>
        </div>
      </div>

      <div class="card">
        <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop" alt="Hoodie">
        <div class="card-content">
          <h3>Retro Hoodie</h3>
          <p class="price">$24</p>
          <button class="btn">Add to Cart</button>
        </div>
      </div>
    </div>
  </section>

  <section class="about">
    <div class="section-title">
      <h2>Why Thrift?</h2>
      <p>Sustainable fashion with unique vintage pieces.</p>
    </div>
  </section>

  <section class="newsletter">
    <div class="section-title">
      <h2>Stay Updated</h2>
      <p>Get updates about new drops and discounts.</p>
    </div>

    <input type="email" placeholder="Enter your email">
    <button class="btn">Subscribe</button>
  </section>

  <footer>
    <h3>Retro Vault</h3>
    <p>© 2026 Retro Vault Thrift Store</p>
  </footer>

</body>
</html>
