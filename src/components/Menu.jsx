import React, { useState } from "react";
import "./Menu.css";

function Menu() {
  // State to manage which category is visible
  const [activeCategory, setActiveCategory] = useState("sandwiches");

  // Switch function
  const switchCategory = (categoryName) => {
    setActiveCategory(categoryName);
  };

  const addToCart = (name, price) => {
    let cart = JSON.parse(localStorage.getItem("cart") || "[]");

    // Check agar item pehle se hai to quantity barha do
    const existingItemIndex = cart.findIndex((item) => item.name === name);
    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // YE LINE ZAROORI HAI: Ye event trigger karega
    window.dispatchEvent(new Event("storage"));
    alert(`${name} added!`);
  };

  return (
    <>
      <section id="menu" className="menu-section">
        <h2 className="section-title">Our Menu</h2>

        <div className="menu-categories">
          <h3
            className={`category-title ${
              activeCategory === "starters" ? "active" : ""
            }`}
            onClick={() => switchCategory("starters")}
          >
            Starters
          </h3>
          <h3
            className={`category-title ${
              activeCategory === "sandwiches" ? "active" : ""
            }`}
            onClick={() => switchCategory("sandwiches")}
          >
            Sandwiches
          </h3>
          <h3
            className={`category-title ${
              activeCategory === "drinks" ? "active" : ""
            }`}
            onClick={() => switchCategory("drinks")}
          >
            Drinks
          </h3>
        </div>

        <div className="menu-container">
          {/* --- SANDWICHES SECTION --- */}
          {activeCategory === "sandwiches" && (
            <div
              className="menu-grid category-sandwiches"
              style={{ display: "grid" }}
            >
              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=600&q=80"
                  alt="Classic Dagwood"
                />
                <div className="menu-item-content">
                  <h3>Classic Dagwood</h3>
                  <p>
                    Multiple layers of premium meats, cheeses, and fresh
                    vegetables
                  </p>
                  <div className="price">$12.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Classic Dagwood", 12.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?w=600&q=80"
                  alt="Veggie Delight"
                />
                <div className="menu-item-content">
                  <h3>Veggie Delight</h3>
                  <p>Fresh vegetables, hummus, and our special herb dressing</p>
                  <div className="price">$10.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Veggie Delight", 10.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1628191010210-a59de33e5941?w=600&q=80"
                  alt="Spicy Italian"
                />
                <div className="menu-item-content">
                  <h3>Spicy Italian</h3>
                  <p>Italian meats, provolone cheese, and spicy peppers</p>
                  <div className="price">$11.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Spicy Italian", 11.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1621800043295-a73fe2f76e2c?w=600&q=80"
                  alt="Mediterranean"
                />
                <div className="menu-item-content">
                  <h3>Mediterranean</h3>
                  <p>
                    Feta cheese, olives, cucumber, and Mediterranean dressing
                  </p>
                  <div className="price">$11.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Mediterranean", 11.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=600&q=80"
                  alt="Club Supreme"
                />
                <div className="menu-item-content">
                  <h3>Club Supreme</h3>
                  <p>Triple-decker with turkey, bacon, lettuce, and tomato</p>
                  <div className="price">$13.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Club Supreme", 13.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1550507992-eb63ffee0847?w=600&q=80"
                  alt="Chicken Avocado"
                />
                <div className="menu-item-content">
                  <h3>Chicken Avocado</h3>
                  <p>Grilled chicken, fresh avocado, and chipotle mayo</p>
                  <div className="price">$12.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Chicken Avocado", 12.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?w=600&q=80"
                  alt="Tuna Melt"
                />
                <div className="menu-item-content">
                  <h3>Tuna Melt</h3>
                  <p>House-made tuna salad with melted cheddar cheese</p>
                  <div className="price">$11.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Tuna Melt", 11.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1513442542250-854d436a73f2?w=600&q=80"
                  alt="Philly Cheese Steak"
                />
                <div className="menu-item-content">
                  <h3>Philly Cheese Steak</h3>
                  <p>Sliced beef, grilled onions, and melted provolone</p>
                  <div className="price">$13.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Philly Cheese Steak", 13.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* --- STARTERS SECTION --- */}
          {activeCategory === "starters" && (
            <div
              className="menu-grid category-starters"
              style={{ display: "grid" }}
            >
              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1619096252214-ef06c45683e3?w=600&q=80"
                  alt="Garlic Bread"
                />
                <div className="menu-item-content">
                  <h3>Garlic Bread</h3>
                  <p>Toasted bread with garlic butter and herbs</p>
                  <div className="price">$4.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Garlic Bread", 4.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1613844237701-8f3664fc2eff?w=600&q=80"
                  alt="Soup of the Day"
                />
                <div className="menu-item-content">
                  <h3>Soup of the Day</h3>
                  <p>Fresh homemade soup served with crackers</p>
                  <div className="price">$5.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Soup of the Day", 5.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1512852939750-1305098529bf?w=600&q=80"
                  alt="Caesar Salad"
                />
                <div className="menu-item-content">
                  <h3>Caesar Salad</h3>
                  <p>Crisp romaine, parmesan, croutons, and Caesar dressing</p>
                  <div className="price">$7.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Caesar Salad", 7.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1623238913973-21e45cced554?w=600&q=80"
                  alt="Potato Wedges"
                />
                <div className="menu-item-content">
                  <h3>Potato Wedges</h3>
                  <p>Seasoned potato wedges with dipping sauce</p>
                  <div className="price">$5.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Potato Wedges", 5.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* --- DRINKS SECTION --- */}
          {activeCategory === "drinks" && (
            <div
              className="menu-grid category-drinks"
              style={{ display: "grid" }}
            >
              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80"
                  alt="Chocolate Shake"
                />
                <div className="menu-item-content">
                  <h3>Chocolate Shake</h3>
                  <p>Rich chocolate milkshake topped with whipped cream</p>
                  <div className="price">$5.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Chocolate Shake", 5.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&q=80"
                  alt="Strawberry Shake"
                />
                <div className="menu-item-content">
                  <h3>Strawberry Shake</h3>
                  <p>Fresh strawberry milkshake with whipped cream</p>
                  <div className="price">$5.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Strawberry Shake", 5.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&q=80"
                  alt="Vanilla Shake"
                />
                <div className="menu-item-content">
                  <h3>Vanilla Shake</h3>
                  <p>Classic vanilla milkshake with whipped cream</p>
                  <div className="price">$5.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Vanilla Shake", 5.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1624781740834-fbfbf5fd221a?w=600&q=80"
                  alt="Oreo Shake"
                />
                <div className="menu-item-content">
                  <h3>Oreo Shake</h3>
                  <p>Creamy milkshake blended with Oreo cookies</p>
                  <div className="price">$6.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Oreo Shake", 6.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&q=80"
                  alt="Fresh Lemonade"
                />
                <div className="menu-item-content">
                  <h3>Fresh Lemonade</h3>
                  <p>Homemade lemonade with fresh lemons</p>
                  <div className="price">$3.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Fresh Lemonade", 3.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="menu-item">
                <img
                  src="https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=600&q=80"
                  alt="Iced Tea"
                />
                <div className="menu-item-content">
                  <h3>Iced Tea</h3>
                  <p>Fresh brewed iced tea, sweetened or unsweetened</p>
                  <div className="price">$3.99</div>
                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart("Iced Tea", 3.99)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Menu;
