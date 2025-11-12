import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// Color scheme
const Colors = {
  primary: "#2D4F3F",      // Dark green - main brand color
  secondary: "#D4AF37",    // Gold - accents
  accent: "#8B4513",       // Brown - complementary
  background: "#F8F5F0",   // Cream - background
  surface: "#FFFFFF",      // White - cards/surfaces
  text: "#2C3E50",         // Dark blue-gray - primary text
  textLight: "#7F8C8D",    // Gray - secondary text
  error: "#E74C3C",        // Red - errors
  success: "#27AE60",      // Green - success
  warning: "#F39C12",      // Orange - warnings
  border: "#BDC3C7",       // Light gray - borders
  dark: "#1A1A1A",         // Almost black - dark elements
};

const PlaceholderImage = ({ style }) => {
  return (
    <View style={[style, styles.imagePlaceholder]}>
      <Text style={styles.placeholderText}>IMAGE</Text>
    </View>
  );
};

// Initial menu data
const initialMenuData = {
  "Starters": [
    { id: "1", name: "Butternut Sage Soup", price: 80, description: "Creamy butternut squash soup with fresh sage" },
    { id: "2", name: "Grilled Octopus", price: 120, description: "Tender octopus with olive oil and herbs" },
    { id: "3", name: "Garlic Snails", price: 100, description: "Escargot in garlic herb butter" },
    { id: "4", name: "Sticky Wings", price: 60, description: "Crispy chicken wings with sweet glaze" },
    { id: "5", name: "Steamed Bao Buns", price: 80, description: "Soft bao buns with savory filling" },
  ],
  "Mains": [
    { id: "6", name: "Chicken & Vegetables", price: 180, description: "Grilled chicken with seasonal vegetables" },
    { id: "7", name: "Grilled Ribeye Steak", price: 220, description: "Prime ribeye with herb butter" },
    { id: "8", name: "Pan-Seared Duck Breast", price: 280, description: "Duck breast with crispy potatoes" },
    { id: "9", name: "Fresh Vegetable Salad", price: 120, description: "Seasonal greens with light dressing" }, 
    { id: "10", name: "Seafood Pasta", price: 220, description: "Fresh seafood in tomato basil sauce" }, 
  ],
  "Desserts": [
    { id: "11", name: "Brownie with Vanilla Ice Cream", price: 80, description: "Warm chocolate brownie à la mode" },
    { id: "12", name: "New York Cheesecake", price: 90, description: "Classic creamy cheesecake" },
    { id: "13", name: "Chocolate Boom", price: 100, description: "Decadent chocolate explosion" },
    { id: "14", name: "Chocolate Cracker Mousse", price: 110, description: "Light mousse with crispy layers" },
    { id: "15", name: "Waffle with Ice Cream", price: 95, description: "Belgian waffle with premium ice cream" },
  ],
  "Beverages": [
    { id: "16", name: "Cherry Delight", price: 80, description: "Refreshing cherry cocktail" },
    { id: "17", name: "Gin & Tonic", price: 120, description: "Classic gin with premium tonic" },
    { id: "18", name: "Fresh Orange Juice", price: 60, description: "Freshly squeezed orange juice" },
    { id: "19", name: "Red Wine Selection", price: 100, description: "House red wine by the glass" },
    { id: "20", name: "White Wine Selection", price: 100, description: "House white wine by the glass" },
  ]
};

