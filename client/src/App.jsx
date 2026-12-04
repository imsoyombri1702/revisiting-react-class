

// 🛠️ Todo 1 / Step 3: ให้ Import ตัว Component Navbar เพื่อจะนำไป Render ลงใน Component App ด้านล่าง
import Navbar from "./components/Navbar.jsx";
import ProductHighlight from "./components/ProductHighlight.jsx";
import ProductCategory from "./components/ProductCategory.jsx";

function App() {
  return (
    <>
      {/*Todo 1 / Step 4: ลบ HTML Element ที่แสดง <nav> ออกจาก App.jsx (ตั้งแต่บรรทัดที่ 29 - 61)*/}
      <Navbar />
      {/* 🛠️ Todo 2: ให้สร้าง Component ProductHighlight แล้วนำมา Render */}
      <ProductHighlight />
      {/* 🛠️ Todo 3: ให้สร้าง Component ProductCategory แล้วนำมา Render */}
      <ProductCategory />
      {/* 🛠️ Todo 4: ให้สร้าง Component Footer แล้วนำมา Render */}
      <footer className="bg-gray-800 text-white py-4">
        <div className="container mx-auto text-center">
          <p>&copy; 2023 Your Ecommerce Store. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
