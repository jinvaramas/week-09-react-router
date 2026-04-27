**`App.jsx`** — กำหนดว่า URL ไหนแสดงหน้าอะไร และครอบทุกอย่างด้วย `CartProvider`

**`context/CartContext.jsx`** — เก็บข้อมูลตะกร้าไว้กลาง ทุกหน้าเรียก `useCart()` เพื่อดึงมาใช้ได้เลย ไม่ต้องส่ง props

**`components/Layout.jsx`** — กรอบที่ใช้ทุกหน้า มี Navbar ด้านบน และตะกร้าด้านขวา (โชว์เฉพาะตอนมีสินค้า) ตรงกลางใช้ `<Outlet />` แสดงเนื้อหาของแต่ละหน้า

**`pages/ProductDetail.jsx`** — ดึง `productId` จาก URL ด้วย `useParams()` แล้วหาสินค้าจาก array กด Add to Cart จะเรียก `addToCart()` จาก Context