export default function App() {
  const [page, setPage] = useState("landing"); 
  const [form, setForm] = useState({
    name: "",
    email: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });
  const [selectedCategory, setSelectedCategory] = useState("Starters");
  const [cart, setCart] = useState([]);
  const [menuData, setMenuData] = useState(initialMenuData);

  // New state for managing menu items
  const [newMenuItem, setNewMenuItem] = useState({
    name: "",
    price: "",
    description: "",
    category: "Starters"
  });

  const [booking, setBooking] = useState({
    date: "",
    guests: "",
    location: "",
    specialRequests: "",
  });

  const [dietary, setDietary] = useState({
    vegetarian: false,
    vegan: false,
    glutenFree: false,
    dairy: false,
    nuts: false,
    shellfish: false,
    tellMeMore: "",
  });

  const categories = Object.keys(menuData);

  // Calculate average prices for each category
  const calculateAveragePrices = () => {
    const averages = {};
    categories.forEach(category => {
      const items = menuData[category];
      if (items.length > 0) {
        const total = items.reduce((sum, item) => sum + item.price, 0);
        averages[category] = Math.round(total / items.length);
      } else {
        averages[category] = 0;
      }
    });
    return averages;
  };

  const averagePrices = calculateAveragePrices();

  const handleNext = () => {
    const { name, email, contact, password, confirmPassword } = form;

    if (!name || !email || !contact || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    setPage("menu");
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
    Alert.alert("Added to Cart", `${item.name} has been added to your cart`);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
    Alert.alert("Removed from Cart", "Item has been removed from your cart");
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const formatPrice = (price) => {
    return `R${price}`;
  };

  const handleBookNext = () => {
    const { date, guests, location } = booking;
    if (!date || !guests || !location) {
      Alert.alert("Error", "Please fill in all booking details.");
      return;
    }
    setPage("dietary");
  };

  const handleDietaryBook = () => {
    setPage("thanks");
  };

  // Add new menu item
  const handleAddMenuItem = () => {
    const { name, price, description, category } = newMenuItem;
    
    if (!name || !price || !description) {
      Alert.alert("Error", "Please fill in all menu item fields.");
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      name,
      price: parseInt(price),
      description,
    };

    const updatedMenuData = {
      ...menuData,
      [category]: [...menuData[category], newItem]
    };

    setMenuData(updatedMenuData);
    setNewMenuItem({
      name: "",
      price: "",
      description: "",
      category: "Starters"
    });
    
    Alert.alert("Success", "Menu item added successfully!");
  };

  // Remove menu item
  const handleRemoveMenuItem = (category, itemId) => {
    const updatedMenuData = {
      ...menuData,
      [category]: menuData[category].filter(item => item.id !== itemId)
    };
    setMenuData(updatedMenuData);
    Alert.alert("Removed", "Menu item removed successfully!");
  };

  const renderMenuGrid = () => {
    const items = menuData[selectedCategory];
    
    return (
      <View style={styles.gridContainer}>
        {items.map((item) => (
          <View key={item.id} style={styles.menuCard}>
            <PlaceholderImage style={styles.menuItemImage} />
            <Text style={styles.menuItemName}>{item.name}</Text>
            <Text style={styles.menuItemPrice}>{formatPrice(item.price)}</Text>
            <Text style={styles.menuItemDescription}>{item.description}</Text>
            <TouchableOpacity 
              style={styles.addButton} 
              onPress={() => addToCart(item)}
            >
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    );
  };

  const renderManageMenu = () => {
    return (
      <ScrollView style={styles.manageMenuContainer}>
        <Text style={styles.sectionTitle}>Add New Menu Item</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Item Name"
          placeholderTextColor={Colors.textLight}
          value={newMenuItem.name}
          onChangeText={(text) => setNewMenuItem({ ...newMenuItem, name: text })}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Price"
          placeholderTextColor={Colors.textLight}
          value={newMenuItem.price}
          onChangeText={(text) => setNewMenuItem({ ...newMenuItem, price: text })}
          keyboardType="numeric"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Description"
          placeholderTextColor={Colors.textLight}
          value={newMenuItem.description}
          onChangeText={(text) => setNewMenuItem({ ...newMenuItem, description: text })}
        />
        
        <Text style={styles.bookingLabel}>Category:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryTab,
                newMenuItem.category === category && styles.categoryTabActive
              ]}
              onPress={() => setNewMenuItem({ ...newMenuItem, category })}
            >
              <Text style={[
                styles.categoryText,
                newMenuItem.category === category && styles.categoryTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.addMenuItemButton} onPress={handleAddMenuItem}>
          <Text style={styles.addMenuItemButtonText}>ADD MENU ITEM</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Current Menu Items</Text>
        
        {categories.map(category => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category} ({menuData[category].length} items)</Text>
            {menuData[category].map(item => (
              <View key={item.id} style={styles.menuItemRow}>
                <View style={styles.menuItemInfo}>
                  <Text style={styles.menuItemName}>{item.name}</Text>
                  <Text style={styles.menuItemDescription}>{formatPrice(item.price)} - {item.description}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.removeButton}
                  onPress={() => handleRemoveMenuItem(category, item.id)}
                >
                  <Text style={styles.removeButtonText}>×</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={styles.screen}>

      {page === "landing" && (
        <>
          <Text style={styles.tagline}>A New Experience Every Night</Text>

          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>CHRISTOFFEL</Text>
          </View>

          <Text style={styles.subtitle}>
            Christoffel's menu evolves with the seasons
          </Text>

          <Text style={styles.byline}>BY CHRISTOFFEL</Text>

          <TouchableOpacity style={styles.startButton} onPress={() => setPage("profile")}>
            <Text style={styles.startText}>START</Text>
          </TouchableOpacity>
        </>
      )}

      {page === "profile" && (
        <>
          <View style={styles.smallLogoContainer}>
            <Text style={styles.smallLogoText}>C</Text>
          </View>

          <Text style={styles.profileTitle}>Create Your Profile</Text>

          <TextInput
            style={styles.input}
            placeholder="Name"
            placeholderTextColor={Colors.textLight}
            value={form.name}
            onChangeText={(text) => setForm({ ...form, name: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={Colors.textLight}
            value={form.email}
            onChangeText={(text) => setForm({ ...form, email: text })}
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Contact"
            placeholderTextColor={Colors.textLight}
            value={form.contact}
            onChangeText={(text) => setForm({ ...form, contact: text })}
            keyboardType="phone-pad"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={Colors.textLight}
            secureTextEntry
            value={form.password}
            onChangeText={(text) => setForm({ ...form, password: text })}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor={Colors.textLight}
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={(text) => setForm({ ...form, confirmPassword: text })}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("landing")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>NEXT</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {page === "menu" && (
        <>
          <View style={styles.menuHeader}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("profile")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <View style={styles.menuLogo}>
              <Text style={styles.menuLogoText}>C</Text>
            </View>
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.cartButton} onPress={() => setPage("cart")}>
                <Text style={styles.cartText}>CART ({cart.length})</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.bookButton}
                onPress={() => setPage("bookings")}
              >
                <Text style={styles.bookText}>BOOK</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.manageButton}
                onPress={() => setPage("manageMenu")}
              >
                <Text style={styles.manageText}>MANAGE</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.menuTitle}>Welcome to Christoffel</Text>
          <Text style={styles.menuSubtitle}>Seasonal tasting experience</Text>

          {/* Average Prices Display */}
          <View style={styles.averagePricesContainer}>
            <Text style={styles.averagePricesTitle}>Average Prices by Course</Text>
            <View style={styles.averagePricesGrid}>
              {categories.map(category => (
                <View key={category} style={styles.averagePriceItem}>
                  <Text style={styles.averagePriceCategory}>{category}</Text>
                  <Text style={styles.averagePriceValue}>{formatPrice(averagePrices[category])}</Text>
                </View>
              ))}
            </View>
          </View>

          <Text style={styles.categoryTitle}>{selectedCategory}</Text>

          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.categoryContainer}
            contentContainerStyle={styles.categoryContent}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryTab,
                  selectedCategory === category && styles.categoryTabActive
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ScrollView style={styles.menuScrollView}>
            {renderMenuGrid()}
          </ScrollView>

          {cart.length > 0 && (
            <View style={styles.cartSummary}>
              <Text style={styles.cartTotal}>Total: {formatPrice(getCartTotal())}</Text>
              <TouchableOpacity style={styles.checkoutButton} onPress={() => setPage("checkout")}>
                <Text style={styles.checkoutText}>CHECKOUT</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}

      {page === "manageMenu" && (
        <>
          <View style={styles.bookingHeader}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("menu")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <Text style={styles.bookingTitle}>Manage Menu</Text>
            <View style={styles.placeholder} />
          </View>

          {renderManageMenu()}
        </>
      )}

      {page === "bookings" && (
        <>
          <View style={styles.bookingHeader}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("menu")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <Text style={styles.bookingTitle}>Bookings</Text>
            <View style={styles.placeholder} />
          </View>

          <View style={styles.bookingForm}>
            <Text style={styles.bookingLabel}>Date:</Text>
            <TextInput
              style={styles.bookingInput}
              placeholder="Select date"
              placeholderTextColor={Colors.textLight}
              value={booking.date}
              onChangeText={(text) => setBooking({ ...booking, date: text })}
            />

            <Text style={styles.bookingLabel}>Guests:</Text>
            <TextInput
              style={styles.bookingInput}
              placeholder="Number of guests"
              placeholderTextColor={Colors.textLight}
              value={booking.guests}
              onChangeText={(text) => setBooking({ ...booking, guests: text })}
              keyboardType="numeric"
            />

            <Text style={styles.bookingLabel}>Location:</Text>
            <TextInput
              style={styles.bookingInput}
              placeholder="Preferred location"
              placeholderTextColor={Colors.textLight}
              value={booking.location}
              onChangeText={(text) => setBooking({ ...booking, location: text })}
            />

            <Text style={styles.bookingLabel}>Special Requests:</Text>
            <TextInput
              style={[styles.bookingInput, styles.textArea]}
              placeholder="Any special requests?"
              placeholderTextColor={Colors.textLight}
              value={booking.specialRequests}
              onChangeText={(text) => setBooking({ ...booking, specialRequests: text })}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("menu")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextButton} onPress={handleBookNext}>
              <Text style={styles.nextButtonText}>NEXT</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {page === "dietary" && (
        <>
          <View style={styles.bookingHeader}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("bookings")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <Text style={styles.bookingTitle}>Dietary</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.dietaryForm}>
            <Text style={styles.sectionTitle}>Dietary Preferences</Text>
            
            <TouchableOpacity 
              style={styles.checkboxItem}
              onPress={() => setDietary({ ...dietary, vegetarian: !dietary.vegetarian })}
            >
              <View style={[styles.checkbox, dietary.vegetarian && styles.checkboxChecked]} />
              <Text style={styles.checkboxLabel}>Vegetarian</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.checkboxItem}
              onPress={() => setDietary({ ...dietary, vegan: !dietary.vegan })}
            >
              <View style={[styles.checkbox, dietary.vegan && styles.checkboxChecked]} />
              <Text style={styles.checkboxLabel}>Vegan</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.checkboxItem}
              onPress={() => setDietary({ ...dietary, glutenFree: !dietary.glutenFree })}
            >
              <View style={[styles.checkbox, dietary.glutenFree && styles.checkboxChecked]} />
              <Text style={styles.checkboxLabel}>Gluten Free</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Allergies</Text>

            <TouchableOpacity 
              style={styles.checkboxItem}
              onPress={() => setDietary({ ...dietary, dairy: !dietary.dairy })}
            >
              <View style={[styles.checkbox, dietary.dairy && styles.checkboxChecked]} />
              <Text style={styles.checkboxLabel}>Dairy</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.checkboxItem}
              onPress={() => setDietary({ ...dietary, nuts: !dietary.nuts })}
            >
              <View style={[styles.checkbox, dietary.nuts && styles.checkboxChecked]} />
              <Text style={styles.checkboxLabel}>Nuts</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.checkboxItem}
              onPress={() => setDietary({ ...dietary, shellfish: !dietary.shellfish })}
            >
              <View style={[styles.checkbox, dietary.shellfish && styles.checkboxChecked]} />
              <Text style={styles.checkboxLabel}>Shellfish</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Tell me more</Text>
            <TextInput
              style={[styles.bookingInput, styles.textArea]}
              placeholder="Any additional dietary requirements?"
              placeholderTextColor={Colors.textLight}
              value={dietary.tellMeMore}
              onChangeText={(text) => setDietary({ ...dietary, tellMeMore: text })}
              multiline
              numberOfLines={4}
            />
          </ScrollView>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("bookings")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextButton} onPress={handleDietaryBook}>
              <Text style={styles.nextButtonText}>BOOK</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {page === "cart" && (
        <>
          <View style={styles.bookingHeader}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("menu")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <Text style={styles.bookingTitle}>Your Cart</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.cartContainer}>
            {cart.length === 0 ? (
              <Text style={styles.emptyCartText}>Your cart is empty</Text>
            ) : (
              cart.map((item) => (
                <View key={item.id} style={styles.cartItem}>
                  <View style={styles.cartItemInfo}>
                    <Text style={styles.cartItemName}>{item.name}</Text>
                    <Text style={styles.cartItemPrice}>{formatPrice(item.price)}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.removeCartButton}
                    onPress={() => removeFromCart(item.id)}
                  >
                    <Text style={styles.removeCartButtonText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </ScrollView>

          {cart.length > 0 && (
            <View style={styles.cartSummary}>
              <Text style={styles.cartTotal}>Total: {formatPrice(getCartTotal())}</Text>
              <TouchableOpacity style={styles.checkoutButton} onPress={() => setPage("checkout")}>
                <Text style={styles.checkoutText}>CHECKOUT</Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}

      {page === "checkout" && (
        <>
          <View style={styles.bookingHeader}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("cart")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <Text style={styles.bookingTitle}>Checkout</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.checkoutContainer}>
            <Text style={styles.checkoutTitle}>Order Summary</Text>
            {cart.map((item) => (
              <View key={item.id} style={styles.checkoutItem}>
                <Text style={styles.checkoutItemName}>{item.name}</Text>
                <Text style={styles.checkoutItemPrice}>{formatPrice(item.price)}</Text>
              </View>
            ))}
            <View style={styles.checkoutTotal}>
              <Text style={styles.checkoutTotalText}>Total: {formatPrice(getCartTotal())}</Text>
            </View>
          </ScrollView>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("cart")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.doneButton} onPress={() => {
              setCart([]);
              setPage("thanks");
            }}>
              <Text style={styles.doneButtonText}>CONFIRM ORDER</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {page === "thanks" && (
        <>
          <View style={styles.thanksContainer}>
            <Text style={styles.thanksTitle}>Thanks for choosing</Text>
            <View style={styles.thanksLogo}>
              <Text style={styles.thanksLogoText}>CHRISTOFFEL</Text>
            </View>
            <Text style={styles.thanksSubtitle}>Christoffel!</Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.backButton} onPress={() => setPage("dietary")}>
              <Text style={styles.backText}>BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.doneButton} onPress={() => setPage("menu")}>
              <Text style={styles.doneButtonText}>DONE</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  imagePlaceholder: {
    backgroundColor: Colors.surface,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
  },
  placeholderText: {
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.textLight,
  },
  tagline: {
    marginTop: 60,
    marginBottom: 40,
    fontStyle: "italic",
    fontWeight: "600",
    fontSize: 18,
    textAlign: "center",
    color: Colors.primary,
  },
  logoContainer: {
    width: 200,
    height: 200,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 30,
    alignSelf: "center",
    borderRadius: 100,
    borderWidth: 3,
    borderColor: Colors.secondary,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.surface,
    letterSpacing: 2,
  },
  subtitle: {
    fontStyle: "italic",
    marginVertical: 20,
    fontWeight: "600",
    fontSize: 16,
    textAlign: "center",
    color: Colors.text,
  },
  byline: {
    marginVertical: 10,
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 2,
    color: Colors.accent,
    textAlign: "center",
  },
  startButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 8,
    marginTop: 20,
    alignSelf: "center",
    backgroundColor: Colors.primary,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  startText: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.surface,
  },
  smallLogoContainer: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 80,
    height: 80,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
    borderWidth: 2,
    borderColor: Colors.secondary,
  },
  smallLogoText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.surface,
  },
  profileTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    marginTop: 100,
    color: Colors.primary,
  },
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    fontSize: 16,
    alignSelf: "center",
    backgroundColor: Colors.surface,
    color: Colors.text,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "90%",
    marginTop: 20,
    marginBottom: 20,
    alignSelf: "center",
  },
  backButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 8,
    backgroundColor: Colors.surface,
  },
  backText: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.primary,
  },
  nextButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.surface,
  },
  menuHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  menuLogo: {
    width: 60,
    height: 60,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    borderWidth: 2,
    borderColor: Colors.secondary,
  },
  menuLogoText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.surface,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  cartButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 6,
    backgroundColor: Colors.surface,
  },
  cartText: {
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.primary,
  },
  bookButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  bookText: {
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.surface,
  },
  manageButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: 6,
    backgroundColor: Colors.accent,
  },
  manageText: {
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.surface,
  },
  menuTitle: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
    color: Colors.primary,
  },
  menuSubtitle: {
    fontSize: 16,
    color: Colors.textLight,
    textAlign: "center",
    marginBottom: 10,
    fontStyle: "italic",
  },
  // Average Prices Styles
  averagePricesContainer: {
    backgroundColor: Colors.surface,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  averagePricesTitle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: Colors.primary,
  },
  averagePricesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  averagePriceItem: {
    width: "48%",
    alignItems: "center",
    padding: 8,
    marginBottom: 8,
    backgroundColor: Colors.background,
    borderRadius: 8,
  },
  averagePriceCategory: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.textLight,
    marginBottom: 4,
  },
  averagePriceValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.primary,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
    maxHeight: 50,
  },
  categoryContent: {
    alignItems: 'center',
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryTabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textLight,
  },
  categoryTextActive: {
    color: Colors.surface,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
    color: Colors.primary,
  },
  menuScrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  menuCard: {
    width: "48%",
    alignItems: "center",
    marginBottom: 20,
    padding: 10,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    position: "relative",
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  menuItemImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  menuItemName: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
    color: Colors.text,
  },
  menuItemPrice: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.primary,
    marginBottom: 4,
  },
  menuItemDescription: {
    fontSize: 11,
    color: Colors.textLight,
    textAlign: "center",
    marginBottom: 8,
  },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: 10,
    right: 10,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  addButtonText: {
    color: Colors.surface,
    fontSize: 18,
    fontWeight: "bold",
  },
  cartSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  cartTotal: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.primary,
  },
  checkoutButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  checkoutText: {
    color: Colors.surface,
    fontSize: 14,
    fontWeight: "bold",
  },
  bookingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: Colors.surface,
  },
  bookingTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: Colors.primary,
  },
  placeholder: {
    width: 60,
  },
  bookingForm: {
    flex: 1,
    paddingHorizontal: 20,
  },
  bookingLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 16,
    color: Colors.text,
  },
  bookingInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: Colors.surface,
    color: Colors.text,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  dietaryForm: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 15,
    color: Colors.primary,
  },
  checkboxItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: Colors.surface,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
  },
  checkboxLabel: {
    fontSize: 16,
    color: Colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 20,
  },
  thanksContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  thanksTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: Colors.primary,
  },
  thanksLogo: {
    width: 150,
    height: 150,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: Colors.secondary,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  thanksLogoText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.surface,
    textAlign: "center",
  },
  thanksSubtitle: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: Colors.primary,
  },
  doneButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  doneButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.surface,
  },
  // Manage Menu Styles
  manageMenuContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  addMenuItemButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    marginTop: 20,
    alignSelf: "center",
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  addMenuItemButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.surface,
  },
  categorySection: {
    marginBottom: 20,
  },
  menuItemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  menuItemInfo: {
    flex: 1,
  },
  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.error,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  removeButtonText: {
    color: Colors.surface,
    fontSize: 18,
    fontWeight: "bold",
  },
  // Cart Styles
  cartContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyCartText: {
    fontSize: 18,
    color: Colors.textLight,
    textAlign: "center",
    marginTop: 50,
  },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 14,
    color: Colors.primary,
  },
  removeCartButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.error,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  removeCartButtonText: {
    color: Colors.surface,
    fontSize: 18,
    fontWeight: "bold",
  },
  // Checkout Styles
  checkoutContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  checkoutTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 20,
    textAlign: "center",
  },
  checkoutItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor: Colors.surface,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  checkoutItemName: {
    fontSize: 16,
    color: Colors.text,
  },
  checkoutItemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.primary,
  },
  checkoutTotal: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    backgroundColor: Colors.primary,
    borderRadius: 8,
    marginTop: 20,
  },
  checkoutTotalText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.surface,
  },
});
